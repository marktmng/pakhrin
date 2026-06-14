import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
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
      { error: "Only owners can delete users" },
      { status: 403 }
    );
  }

  const { userId } =
    await request.json();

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
          "Owner cannot be deleted",
      },
      { status: 403 }
    );
  }

  if (targetUser.id === currentUser.id) {
    return NextResponse.json(
      {
        error:
          "You cannot delete yourself",
      },
      { status: 403 }
    );
  }

  await prisma.user.delete({
    where: {
      id: userId,
    },
  });

  return NextResponse.json({
    success: true,
  });
}