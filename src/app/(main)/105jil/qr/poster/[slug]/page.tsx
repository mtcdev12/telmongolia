import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PrintButton from "@/components/jil105/print-button";
import { findUnit, groupOf, isAdminKey, unitQrSvg } from "@/lib/aimags105";

export const metadata = { title: "Монголын Цахилгаан Холбоо ХК", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const PRINT_CSS = `
@page { size: A4 portrait; margin: 0; }
@media print {
  html, body { background: #fff !important; }
  body * { visibility: hidden !important; }
  .poster105, .poster105 * { visibility: visible !important; }
  .poster105 { position: fixed; inset: 0; width: 210mm !important; height: 297mm !important; margin: 0 !important;
    box-shadow: none !important; border-radius: 0 !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}`;

export default async function Page({ params, searchParams }: { params: { slug: string }; searchParams: { key?: string } }) {
  if (!isAdminKey(searchParams.key)) notFound();
  const u = findUnit(params.slug);
  if (!u) notFound();
  const svg = await unitQrSvg(u.slug);
  const group = groupOf(u.group);
  const long = u.name.length > 22;

  return (
    <div className="py-6">
      <style dangerouslySetInnerHTML={{ __html: PRINT_CSS }} />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href={`/105jil/qr?key=${encodeURIComponent(searchParams.key!)}`} className="text-sm text-slate-500 hover:text-brand-1">
          ← QR жагсаалт
        </Link>
        <PrintButton />
      </div>

      {/* A4: 210 × 297 мм */}
      <div
        className="poster105 relative mx-auto flex aspect-[210/297] w-full max-w-[560px] flex-col items-center overflow-hidden rounded-xl text-white shadow-2xl"
        style={{ background: "linear-gradient(160deg, #0f2d6b 0%, #224C9F 60%, #1d5fc2 120%)", containerType: "inline-size" }}
      >
        <svg className="pointer-events-none absolute -right-[20%] -top-[12%] w-[80%] opacity-20" viewBox="0 0 200 200" aria-hidden>
          {[30, 50, 70, 90].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#DCBA65" strokeWidth="1" />
          ))}
        </svg>

        <Image src="/assets/images/105/logo-105-white.webp" alt="Телеком Монголиа 105 жил" width={800} height={424} className="relative mt-[9%] h-auto w-[52%]" />

        <div className="relative mt-[7%] w-[54%] rounded-[6%] bg-white p-[3.5%] shadow-2xl">
          <div className="aspect-square [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
        </div>

        <div className="relative mt-[6%] px-[8%] text-center">
          <div className="text-[2.4cqw] font-semibold uppercase tracking-[0.2em] text-brand-3">{group.name}</div>
          <div className={`mt-[1.5cqw] font-black leading-tight ${long ? "text-[5.6cqw]" : "text-[8cqw]"}`}>{u.name}</div>
          {u.place && <div className="mt-[1cqw] text-[2.6cqw] text-white/75">{u.place}</div>}
        </div>

        <div className="relative mt-auto w-full bg-black/20 px-[7%] py-[4%] text-center text-[2.3cqw]">
          QR кодыг уншуулж 105 жилийн мэндчилгээг үзнэ үү
        </div>
      </div>
    </div>
  );
}
