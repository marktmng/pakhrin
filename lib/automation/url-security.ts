import { lookup } from "node:dns/promises";
import { isIPv4, isIPv6 } from "node:net";

import { normalizeWebsiteUrl } from "./validation";

export interface DnsRecordLike {
  address: string;
  family: number;
}

export type DnsLookupFn = (hostname: string) => Promise<DnsRecordLike[]>;

export interface WebsiteSecurityCheckDeps {
  lookupFn?: DnsLookupFn;
  fetchFn?: typeof fetch;
  timeoutMs?: number;
}

export type WebsiteVerificationResult =
  | {
      valid: true;
      normalizedInputUrl: string;
      resolvedUrl: string;
    }
  | {
      valid: false;
      error: string;
    };

const MAX_REDIRECTS = 5;
const DEFAULT_TIMEOUT_MS = 6000;

function parseIpv4Octets(ip: string): [number, number, number, number] | null {
  if (!isIPv4(ip)) return null;
  const parts = ip.split(".").map((part) => Number.parseInt(part, 10));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return null;
  }
  return [parts[0], parts[1], parts[2], parts[3]];
}

export function isPrivateOrReservedIpv4(ip: string): boolean {
  const octets = parseIpv4Octets(ip);
  if (!octets) return true;
  const [a, b, c] = octets;

  if (a === 0) return true; // 0.0.0.0/8 (current network)
  if (a === 10) return true; // 10.0.0.0/8 (RFC1918)
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 (CGNAT)
  if (a === 127) return true; // 127.0.0.0/8 (loopback)
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 (link-local & cloud metadata)
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12 (RFC1918)
  if (a === 192 && b === 0 && c === 0) return true; // 192.0.0.0/24
  if (a === 192 && b === 0 && c === 2) return true; // 192.0.2.0/24 (TEST-NET-1)
  if (a === 192 && b === 88 && c === 99) return true; // 192.88.99.0/24 (6to4 relay)
  if (a === 192 && b === 168) return true; // 192.168.0.0/16 (RFC1918)
  if (a === 198 && (b === 18 || b === 19)) return true; // 198.18.0.0/15 (benchmarking)
  if (a === 198 && b === 51 && c === 100) return true; // 198.51.100.0/24 (TEST-NET-2)
  if (a === 203 && b === 0 && c === 113) return true; // 203.0.113.0/24 (TEST-NET-3)
  if (a >= 224) return true; // 224.0.0.0/4 multicast + 240.0.0.0/4 reserved + broadcast

  return false;
}

function expandIpv6Hextets(rawIp: string): number[] | null {
  const ip = rawIp.split("%")[0]?.toLowerCase() ?? "";
  if (!isIPv6(ip)) return null;

  const doubleColonParts = ip.split("::");
  if (doubleColonParts.length > 2) return null;

  const parseSegment = (segment: string): number[] | null => {
    if (!segment) return [];
    const tokens = segment.split(":");
    const values: number[] = [];

    for (let idx = 0; idx < tokens.length; idx += 1) {
      const token = tokens[idx] ?? "";
      if (token.includes(".")) {
        // IPv4-embedded suffix must be the final token
        if (idx !== tokens.length - 1) return null;
        const octets = parseIpv4Octets(token);
        if (!octets) return null;
        values.push((octets[0] << 8) | octets[1]);
        values.push((octets[2] << 8) | octets[3]);
      } else {
        if (!/^[0-9a-f]{1,4}$/i.test(token)) return null;
        values.push(Number.parseInt(token, 16));
      }
    }

    return values;
  };

  const left = parseSegment(doubleColonParts[0] ?? "");
  if (!left) return null;

  if (doubleColonParts.length === 1) {
    return left.length === 8 ? left : null;
  }

  const right = parseSegment(doubleColonParts[1] ?? "");
  if (!right) return null;

  const missing = 8 - (left.length + right.length);
  if (missing < 1) return null;

  return [...left, ...Array<number>(missing).fill(0), ...right];
}

