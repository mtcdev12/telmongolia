import Image from "next/image";
import { Literata } from "next/font/google";
import type { Unit105 } from "@/lib/aimags105-data";
import type { UnitHistory } from "@/lib/history105";
import Milestones105 from "./milestones";
import { MOUNT, Photo, Postmark } from "./album-parts";

// Номын үсэг: ө, ү нь cyrillic-ext багцад байдаг
const book = Literata({ subsets: ["cyrillic", "cyrillic-ext", "latin"], display: "swap" });

const H2 = "text-3xl font-bold leading-tight text-[#1b3568] md:text-4xl";

/** Нэгжийн түүхийг хуучин гэрэл зургийн цомог шиг үзүүлнэ */
export default function Album105({ history, name, meta, videos = [] }: { history: UnitHistory; name: string; meta: string; videos?: Unit105["videos"] }) {
  const { cover, chapters, awards, milestones, leaders } = history;
  const now = new Date().getFullYear();

  return (
    <article className={`${book.className} mb-8 rounded-2xl bg-[#e9eef3] px-5 py-8 text-[#26324a] md:px-14 md:py-14`}>
      {/* Нүүр */}
      <header className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Image src="/assets/images/105/logo-105-blue.webp" alt="Телеком Монголиа 105 жил" width={800} height={424} className="h-auto w-32 md:w-40" priority />
          <h1 className="mt-8 text-[2.5rem] font-bold leading-[1.08] text-[#1b3568] md:text-6xl">{name}</h1>
          <p className="mt-4 text-lg italic text-[#4a5a75]">{meta}</p>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed">
            Монголын цахилгаан холбооны салбар үүсч хөгжсөний 105 жилийн ойн баярын мэнд хүргэе!
          </p>
        </div>
        <Photo photo={cover} priority />
      </header>

      {videos.map((v) => (
        <figure key={v.src} className="mt-14 md:mt-20">
          <div className={MOUNT}>
            <video src={v.src} poster={v.poster} controls playsInline preload="none" className="block aspect-video w-full bg-black" />
          </div>
          <figcaption className="mt-4 text-xl font-bold text-[#1b3568] md:text-2xl">{v.title}</figcaption>
        </figure>
      ))}

      {/* Бүлгүүд */}
      {chapters.map((c) => (
        <section key={c.period} className="mt-16 grid grid-cols-1 gap-x-16 gap-y-8 border-t border-[#1b3568]/20 pt-10 md:mt-20 md:pt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <p className="text-5xl leading-none tracking-tight text-[#1b3568] md:text-6xl">{c.period}</p>
            <h2 className="mt-4 text-2xl font-bold leading-snug text-[#1b3568] md:text-3xl">{c.title}</h2>
            {c.postmark && <Postmark {...c.postmark} className="mt-6 w-44 -rotate-6 text-[#a63a2b] md:w-52" />}
            <div className="mt-8 space-y-8">
              {c.photos.map((p) => (
                <Photo key={p.src} photo={p} />
              ))}
            </div>
          </div>
          <div className="max-w-[66ch] space-y-5 text-[17px] leading-[1.75]">
            {c.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-16 md:mt-24">
        <Milestones105 milestones={milestones} />
      </section>

      <section className="mt-12 grid grid-cols-1 gap-x-16 gap-y-8 border-t-2 border-[#1b3568] pt-10 md:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 className={H2}>Шагнал, амжилт</h2>
        <div>
          <dl>
            {awards.years.map((a) => (
              <div key={a.title} className="border-b border-[#1b3568]/20 pb-5 pt-5 first:pt-0">
                <dt className="text-lg font-bold text-[#1b3568]">{a.title}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-5 text-lg tabular-nums">
                  {a.years.map((y) => (
                    <span key={y}>{y}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-[66ch] text-[17px] leading-[1.75]">{awards.text}</p>
        </div>
      </section>

      <section className="mt-12 border-t-2 border-[#1b3568] pt-10 md:mt-16">
        <h2 className={H2}>Холбооны газрын дарга нар</h2>
        {/* Зурвасын урт нь ажилласан жилтэй тэнцүү */}
        <ol className="mt-8 flex flex-col gap-5 lg:flex-row lg:gap-1">
          {leaders.map((l) => (
            <li key={l.name} className="lg:min-w-[11rem] lg:basis-0" style={{ flexGrow: (l.to ?? now) - l.from }}>
              <div className={`hidden h-2 lg:block ${l.to ? "bg-[#1b3568]" : "bg-[#a63a2b]"}`} />
              <div className="flex items-baseline justify-between gap-4 border-b border-[#1b3568]/20 pb-4 lg:mt-4 lg:block lg:border-b-0 lg:pb-0">
                <p className="text-xl font-bold text-[#1b3568]">{l.name}</p>
                <p className="tabular-nums text-[#4a5a75]">{l.to ? `${l.from}–${l.to}` : `${l.from} оноос`}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
