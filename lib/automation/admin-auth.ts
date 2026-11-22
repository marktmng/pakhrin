import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/auth";

export async function authorizeAdminRequest() {
  const { userId } = await auth();

  if (!userId) {
    return {
      authorized: false as const,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const admin = await requireAdmin();
  if (!admin) {
    return {
      authorized: false as const,
      response: NextResponse.json({ error: "Forbidden" }, { status: 403 }),
    };
  }

  return {
    authorized: true as const,
    user: admin,
  };
}
