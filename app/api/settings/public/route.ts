import { getPublicSiteSettings } from "@/lib/site-settings";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const settings =
      await getPublicSiteSettings();

    return NextResponse.json(
      settings ?? {}
    );
  } catch (error) {
    console.error(
      "Settings API Error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to load settings",
      },
      {
        status: 500,
      }
    );
  }
}
