import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } = await params;

  const body = await req.json();

  const career = await prisma.career.update({
    where: {
      id,
    },
    data: {
      position: body.position,
      location: body.location,
      companyType: body.companyType,
      jobType: body.jobType,
      salary: body.salary,
      description: body.description,
      expiresAt: new Date(
        body.expiresAt
      ),
      isActive: body.isActive,
    },
  });

  return NextResponse.json(career);
}

export async function DELETE(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } = await params;

  const career =
    await prisma.career.findUnique({
      where: {
        id,
      },
    });

  if (!career) {
    return NextResponse.json(
      {
        error:
          "Career not found",
      },
      {
        status: 404,
      }
    );
  }

  await prisma.career.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}