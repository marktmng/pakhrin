import { auth, currentUser } from "@clerk/nextjs/server";
import {
  associateGuestAnalysesForUser,
  getVerifiedClerkEmails,
} from "@/lib/automation/account-association";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const clerkUser = await currentUser();

  if (!clerkUser) {
    return NextResponse.json(
      { error: "User not found" },
      { status: 404 }
    );
  }

  const email =
    clerkUser.emailAddresses[0]?.emailAddress;

  if (!email) {
    return NextResponse.json(
      { error: "Email not found" },
      { status: 400 }
    );
  }

  const verifiedEmails = getVerifiedClerkEmails(clerkUser);

  const existingUser =
    await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
    });

  if (existingUser) {
    await associateGuestAnalysesForUser(existingUser.id, verifiedEmails);
    return NextResponse.json(existingUser);
  }

  const totalUsers =
    await prisma.user.count();

  const role =
    totalUsers === 0
      ? "OWNER"
      : "USER";

  const user =
    await prisma.user.create({
      data: {
        clerkId: userId,
        email,
        name:
          clerkUser.fullName ??
          clerkUser.firstName ??
          "",
        role,
      },
    });

  await associateGuestAnalysesForUser(user.id, verifiedEmails);

  return NextResponse.json(user);
}