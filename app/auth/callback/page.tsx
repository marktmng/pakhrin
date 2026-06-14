import { redirect } from "next/navigation";

import { syncUser } from "@/lib/user-sync";

export default async function AuthCallbackPage() {
  const user = await syncUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (
    user.role === "OWNER" ||
    user.role === "ADMIN"
  ) {
    redirect("/admin");
  }

  redirect("/dashboard");
}