import { prisma } from "@/lib/prisma";

import UserTable from "@/components/admin/UserTable";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const users =
    await prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

  return (
    <UserTable users={users} />
  );
}