import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const career = await prisma.career.create({
    data: {
      position: body.position,
      location: body.location,
      companyType: body.companyType,
      jobType: body.jobType,
      salary: body.salary,
      description: body.description,
      expiresAt: new Date(body.expiresAt),
    },
  });

  return NextResponse.json(career);
}

export async function GET() {
  const careers = await prisma.career.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json(careers);
}