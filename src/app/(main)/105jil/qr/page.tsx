import Image from "next/image";
import { notFound } from "next/navigation";
import Explorer105 from "@/components/jil105/explorer";
import { UNITS_105, isAdminKey, unitQrSvg, unitUrl } from "@/lib/aimags105";

export const metadata = {
  title: "Монголын Цахилгаан Холбоо ХК",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

/** Номонд хэвлэх QR кодуудыг бэлтгэх дотоод хэрэгсэл. Зөвхөн ?key=QR105_ADMIN_KEY-ээр нэвтэрнэ. */
export default async function Page({ searchParams }: { searchParams: { key?: string } }) {
  if (!isAdminKey(searchParams.key)) notFound();

  const qrSvgs = Object.fromEntries(await Promise.all(UNITS_105.map(async (u) => [u.slug, await unitQrSvg(u.slug)] as const)));
  const urls = Object.fromEntries(UNITS_105.map((u) => [u.slug, unitUrl(u.slug)]));

  return (
    <div className="pb-6 pt-4">
      <section className="relative mb-10 flex flex-col items-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f2d6b] via-brand-1 to-[#1d5fc2] px-8 py-10 text-center text-white">
        <Image src="/assets/images/105/logo-105-white.webp" alt="Телеком Монголиа 105 жил" width={800} height={424} className="h-auto w-56 md:w-72" priority />
        <h1 className="mt-6 text-2xl font-extrabold leading-tight md:text-4xl">Монголын Цахилгаан Холбоо 105 жилийн ой</h1>
      </section>

      <Explorer105 qrSvgs={qrSvgs} urls={urls} adminKey={searchParams.key!} />
    </div>
  );
}
