import Image from "next/image";
import { Clock, Mail, MapPin, Phone, QrCode } from "lucide-react";
import Album105 from "@/components/jil105/album";
import Timeline105 from "@/components/jil105/timeline";
import { groupOf, verifyUnitLink } from "@/lib/aimags105";
import { HISTORY_105 } from "@/lib/history105";

export const metadata = {
  title: "Монголын Цахилгаан Холбоо ХК",
  robots: { index: false, follow: false },
};

// Токеноо шалгахын тулд хүсэлт бүрт серверт боловсруулна
export const dynamic = "force-dynamic";

const LOGO_WHITE = "/assets/images/105/logo-105-white.webp";

export default function Page({ searchParams }: { searchParams: { u?: string; t?: string } }) {
  const unit = verifyUnitLink(searchParams.u, searchParams.t);

  // Номын QR-ээр ирээгүй бол мэдээлэл харуулахгүй
  if (!unit) {
    return (
      <div className="py-10">
        <section className="mx-auto flex max-w-xl flex-col items-center rounded-3xl bg-gradient-to-br from-[#0f2d6b] to-brand-1 px-8 py-12 text-center text-white">
          <Image src={LOGO_WHITE} alt="Телеком Монголиа 105 жил" width={800} height={424} className="h-auto w-56" priority />
          <QrCode size={36} className="mt-8 text-brand-3" />
          <h1 className="mt-3 text-xl font-bold">Номын QR кодыг уншуулна уу</h1>
          <p className="mt-2 text-sm text-white/75">
            Энэ мэдээллийг зөвхөн “Монголын цахилгаан холбооны 105 жил” номонд хэвлэгдсэн QR кодыг уншуулж үзэх боломжтой.
          </p>
        </section>
      </div>
    );
  }

  const group = groupOf(unit.group);
  const loc = unit.location;
  const history = HISTORY_105[unit.slug];

  // Түүхтэй нэгж: ердийн хуудасны оронд түүхэн цомог
  if (history) {
    return (
      <div className="pb-6 pt-4">
        <Album105 history={history} name={unit.name} meta={`${group.name}, ${unit.place}`} videos={unit.videos} location={loc} />
      </div>
    );
  }

  return (
    <div className="pb-6 pt-4">
      <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f2d6b] via-brand-1 to-[#1d5fc2] px-6 py-10 text-white md:px-12 md:py-14">
        <svg className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[420px] opacity-20" viewBox="0 0 200 200" aria-hidden>
          {[30, 50, 70, 90].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#DCBA65" strokeWidth="1" />
          ))}
        </svg>
        <div className="relative grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-3">{group.name}</div>
            <h1 className="mt-2 text-3xl font-extrabold leading-tight md:text-5xl">{unit.name}</h1>
            {unit.place && (
              <p className="mt-2 flex items-center gap-1.5 text-white/75">
                <MapPin size={16} /> {unit.place}
              </p>
            )}
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/90 md:text-base">
              Монголын цахилгаан холбооны салбар үүсч хөгжсөний 105 жилийн ойн баярын мэнд хүргэе!
            </p>
          </div>
          <Image src={LOGO_WHITE} alt="Телеком Монголиа 105 жил" width={800} height={424} className="mx-auto h-auto w-56 md:w-72" priority />
        </div>
      </section>

      {loc && (
        <section className="mb-8 rounded-3xl border border-slate-200 p-6 md:p-8">
          <h2 className="mb-5 text-lg font-bold text-brand-1">Холбоо барих</h2>
          <dl className="grid gap-5 text-sm md:grid-cols-2">
            <div className="flex gap-3">
              <MapPin size={20} className="shrink-0 text-brand-2" />
              <div>
                <dt className="text-xs text-slate-500">Хаяг</dt>
                <dd className="mt-0.5 font-medium text-slate-800">{loc.address}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock size={20} className="shrink-0 text-brand-2" />
              <div>
                <dt className="text-xs text-slate-500">Цагийн хуваарь</dt>
                <dd className="mt-0.5 font-medium text-slate-800">{loc.hours}</dd>
              </div>
            </div>
            {loc.phones.length > 0 && (
              <div className="flex gap-3">
                <Phone size={20} className="shrink-0 text-brand-2" />
                <div>
                  <dt className="text-xs text-slate-500">Утас</dt>
                  <dd className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 font-medium">
                    {loc.phones.map((p) => (
                      <a key={p} href={`tel:${p}`} className="text-brand-1 hover:underline">
                        {p}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
            )}
            {loc.emails.length > 0 && (
              <div className="flex gap-3">
                <Mail size={20} className="shrink-0 text-brand-2" />
                <div>
                  <dt className="text-xs text-slate-500">И-мэйл</dt>
                  <dd className="mt-0.5 flex flex-col gap-1 font-medium">
                    {loc.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="break-all text-brand-1 hover:underline">
                        {e}
                      </a>
                    ))}
                  </dd>
                </div>
              </div>
            )}
          </dl>
        </section>
      )}

      <Timeline105 />
    </div>
  );
}
