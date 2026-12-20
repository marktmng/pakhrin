import { auth, currentUser } from "@clerk/nextjs/server";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

interface ClerkEmailAddressLike {
  emailAddress?: string | null;
  verification?: {
    status?: string | null;
  } | null;
}

interface ClerkUserLike {
  id: string;
  emailAddresses?: ClerkEmailAddressLike[];
}

/**
 * Extracts normalized, deduplicated email addresses that Clerk has explicitly
 * marked as verified. Unverified email addresses are never returned.
 */
export function getVerifiedClerkEmails(
  clerkUser: ClerkUserLike | null | undefined
): string[] {
  if (!clerkUser?.emailAddresses?.length) {
    return [];
  }

  const verified = new Set<string>();

  for (const entry of clerkUser.emailAddresses) {
    if (entry?.verification?.status !== "verified") {
      continue;
    }

    const normalized = entry.emailAddress?.trim().toLowerCase();
    if (normalized) {
      verified.add(normalized);
    }
  }

  return Array.from(verified);
}

/**
 * Safely and idempotently associates unowned guest AutomationAnalysisLead records
 * matching the user's verified Clerk email addresses to their internal User ID.
 * Records already belonging to another user (userId !== null) are never modified.
 */
export async function associateGuestAnalysesForUser(
  internalUserId: string,
  verifiedEmails: string[]
): Promise<number> {
  if (!internalUserId || verifiedEmails.length === 0) {
    return 0;
  }

  const normalizedEmails = Array.from(
    new Set(
      verifiedEmails
        .map((email) => email.trim().toLowerCase())
        .filter((email) => email.length > 0)
    )
  );

  if (normalizedEmails.length === 0) {
    return 0;
  }

  try {
    const result = await prisma.automationAnalysisLead.updateMany({
      where: {
        userId: null,
        OR: normalizedEmails.map((email) => ({
          email: {
            equals: email,
            mode: "insensitive",
          },
        })),
      },
      data: {
        userId: internalUserId,
      },
    });

    return result.count;
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      (error.code === "P2021" || error.code === "P2022")
    ) {
      console.warn(
        "Skipping guest automation analysis association: pending database migration."
      );
      return 0;
    }

    throw error;
  }
}

/**
 * Resolves the authenticated internal User ID if and only if the currently
 * signed-in Clerk user owns the submitted email as a verified email address.
 */
export async function resolveVerifiedUserIdForSubmittedEmail(
  submittedEmail: string
): Promise<string | null> {
  const normalizedSubmitted = submittedEmail.trim().toLowerCase();
  if (!normalizedSubmitted) {
    return null;
  }

  const { userId: clerkUserId } = await auth();
  if (!clerkUserId) {
    return null;
  }

  const clerkUser = await currentUser();
  if (!clerkUser) {
    return null;
  }

  const verifiedEmails = getVerifiedClerkEmails(clerkUser);
  if (!verifiedEmails.includes(normalizedSubmitted)) {
    return null;
  }

  const existingUser = await prisma.user.findUnique({
    where: { clerkId: clerkUser.id },
    select: { id: true },
  });

  if (existingUser) {
    return existingUser.id;
  }

  const primaryEmail =
    verifiedEmails[0] ?? clerkUser.emailAddresses[0]?.emailAddress ?? "";
  if (!primaryEmail) {
    return null;
  }

  try {
    const createdUser = await prisma.user.create({
      data: {
        clerkId: clerkUser.id,
        email: primaryEmail,
        name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
        role: "USER",
      },
      select: { id: true },
    });

    await associateGuestAnalysesForUser(createdUser.id, verifiedEmails);
    return createdUser.id;
  } catch (error) {
    // Handle concurrent user creation gracefully
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const retryUser = await prisma.user.findUnique({
        where: { clerkId: clerkUser.id },
        select: { id: true },
      });
      return retryUser?.id ?? null;
    }

    throw error;
  }
}
