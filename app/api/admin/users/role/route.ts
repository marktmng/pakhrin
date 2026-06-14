import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request
) {
  const currentUser =
    await requireAdmin();

  if (!currentUser) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  if (currentUser.role !== "OWNER") {
    return NextResponse.json(
      { error: "Only owners can manage roles" },
      { status: 403 }
    );
  }

  const {
    userId,
    role,
  } = await request.json();

  if (
    role !== "USER" &&
    role !== "ADMIN"
  ) {
    return NextResponse.json(
      { error: "Invalid role" },
      { status: 400 }
    );
  }

  const targetUser =
    await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

  if (!targetUser) {
    return NextResponse.json(
      { error: "User not found" },
      { status: 404 }
    );
  }

  if (targetUser.role === "OWNER") {
    return NextResponse.json(
      {
        error:
          "Owner role cannot be modified",
      },
      { status: 403 }
    );
  }

  const updatedUser =
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        role,
      },
    });

  return NextResponse.json(
    updatedUser
  );
}