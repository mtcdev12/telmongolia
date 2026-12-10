import { createHmac, timingSafeEqual } from "crypto";
import QRCode from "qrcode";
import { findUnit } from "./aimags105-data";

export * from "./aimags105-data";

/*
 * Хандалтын хамгаалалт
 * - QR105_SECRET: номын QR холбоосны токеныг гарын үсэглэх нууц (production-д заавал тохируулна).
 * - QR105_ADMIN_KEY: QR үүсгэх дотоод хэрэгсэл (/105jil/qr) рүү нэвтрэх түлхүүр.
 * Production-д эдгээр тохируулагдаагүй бол хаалттай байна (fail closed).
 */
const DEV = process.env.NODE_ENV !== "production";
const SECRET = process.env.QR105_SECRET || (DEV ? "dev-only-qr105-secret" : "");
const ADMIN_KEY = process.env.QR105_ADMIN_KEY || (DEV ? "dev-admin" : "");

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://telecommongolia.mn").replace(/\/$/, "");

/** Нэгж бүрийн QR токен: HMAC-SHA256(secret, slug), base64url-ийн эхний 16 тэмдэгт */
export const unitToken = (slug: string) => createHmac("sha256", SECRET).update(`105jil:${slug}`).digest("base64url").slice(0, 16);

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/** Номын QR-ээс ирсэн эсэхийг шалгаж, зөв бол нэгжийг буцаана */
export function verifyUnitLink(slug?: string | null, token?: string | null) {
  if (!SECRET || !slug || !token) return null;
  const unit = findUnit(slug);
  if (!unit || !safeEqual(token, unitToken(slug))) return null;
  return unit;
}

export const isAdminKey = (key?: string | null) => !!ADMIN_KEY && !!key && safeEqual(key, ADMIN_KEY);

/** Номд хэвлэгдэх QR-ийн хаяг */
export const unitUrl = (slug: string) => `${SITE_URL}/105jil?u=${slug}&t=${unitToken(slug)}`;


const QR_COLOR = { dark: "#224C9F", light: "#FFFFFF" };
/** Логоны талбай QR-ийн өргөний хэдэн хувь вэ (H түвшин ~30% гэмтлийг даана) */
const LOGO_RATIO = 0.24;
export const LOGO_PATH = "/assets/images/logo-new-blue.webp";

/** Голдоо Телекомын логотой SVG QR (хуудсанд шууд оруулахад) */
export async function unitQrSvg(slug: string) {
  const svg = await QRCode.toString(unitUrl(slug), {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 1,
    color: QR_COLOR,
  });
  const size = Number(svg.match(/viewBox="0 0 (\d+) \d+"/)?.[1] ?? 0);
  if (!size) return svg;
  const box = size * LOGO_RATIO;
  const pos = (size - box) / 2;
  const pad = box * 0.08;
  const logo =
    `<rect x="${pos}" y="${pos}" width="${box}" height="${box}" rx="${box * 0.18}" fill="#fff"/>` +
    `<image href="${LOGO_PATH}" x="${pos + pad}" y="${pos + pad}" width="${box - pad * 2}" height="${box - pad * 2}"/>`;
  return svg.replace("</svg>", `${logo}</svg>`);
}

/** Голдоо логотой PNG QR (татах, хэвлэх, ZIP-д) */
export async function unitQrPng(slug: string, width = 1024): Promise<Buffer> {
  const sharp = (await import("sharp")).default;
  const path = await import("path");
  const qr = await QRCode.toBuffer(unitUrl(slug), {
    type: "png",
    errorCorrectionLevel: "H",
    margin: 2,
    width,
    color: QR_COLOR,
  });
  const size = (await sharp(qr).metadata()).width ?? width;
  const box = Math.round(size * LOGO_RATIO);
  const pad = Math.round(box * 0.08);
  const radius = Math.round(box * 0.18);
  const plate = Buffer.from(
    `<svg width="${box}" height="${box}"><rect width="${box}" height="${box}" rx="${radius}" fill="#fff"/></svg>`
  );
  const logo = await sharp(path.join(process.cwd(), "public", LOGO_PATH))
    .resize(box - pad * 2, box - pad * 2, { fit: "contain", background: "#ffffff" })
    .png()
    .toBuffer();
  const offset = Math.round((size - box) / 2);
  return sharp(qr)
    .composite([
      { input: plate, left: offset, top: offset },
      { input: logo, left: offset + pad, top: offset + pad },
    ])
    .png()
    .toBuffer();
}
