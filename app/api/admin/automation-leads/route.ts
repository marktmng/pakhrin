import type { Prisma } from "@prisma/client";
import { NextResponse, type NextRequest } from "next/server";

import { authorizeAdminRequest } from "@/lib/automation/admin-auth";
import { getAutomationLeadsSummary } from "@/lib/automation/queries";
import { toAdminLead } from "@/lib/automation/serializers";
import { isValidAnalysisStatus } from "@/lib/automation/validation";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const authResult = await authorizeAdminRequest();
  if (!authResult.authorized) {
    return authResult.response;
  }

  try {
    const { searchParams } = request.nextUrl;
    const rawSearch = searchParams.get("search")?.trim() ?? "";
    const rawStatus = searchParams.get("status")?.trim().toUpperCase() ?? "ALL";
    const rawSort = searchParams.get("sort")?.trim().toLowerCase() === "asc" ? "asc" : "desc";

    const parsedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
    const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;

    const parsedLimit = Number.parseInt(searchParams.get("limit") ?? "15", 10);
    const limit = Number.isNaN(parsedLimit)
      ? 15
      : Math.min(50, Math.max(1, parsedLimit));

    const where: Prisma.AutomationAnalysisLeadWhereInput = {};

    if (rawStatus !== "ALL" && isValidAnalysisStatus(rawStatus)) {
      where.analysisStatus = rawStatus;
    }

    if (rawSearch) {
      where.OR = [
        { email: { contains: rawSearch, mode: "insensitive" } },
        { websiteUrl: { contains: rawSearch, mode: "insensitive" } },
        { businessType: { contains: rawSearch, mode: "insensitive" } },
      ];
    }

    const skip = (page - 1) * limit;

    const [leads, total, summary] = await Promise.all([
      prisma.automationAnalysisLead.findMany({
        where,
        orderBy: { createdAt: rawSort },
        skip,
        take: limit,
      }),
      prisma.automationAnalysisLead.count({ where }),
      getAutomationLeadsSummary(),
    ]);

    return NextResponse.json({
      leads: leads.map(toAdminLead),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
      summary,
    });
  } catch (error) {
    console.error("Failed to fetch admin automation leads:", error);
    return NextResponse.json(
      { error: "Unable to load automation leads." },
      { status: 500 }
    );
  }
}
