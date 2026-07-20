import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  console.log("🔥 Contact API called");

  try {
    const body = await request.json();
    console.log("📨 Request body:", body);

    const lead = await prisma.contactLead.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        phone: body.phone,
        description: body.description,
      },
    });

    console.log("✅ Lead saved:", lead.id);

    // Send inquiry to Make.com
    try {
      console.log("🌐 MAKE_CONTACT_WEBHOOK:", process.env.MAKE_CONTACT_WEBHOOK);

      if (!process.env.MAKE_CONTACT_WEBHOOK) {
        throw new Error("MAKE_CONTACT_WEBHOOK environment variable is missing.");
      }

      const response = await fetch(process.env.MAKE_CONTACT_WEBHOOK, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: lead.id,
          firstName: lead.firstName,
          lastName: lead.lastName,
          email: lead.email,
          phone: lead.phone,
          description: lead.description,
          submittedAt: lead.createdAt,
        }),
      });

      console.log("📨 Make response status:", response.status);

      const responseText = await response.text();
      console.log("📨 Make response body:", responseText);

      if (!response.ok) {
        console.error("❌ Make webhook returned an error.");
      } else {
        console.log("✅ Successfully sent to Make.");
      }
    } catch (error) {
      console.error("❌ Failed to send inquiry to Make:", error);
    }

    return NextResponse.json(lead, {
      status: 201,
    });
  } catch (error) {
    console.error("❌ Contact API error:", error);

    return NextResponse.json(
      {
        error: "Failed to submit inquiry",
      },
      {
        status: 500,
      }
    );
  }
}