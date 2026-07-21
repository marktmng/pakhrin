import { unstable_cache } from "next/cache";

import { prisma } from "@/lib/prisma";

export type PublicSiteSettings = {
  linkedin?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  youtube?: string | null;
};

export const getPublicSiteSettings =
  unstable_cache(
    async (): Promise<PublicSiteSettings> => {
      const settings =
        await prisma.siteSettings.findUnique({
          where: {
            id: 1,
          },
          select: {
            linkedin: true,
            instagram: true,
            facebook: true,
            youtube: true,
          },
        });

      return settings ?? {};
    },
    ["public-site-settings"],
    {
      revalidate: 3600,
      tags: ["site-settings"],
    }
  );

export async function getSiteSettings() {
  return prisma.siteSettings.findUnique({
    where: {
      id: 1,
    },
  });
}
