import { NextResponse } from "next/server";

import { signWebhookPayload } from "@/lib/automation/n8n";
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

    // Send inquiry to n8n
    try {
      const webhookUrl = process.env.N8N_CONTACT_WEBHOOK?.trim();
      const webhookSecret = process.env.N8N_WEBHOOK_SECRET?.trim();

      console.log("🌐 N8N_CONTACT_WEBHOOK:", webhookUrl);

      if (!webhookUrl) {
        throw new Error("N8N_CONTACT_WEBHOOK environment variable is missing.");
      }

      if (!webhookSecret) {
        throw new Error("N8N_WEBHOOK_SECRET environment variable is missing.");
      }

      const rawBody = JSON.stringify({
        id: lead.id,
        firstName: lead.firstName,
        lastName: lead.lastName,
        email: lead.email,
        phone: lead.phone,
        description: lead.description,
        submittedAt: lead.createdAt,
      });

      const signature = signWebhookPayload(rawBody, webhookSecret);

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Webhook-Secret": webhookSecret,
          Authorization: `Bearer ${webhookSecret}`,
          "X-Pakhreen-Signature": signature,
        },
        body: rawBody,
      });

      console.log("📨 n8n response status:", response.status);

      const responseText = await response.text();
      console.log("📨 n8n response body:", responseText);

      if (!response.ok) {
        console.error("❌ n8n webhook returned an error.");
      } else {
        console.log("✅ Successfully sent to n8n.");
      }
    } catch (error) {
      console.error("❌ Failed to send inquiry to n8n:", error);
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