import {
  PDFDocument,
  StandardFonts,
} from "pdf-lib";

import { prisma } from "@/lib/prisma";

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

    const pdf =
      await PDFDocument.create();

    const page =
      pdf.addPage([595, 842]);

    const font =
      await pdf.embedFont(
        StandardFonts.Helvetica
      );

    const boldFont =
      await pdf.embedFont(
        StandardFonts.HelveticaBold
      );

    let y = 790;

    // Header

    page.drawText("PAKHREEN", {
      x: 50,
      y,
      size: 24,
      font: boldFont,
    });

    y -= 22;

    page.drawText(
      "Software Development • Cloud Computing • E-Commerce",
      {
        x: 50,
        y,
        size: 10,
        font,
      }
    );

    y -= 20;

    page.drawText(
      "NZBN: 9429053777492",
      {
        x: 50,
        y,
        size: 9,
        font,
      }
    );

    y -= 30;

    page.drawText("INVOICE", {
      x: 50,
      y,
      size: 22,
      font: boldFont,
    });

    y -= 40;

    page.drawLine({
      start: {
        x: 50,
        y,
      },
      end: {
        x: 545,
        y,
      },
      thickness: 1,
    });

    y -= 35;

    // Invoice Details

    page.drawText(
      `Invoice Number`,
      {
        x: 50,
        y,
        size: 11,
        font: boldFont,
      }
    );

    page.drawText(
      invoice.invoiceNumber,
      {
        x: 180,
        y,
        size: 11,
        font,
      }
    );

    y -= 25;

    page.drawText(
      `Project Name`,
      {
        x: 50,
        y,
        size: 11,
        font: boldFont,
      }
    );

    page.drawText(
      invoice.projectName,
      {
        x: 180,
        y,
        size: 11,
        font,
      }
    );

    y -= 25;

    page.drawText(
      `Service Type`,
      {
        x: 50,
        y,
        size: 11,
        font: boldFont,
      }
    );

    page.drawText(
      invoice.serviceType,
      {
        x: 180,
        y,
        size: 11,
        font,
      }
    );

    y -= 25;

    page.drawText(`Status`, {
      x: 50,
      y,
      size: 11,
      font: boldFont,
    });

    page.drawText(
      invoice.status,
      {
        x: 180,
        y,
        size: 11,
        font,
      }
    );

    y -= 50;

    // Billing Summary

    page.drawText(
      "BILLING SUMMARY",
      {
        x: 50,
        y,
        size: 16,
        font: boldFont,
      }
    );

    y -= 30;

    page.drawLine({
      start: {
        x: 50,
        y,
      },
      end: {
        x: 545,
        y,
      },
      thickness: 1,
    });

    y -= 25;

    page.drawText(
      "Total Amount",
      {
        x: 50,
        y,
        size: 12,
        font: boldFont,
      }
    );

    page.drawText(
      `NZ$${invoice.totalAmount.toLocaleString()}`,
      {
        x: 420,
        y,
        size: 12,
        font,
      }
    );

    y -= 30;

    page.drawText(
      "Paid Amount",
      {
        x: 50,
        y,
        size: 12,
        font: boldFont,
      }
    );

    page.drawText(
      `NZ$${invoice.paidAmount.toLocaleString()}`,
      {
        x: 420,
        y,
        size: 12,
        font,
      }
    );

    y -= 30;

    page.drawText(
      "Remaining Amount",
      {
        x: 50,
        y,
        size: 12,
        font: boldFont,
      }
    );

    page.drawText(
      `NZ$${invoice.remainingAmount.toLocaleString()}`,
      {
        x: 420,
        y,
        size: 12,
        font,
      }
    );

    y -= 80;

    page.drawLine({
      start: {
        x: 50,
        y,
      },
      end: {
        x: 545,
        y,
      },
      thickness: 1,
    });

    y -= 35;

    // Footer

    page.drawText(
      "Thank you for choosing Pakhreen.",
      {
        x: 50,
        y,
        size: 11,
        font,
      }
    );

    y -= 20;

    page.drawText(
      "www.pakhreen.com",
      {
        x: 50,
        y,
        size: 10,
        font,
      }
    );

    y -= 15;

    page.drawText(
      "billing@pakhreen.com",
      {
        x: 50,
        y,
        size: 10,
        font,
      }
    );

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