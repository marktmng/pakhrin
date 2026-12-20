import { currentUser } from "@clerk/nextjs/server";

import {
  associateGuestAnalysesForUser,
  getVerifiedClerkEmails,
} from "@/lib/automation/account-association";
import { prisma } from "@/lib/prisma";

export async function syncUser() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const verifiedEmails = getVerifiedClerkEmails(clerkUser);

  const existingUser =
    await prisma.user.findUnique({
      where: {
        clerkId: clerkUser.id,
      },
    });

  if (existingUser) {
    await associateGuestAnalysesForUser(existingUser.id, verifiedEmails);
    return existingUser;
  }

  const createdUser = await prisma.user.create({
    data: {
      clerkId: clerkUser.id,
      email:
        clerkUser.emailAddresses[0]
          ?.emailAddress ?? "",
      name:
        `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim(),
      role: "USER",
    },
  });

  await associateGuestAnalysesForUser(createdUser.id, verifiedEmails);
  return createdUser;
}