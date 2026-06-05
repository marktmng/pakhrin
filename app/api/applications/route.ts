import { prisma } from "@/lib/prisma";

import { NextResponse } from "next/server";

export async function POST(
  req: Request
) {
  const body =
    await req.json();

  const application =
    await prisma.jobApplication.create(
      {
        data: {
          careerId:
            body.careerId,

          fullName:
            body.fullName,

          email:
            body.email,

          phone:
            body.phone,

          coverLetter:
            body.coverLetter,

          resumeKey:
            body.resumeKey,
        },
      }
    );

  return NextResponse.json(
    application
  );
}