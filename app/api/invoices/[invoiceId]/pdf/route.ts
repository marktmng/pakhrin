import {
  PDFDocument,
  StandardFonts,
  rgb,
} from "pdf-lib";

import { prisma } from "@/lib/prisma";

const billingIntervalLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  YEARLY: "Yearly",
};

function formatDate(
  value: Date | null
) {
  if (!value) {
    return "N/A";
  }

  return value.toLocaleDateString(
    "en-NZ",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );
}

function formatCurrency(amount: number) {
  return `NZ$${amount.toLocaleString('en-NZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      invoiceId: string;
    }>;
  }
) {
  try {
    const { invoiceId } =
      await params;

    const invoice =
      await prisma.invoice.findUnique({
        where: {
          id: invoiceId,
        },

        include: {
          user: true,
          payments: true,
        },
      });

    if (!invoice) {
      return Response.json(
        {
          error: "Invoice not found",
        },
        {
          status: 404,
        }
      );
    }

    // Get the latest payment date if payments exist
    const latestPayment = invoice.payments.length > 0 
      ? invoice.payments.reduce((latest, payment) => 
          payment.createdAt > latest.createdAt ? payment : latest
        )
      : null;

    const pdf =
      await PDFDocument.create();

    const page =
      pdf.addPage([595, 842]); // A4 size

    const font =
      await pdf.embedFont(
        StandardFonts.Helvetica
      );

    const boldFont =
      await pdf.embedFont(
        StandardFonts.HelveticaBold
      );

    const darkGray = rgb(0.3, 0.3, 0.3);
    const primaryColor = rgb(0.098, 0.094, 0.078); // #191814
    const accentColor = rgb(0.2, 0.6, 0.2); // Green
    const accentLight = rgb(0.15, 0.5, 0.15); // Darker green for contrast

    let y = 800;

    // Top decorative line
    page.drawRectangle({
      x: 0,
      y: 820,
      width: 595,
      height: 6,
      color: primaryColor,
    });

    // Company Header
    page.drawText("PAKHREEN", {
      x: 50,
      y: 780,
      size: 28,
      font: boldFont,
      color: primaryColor,
    });

    page.drawText(
      "Software Development • Cloud Computing • E-Commerce",
      {
        x: 50,
        y: 755,
        size: 10,
        font,
        color: darkGray,
      }
    );

    page.drawText(
      "NZBN: 9429053777492",
      {
        x: 50,
        y: 738,
        size: 9,
        font,
        color: darkGray,
      }
    );

    // Invoice Title Box
    page.drawRectangle({
      x: 400,
      y: 740,
      width: 145,
      height: 55,
      color: primaryColor,
    });

    page.drawText("INVOICE", {
      x: 415,
      y: 762,
      size: 24,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    page.drawText(
      `#${invoice.invoiceNumber}`,
      {
        x: 415,
        y: 748,
        size: 11,
        font,
        color: rgb(1, 1, 1),
      }
    );

    y = 700;

    // Divider
    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });

    y -= 35;

    // Bill To & Invoice Details - Two Column Layout
    // Left Column - Bill To
    page.drawText("BILL TO", {
      x: 50,
      y,
      size: 12,
      font: boldFont,
      color: primaryColor,
    });

    y -= 22;

    page.drawText(
      invoice.user.name || "N/A",
      {
        x: 50,
        y,
        size: 11,
        font: boldFont,
      }
    );

    y -= 18;

    page.drawText(
      invoice.user.email || "N/A",
      {
        x: 50,
        y,
        size: 10,
        font,
        color: darkGray,
      }
    );

    y -= 18;

    // Right Column - Invoice Details
    const rightX = 350;
    let rightY = y + 40;

    // Invoice details in a clean table-like format
    const detailItems = [
      { label: "Invoice Date", value: formatDate(invoice.createdAt) },
      { label: "Status", value: invoice.status },
    ];

    // Add paid date if paid
    if (invoice.status === "PAID" && latestPayment) {
      detailItems.push({ label: "Paid Date", value: formatDate(latestPayment.createdAt) });
    }

    detailItems.push(
      { label: "Project", value: invoice.projectName },
      { label: "Service", value: invoice.serviceType },
      { label: "Billing Type", value: invoice.billingType === "RECURRING" ? "Recurring" : "One-Time" }
    );

    if (invoice.billingType === "RECURRING") {
      detailItems.push(
        { label: "Interval", value: invoice.billingInterval ? billingIntervalLabels[invoice.billingInterval] : "N/A" },
        { label: "Next Billing", value: formatDate(invoice.nextBillingDate) }
      );
    }

    detailItems.forEach((item, index) => {
      const currentY = rightY - (index * 20);
      
      page.drawText(
        item.label + ":",
        {
          x: rightX,
          y: currentY,
          size: 9,
          font: boldFont,
          color: darkGray,
        }
      );

      page.drawText(
        item.value,
        {
          x: rightX + 90,
          y: currentY,
          size: 9,
          font,
          color: rgb(0.1, 0.1, 0.1),
        }
      );
    });

    y = rightY - (detailItems.length * 20) - 20;

    // Divider
    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });

    y -= 40;

    // Billing Summary - Professional Table
    page.drawText("BILLING SUMMARY", {
      x: 50,
      y,
      size: 14,
      font: boldFont,
      color: primaryColor,
    });

    y -= 25;

    // Table Header
    const tableY = y;
    page.drawRectangle({
      x: 50,
      y: tableY - 5,
      width: 495,
      height: 25,
      color: primaryColor,
    });

    page.drawText("Description", {
      x: 60,
      y: tableY + 5,
      size: 10,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    page.drawText("Amount", {
      x: 480,
      y: tableY + 5,
      size: 10,
      font: boldFont,
      color: rgb(1, 1, 1),
    });

    y = tableY - 30;

    // Service Row
    page.drawText(invoice.serviceType, {
      x: 60,
      y,
      size: 10,
      font,
    });

    page.drawText(
      formatCurrency(invoice.totalAmount),
      {
        x: 440,
        y,
        size: 10,
        font,
        color: darkGray,
      }
    );

    y -= 25;

    // Divider line
    page.drawLine({
      start: { x: 50, y },
      end: { x: 545, y },
      thickness: 1,
      color: rgb(0.9, 0.9, 0.9),
    });

    y -= 30;

    // Totals Section - Right Aligned
    const totalsX = 380;
    let totalsY = y;

    // Total
    page.drawText("Total", {
      x: totalsX,
      y: totalsY,
      size: 11,
      font: boldFont,
    });

    page.drawText(
      formatCurrency(invoice.totalAmount),
      {
        x: 480,
        y: totalsY,
        size: 11,
        font: boldFont,
      }
    );

    totalsY -= 22;

    // Paid
    page.drawText("Paid", {
      x: totalsX,
      y: totalsY,
      size: 10,
      font,
      color: darkGray,
    });

    page.drawText(
      formatCurrency(invoice.paidAmount),
      {
        x: 480,
        y: totalsY,
        size: 10,
        font,
        color: darkGray,
      }
    );

    totalsY -= 22;

    // Remaining
    page.drawText("Remaining", {
      x: totalsX,
      y: totalsY,
      size: 10,
      font: boldFont,
      color: invoice.remainingAmount > 0 ? accentColor : rgb(0.2, 0.6, 0.2),
    });

    page.drawText(
      formatCurrency(invoice.remainingAmount),
      {
        x: 480,
        y: totalsY,
        size: 10,
        font: boldFont,
        color: invoice.remainingAmount > 0 ? accentColor : rgb(0.2, 0.6, 0.2),
      }
    );

    totalsY -= 35;

    // Bottom divider
    page.drawLine({
      start: { x: 50, y: totalsY },
      end: { x: 545, y: totalsY },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    });

    y = totalsY - 50;

    // Payment Status Note - Using ASCII characters only
    if (invoice.remainingAmount > 0) {
      page.drawText(
        "ATTENTION: Please pay the remaining amount.",
        {
          x: 50,
          y,
          size: 10,
          font: boldFont,
          color: accentColor,
        }
      );
      y -= 20;
    } else if (invoice.status === "PAID") {
      page.drawText(
        "STATUS: This invoice has been fully paid.",
        {
          x: 50,
          y,
          size: 10,
          font: boldFont,
          color: accentColor,
        }
      );
      y -= 20;
    }

    // Footer
    y -= 40;

    page.drawText(
      "Thank you for your business!",
      {
        x: 50,
        y,
        size: 12,
        font: boldFont,
        color: primaryColor,
      }
    );

    y -= 20;

    page.drawText(
      "For any questions regarding this invoice, please contact us.",
      {
        x: 50,
        y,
        size: 9,
        font,
        color: darkGray,
      }
    );

    y -= 18;

    page.drawText(
      "www.pakhreen.com  |  billing@pakhreen.com",
      {
        x: 50,
        y,
        size: 9,
        font,
        color: darkGray,
      }
    );

    // Bottom decorative line
    page.drawRectangle({
      x: 0,
      y: 30,
      width: 595,
      height: 3,
      color: primaryColor,
    });

    const pdfBytes =
      await pdf.save();

    const pdfBuffer =
      Buffer.from(pdfBytes);

    return new Response(
      pdfBuffer,
      {
        headers: {
          "Content-Type":
            "application/pdf",

          "Content-Disposition":
            `attachment; filename=${invoice.invoiceNumber}.pdf`,
        },
      }
    );
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error:
          "Failed to generate invoice PDF",
      },
      {
        status: 500,
      }
    );
  }
}