import type { NextConfig } from "next";

type ImageRemotePatterns = NonNullable<
  NonNullable<NextConfig["images"]>["remotePatterns"]
>;

const remotePatterns: ImageRemotePatterns = [
  {
    protocol: "https" as const,
    hostname: "img.clerk.com",
    pathname: "/**",
  },
  {
    protocol: "https" as const,
    hostname: "images.clerk.dev",
    pathname: "/**",
  },
];

if (process.env.R2_PUBLIC_URL) {
  const r2PublicUrl = new URL(process.env.R2_PUBLIC_URL);
  const pathname =
    r2PublicUrl.pathname === "/"
      ? ""
      : r2PublicUrl.pathname.replace(/\/$/, "");

  remotePatterns.push(
    {
      protocol: r2PublicUrl.protocol.replace(
        ":",
        ""
      ) as "http" | "https",
      hostname: r2PublicUrl.hostname,
      port: r2PublicUrl.port,
      pathname: `${pathname}/**`,
      search: "",
    }
  );
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
    minimumCacheTTL: 2678400,
    remotePatterns,
  },
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "lucide-react",
      "react-icons/fa",
      "react-icons/si",
      "react-icons/ai",
      "react-icons/tb",
      "react-icons/vsc",
    ],
  },
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
