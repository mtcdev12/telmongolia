import { NextResponse } from "next/server";
import { unitQrPng, findUnit, isAdminKey } from "@/lib/aimags105";

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  if (!isAdminKey(new URL(req.url).searchParams.get("key"))) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const unit = findUnit(params.slug);
  if (!unit) return NextResponse.json({ error: "not found" }, { status: 404 });

  const sizeParam = Number(new URL(req.url).searchParams.get("size"));
  const size = Number.isFinite(sizeParam) && sizeParam >= 128 && sizeParam <= 2048 ? sizeParam : 1024;
  const png = await unitQrPng(unit.slug, size);
  const download = new URL(req.url).searchParams.has("download");

  return new NextResponse(png, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
      ...(download ? { "Content-Disposition": `attachment; filename="105jil-${unit.slug}.png"` } : {}),
    },
  });
}