function hextetsToIpv4(hi: number, lo: number): string {
  return `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
}

export function isPrivateOrReservedIpv6(ip: string): boolean {
  const h = expandIpv6Hextets(ip);
  if (!h) return true;

  const isAllZeroPrefix =
    h[0] === 0 && h[1] === 0 && h[2] === 0 && h[3] === 0 && h[4] === 0;

  // Unspecified :: and loopback ::1
  if (isAllZeroPrefix && h[5] === 0 && h[6] === 0 && (h[7] === 0 || h[7] === 1)) {
    return true;
  }

  // IPv4-mapped ::ffff:0:0/96 or IPv4-compatible ::/96
  if (isAllZeroPrefix && (h[5] === 0xffff || h[5] === 0)) {
    return isPrivateOrReservedIpv4(hextetsToIpv4(h[6], h[7]));
  }

  // IPv4-translated ::ffff:0:0:0/96
  if (h[0] === 0 && h[1] === 0 && h[2] === 0 && h[3] === 0 && h[4] === 0xffff && h[5] === 0) {
    return isPrivateOrReservedIpv4(hextetsToIpv4(h[6], h[7]));
  }

  // Discard prefix 100::/64
  if (h[0] === 0x0100 && h[1] === 0 && h[2] === 0 && h[3] === 0) {
    return true;
  }

  // 6to4 2002::/16 (check embedded IPv4)
  if (h[0] === 0x2002) {
    return isPrivateOrReservedIpv4(hextetsToIpv4(h[1], h[2]));
  }

  // Teredo 2001::/32 and Benchmarking 2001:2::/48 and Documentation 2001:db8::/32
  if (h[0] === 0x2001) {
    if (h[1] === 0x0000 || h[1] === 0x0db8) return true;
    if (h[1] === 0x0002 && h[2] === 0x0000) return true;
  }

  // NAT64 64:ff9b::/96 and 64:ff9b:1::/48
  if (h[0] === 0x0064 && h[1] === 0xff9b && (h[2] === 0x0000 || h[2] === 0x0001)) {
    return isPrivateOrReservedIpv4(hextetsToIpv4(h[6], h[7]));
  }

  // Unique local fc00::/7
  if ((h[0] & 0xfe00) === 0xfc00) return true;

  // Link-local fe80::/10 and site-local fec0::/10
  if ((h[0] & 0xffc0) === 0xfe80 || (h[0] & 0xffc0) === 0xfec0) return true;

  // Multicast ff00::/8
  if ((h[0] & 0xff00) === 0xff00) return true;

  return false;
}

export function isPrivateOrReservedIp(ip: string): boolean {
  const clean = ip.trim().replace(/^\[|\]$/g, "");
  if (isIPv4(clean)) {
    return isPrivateOrReservedIpv4(clean);
  }
  if (isIPv6(clean)) {
    return isPrivateOrReservedIpv6(clean);
  }
  return true;
}

async function defaultLookup(hostname: string): Promise<DnsRecordLike[]> {
  return lookup(hostname, { all: true, verbatim: true });
}

async function assertSafeHostnameResolution(
  hostname: string,
  lookupFn: DnsLookupFn
): Promise<{ safe: true } | { safe: false; error: string }> {
  let records: DnsRecordLike[];
  try {
    records = await lookupFn(hostname);
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (code === "ENOTFOUND" || code === "EAI_NONAME" || code === "ENODATA") {
      return {
        safe: false,
        error: "Website domain could not be found. Please check the URL and try again.",
      };
    }
    return {
      safe: false,
      error: "Unable to resolve the website domain right now. Please verify the URL and try again.",
    };
  }

  if (!records || records.length === 0) {
    return {
      safe: false,
      error: "Website domain did not resolve to a valid public address.",
    };
  }

  for (const record of records) {
    if (isPrivateOrReservedIp(record.address)) {
      return {
        safe: false,
        error: "Submitted URL points to a private or restricted network address.",
      };
    }
  }

  return { safe: true };
}

function isRedirectStatus(status: number): boolean {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}

function isAccessibleStatus(status: number): boolean {
  // 2xx OK; 403/429 indicate a live public origin with bot/WAF protection
  return (status >= 200 && status < 300) || status === 403 || status === 429;
}

/**
 * Validates syntax, blocks SSRF targets (localhost, private/link-local/reserved IPs),
 * resolves DNS safely, and follows redirects step-by-step validating every hop.
 */
export async function verifyPublicWebsiteUrl(
  rawUrl: string,
  deps: WebsiteSecurityCheckDeps = {}
): Promise<WebsiteVerificationResult> {
  const initialSyntax = normalizeWebsiteUrl(rawUrl);
  if (!initialSyntax.valid) {
    return { valid: false, error: initialSyntax.error };
  }

  const lookupFn = deps.lookupFn ?? defaultLookup;
  const fetchFn = deps.fetchFn ?? fetch;
  const timeoutMs = deps.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  let currentUrl = initialSyntax.normalizedUrl;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const syntax = normalizeWebsiteUrl(currentUrl);
    if (!syntax.valid) {
      return {
        valid: false,
        error:
          hop === 0
            ? syntax.error
            : "Website redirects to an unsupported or restricted destination.",
      };
    }

    const dnsCheck = await assertSafeHostnameResolution(syntax.hostname, lookupFn);
    if (!dnsCheck.safe) {
      return {
        valid: false,
        error:
          hop === 0
            ? dnsCheck.error
            : "Website redirects to an unreachable or restricted destination.",
      };
    }

    let response: Response;
    try {
      response = await fetchFn(syntax.normalizedUrl, {
        method: "HEAD",
        redirect: "manual",
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          "User-Agent": "PakhreenAutomationFinder/1.0 (+https://pakhreen.com)",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });

      if (response.status === 405 || response.status === 501) {
        await response.body?.cancel().catch(() => {});
        response = await fetchFn(syntax.normalizedUrl, {
          method: "GET",
          redirect: "manual",
          signal: AbortSignal.timeout(timeoutMs),
          headers: {
            "User-Agent": "PakhreenAutomationFinder/1.0 (+https://pakhreen.com)",
            Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
          },
        });
      }
    } catch {
      return {
        valid: false,
        error:
          "We could not connect to that website. Please verify it is online and publicly accessible.",
      };
    } finally {
      // Nothing to close if response wasn't assigned
    }

    const status = response.status;
    const locationHeader = response.headers.get("location");
    await response.body?.cancel().catch(() => {});

    if (isRedirectStatus(status)) {
      if (!locationHeader) {
        return {
          valid: false,
          error: "Website returned an invalid redirect response.",
        };
      }

      if (hop === MAX_REDIRECTS) {
        return {
          valid: false,
          error: "Website produced too many redirects.",
        };
      }

      try {
        currentUrl = new URL(locationHeader, syntax.normalizedUrl).toString();
      } catch {
        return {
          valid: false,
          error: "Website returned an invalid redirect destination.",
        };
      }

      continue;
    }

    if (isAccessibleStatus(status)) {
      return {
        valid: true,
        normalizedInputUrl: initialSyntax.normalizedUrl,
        resolvedUrl: syntax.normalizedUrl,
      };
    }

    return {
      valid: false,
      error:
        "Website returned an error response and could not be verified as publicly accessible.",
    };
  }

  return {
    valid: false,
    error: "Website produced too many redirects.",
  };
}
