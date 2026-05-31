import SettingsForm from "@/components/admin/SettingsForm";
import { prisma } from "@/lib/prisma";

export default async function SettingsPage() {
  const settings =
    await prisma.siteSettings.findUnique({
      where: {
        id: 1,
      },
    });

  return (
    <SettingsForm
      settings={settings}
    />
  );
}