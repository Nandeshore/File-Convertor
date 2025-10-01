import { NextResponse } from "next/server";
import sharp from "sharp";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const format = formData.get("format") || "png";

    const buffer = Buffer.from(await file.arrayBuffer());

    let converted;
    if (format === "jpg") {
      converted = await sharp(buffer).jpeg().toBuffer();
    } else {
      converted = await sharp(buffer).png().toBuffer();
    }

    return new NextResponse(converted, {
      headers: {
        "Content-Type": `image/${format}`,
        "Content-Disposition": `attachment; filename="converted.${format}"`,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Conversion failed" }, { status: 500 });
  }
}
