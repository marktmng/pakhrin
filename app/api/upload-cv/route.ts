import { r2 } from "@/lib/r2";

import {
    PutObjectCommand,
} from "@aws-sdk/client-s3";

import { NextResponse } from "next/server";

export async function POST(
  req: Request
) {
  try {
    const formData =
      await req.formData();

    const file =
      formData.get(
        "file"
      ) as File;

    if (!file) {
      return NextResponse.json(
        {
          error:
            "No file uploaded",
        },
        {
          status: 400,
        }
      );
    }

    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    const fileName =
      `resumes/${Date.now()}-${file.name}`;

    await r2.send(
      new PutObjectCommand({
        Bucket:
          process.env
            .R2_BUCKET_NAME!,

        Key: fileName,

        Body: buffer,

        ContentType:
          file.type,
      })
    );

    const fileUrl =
      `${process.env.R2_PUBLIC_URL}/${fileName}`;

    return NextResponse.json({
      success: true,
      url: fileUrl,
      key: fileName,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Upload failed",
      },
      {
        status: 500,
      }
    );
  }
}