import { NextResponse } from "next/server";
import { GROUPS, UNITS_105, isAdminKey, unitQrPng } from "@/lib/aimags105";

// Шахалтгүй (STORE) энгийн ZIP — нэмэлт сан шаардлагагүй.
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf: Buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function zip(files: { name: string; data: Buffer }[]) {
  const locals: Buffer[] = [];
  const centrals: Buffer[] = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, "utf8");
    const crc = crc32(f.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8 нэр
    local.writeUInt16LE(0, 8); // STORE
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(f.data.length, 18);
    local.writeUInt32LE(f.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    locals.push(local, name, f.data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(f.data.length, 20);
    central.writeUInt32LE(f.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, name);

    offset += local.length + name.length + f.data.length;
  }
  const centralSize = centrals.reduce((s, b) => s + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...centrals, end]);
}

export async function GET(req: Request) {
  if (!isAdminKey(new URL(req.url).searchParams.get("key"))) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  // Газар нэгжээр хавтас: 1-tuv-offis/, 2-hotyn-holbooni-gazar/, 3-aimgiin-holbooni-gazar/
  const FOLDERS: Record<string, string> = { hq: "1-tuv-offis", city: "2-hotyn-holbooni-gazar", aimag: "3-aimgiin-holbooni-gazar" };
  const files = await Promise.all(
    GROUPS.flatMap((g) =>
      UNITS_105.filter((u) => u.group === g.id).map(async (u, i) => ({
        name: `${FOLDERS[g.id]}/${String(i + 1).padStart(2, "0")}-${u.slug}.png`,
        data: await unitQrPng(u.slug, 1024),
      }))
    )
  );
  return new NextResponse(zip(files), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="105jil-qr-codes.zip"',
    },
  });
}
