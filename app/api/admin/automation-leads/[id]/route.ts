import { NextResponse, type NextRequest } from "next/server";

import { authorizeAdminRequest } from "@/lib/automation/admin-auth";
import { toAdminLead } from "@/lib/automation/serializers";
import { isValidAnalysisStatus } from "@/lib/automation/validation";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await authorizeAdminRequest();
  if (!authResult.authorized) {
    return authResult.response;
  }

  try {
    const { id } = await params;
    const lead = await prisma.automationAnalysisLead.findUnique({
      where: { id },
    });

    if (!lead) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({ lead: toAdminLead(lead) });
  } catch (error) {
    console.error("Failed to fetch automation lead:", error);
    return NextResponse.json(
      { error: "Unable to fetch automation lead." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await authorizeAdminRequest();
  if (!authResult.authorized) {
    return authResult.response;
  }

  try {
    const { id } = await params;
    const existing = await prisma.automationAnalysisLead.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const record = body as Record<string, unknown>;
    const updateData: {
      analysisStatus?: "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
      businessType?: string | null;
      errorMessage?: string | null;
    } = {};

    if (typeof record.analysisStatus !== "undefined") {
      if (!isValidAnalysisStatus(record.analysisStatus)) {
        return NextResponse.json(
          { error: "Invalid analysis status." },
          { status: 400 }
        );
      }
      updateData.analysisStatus = record.analysisStatus;
      if (record.analysisStatus === "COMPLETED") {
        updateData.errorMessage = null;
      }
    }

    if (typeof record.businessType === "string") {
      updateData.businessType = record.businessType.trim() || null;
    }

    if (typeof record.errorMessage === "string") {
      updateData.errorMessage = record.errorMessage.trim() || null;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: "No valid fields provided to update." },
        { status: 400 }
      );
    }

    const updated = await prisma.automationAnalysisLead.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ lead: toAdminLead(updated) });
  } catch (error) {
    console.error("Failed to update automation lead:", error);
    return NextResponse.json(
      { error: "Unable to update automation lead." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await authorizeAdminRequest();
  if (!authResult.authorized) {
    return authResult.response;
  }

  try {
    const { id } = await params;
    const existing = await prisma.automationAnalysisLead.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    await prisma.automationAnalysisLead.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to delete automation lead:", error);
    return NextResponse.json(
      { error: "Unable to delete automation lead." },
      { status: 500 }
    );
  }
}
