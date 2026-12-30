import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Gallery, Memoirs, People } from "@/components/jil105/album-more";
import type { Unit105 } from "@/lib/aimags105-data";
import type { UnitHistory } from "@/lib/history105";

const WRAP = "mx-auto w-[min(1200px,100%-40px)] lg:w-[min(1200px,100%-150px)]";
const H2 = "text-balance text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] md:text-5xl";
const PAD = "py-14 md:py-24";

/** Нэгжийн түүх: брэндийн өнгөтэй, дэлгэцийн бүтэн өргөнөөр */
export default function Album105({ history, name, meta, videos = [], location }: { history: UnitHistory; name: string; meta: string; videos?: Unit105["videos"]; location?: Unit105["location"] }) {
  const { cover, chapters, team, awards, milestones, leaders, people, memoirs, gallery } = history;
  const latest = team[team.length - 1];
  const earlier = team.slice(0, -1);
  // Олон зурагтай бол томыг дээр нь бүтэн өргөнөөр, бусдыг доор нь эгнүүлнэ
  const wide = earlier.length > 2;
  const half = Math.ceil(milestones.length / 2);

  return (
    <article className="relative left-1/2 -mb-6 -mt-4 w-screen -translate-x-1/2 text-[17px] leading-[1.7] text-[#23304d]">
      {/* 100vw нь гүйлгэх зурвасын өргөнийг багтаадаг тул хөндлөн гүйлтийг таслана */}
      <style>{`main{overflow-x:clip}`}</style>

      {/* Нүүр */}
      <header className="grid grid-cols-1 bg-brand-1 text-white lg:min-h-[640px] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-12 md:px-16 md:py-20">
          <Image src="/assets/images/105/logo-105-white.webp" alt="Телеком Монголиа 105 жил" width={800} height={424} className="h-auto w-44 md:w-52" priority />
          <h1 className="mt-9 text-balance text-[clamp(2.1rem,5vw,4.3rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{name}</h1>
          <p className="mt-5 font-bold text-[#9fe0ff]">{meta}</p>
          <p className="mt-4 max-w-[44ch]">Монголын цахилгаан холбооны салбар үүсч хөгжсөний 105 жилийн ойн баярын мэнд хүргэе!</p>
        </div>
        <div className="relative aspect-video lg:aspect-auto">
          <Image src={cover.src} alt={cover.caption} fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" priority />
        </div>
      </header>

      {videos.map((v) => (
        <section key={v.src} className="bg-brand-2 py-10 md:py-[4.5rem]">
          <div className={`${WRAP} grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_2.1fr] lg:gap-14`}>
            <h2 className={`${H2} text-[#0c2350]`}>{v.title}</h2>
            <video src={v.src} poster={v.poster} controls playsInline preload="none" className="block aspect-video w-full bg-black" />
          </div>
        </section>
      ))}

      {/* Бүлгүүд: зураг, текст ээлжилнэ */}
      {chapters.map((c, i) => {
        const flip = i % 2 === 1;
        const single = c.photos.length === 1;
        return (
          <section key={c.period} className={`grid grid-cols-1 lg:grid-cols-2 ${flip ? "bg-[#e6f6fd]" : "bg-white"}`}>
            <div className={`flex flex-col ${flip ? "lg:order-last" : ""}`}>
              {c.photos.map((p) => (
                <figure key={p.src} className={`relative aspect-video ${single ? "lg:sticky lg:top-0 lg:aspect-auto lg:h-[min(100vh,620px)]" : "lg:aspect-auto lg:min-h-[360px] lg:flex-1"}`}>
                  <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" style={{ objectPosition: p.focus }} />
                  <figcaption className={`absolute bottom-0 left-0 max-w-[90%] py-2 pl-5 pr-4 text-sm font-medium leading-snug md:pl-6 ${flip ? "bg-[#e6f6fd]" : "bg-white"}`}>{p.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="px-5 py-10 md:px-16 md:py-20">
              <p className="text-[clamp(2.9rem,6.2vw,5.4rem)] font-extrabold leading-none tracking-[-0.045em] text-brand-1">{c.period}</p>
              <h2 className="mb-6 mt-4 text-balance text-2xl font-bold leading-tight md:text-3xl">{c.title}</h2>
              <div className="max-w-[62ch] space-y-4">
                {c.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className={`bg-white ${PAD}`}>
        <div className={WRAP}>
          <h2 className={`${H2} text-brand-1`}>Он дараалал</h2>
          {/* Товч гарчиг; дарахад тухайн оны бүтэн текст нээгдэнэ */}
          <div className="mt-8 grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-x-14">
            {[milestones.slice(0, half), milestones.slice(half)].map((part) => (
              <ol key={part[0].year}>
                {part.map((m) => (
                  <li key={m.year} className="border-b border-brand-1/20">
                    {m.items.length === 0 ? (
                      <div className="flex min-h-[56px] items-center gap-4 py-2.5 md:gap-6">
                        <span className="w-32 shrink-0 whitespace-nowrap text-xl font-extrabold tabular-nums leading-none tracking-[-0.02em] text-[#0077a8] md:w-40 md:text-2xl">{m.year}</span>
                        <span className="min-w-0 flex-1 font-semibold leading-snug">{m.title}</span>
                      </div>
                    ) : (
                      <details className="group">
                        <summary className="flex min-h-[56px] cursor-pointer list-none items-center gap-4 py-2.5 hover:text-brand-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-1 md:gap-6 [&::-webkit-details-marker]:hidden">
                          <span className="w-16 shrink-0 text-2xl font-extrabold tabular-nums leading-none tracking-[-0.02em] text-[#0077a8] md:w-20 md:text-3xl">{m.year}</span>
                          <span className="min-w-0 flex-1 font-semibold leading-snug">{m.title}</span>
                          <ChevronDown size={20} aria-hidden className="shrink-0 text-brand-1 transition-transform group-open:rotate-180" />
                        </summary>
                        <div className="space-y-3 pb-6 pr-2 text-base md:pl-[6.5rem]">
                          {m.items.map((t) => (
                            <p key={t}>{t}</p>
                          ))}
                        </div>
                      </details>
                    )}
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-brand-1 text-white ${PAD}`}>
        <div className={WRAP}>
          <h2 className={H2}>Хамт олон</h2>
          <div className={`mt-9 grid grid-cols-1 gap-5 ${wide ? "" : "lg:grid-cols-[1.5fr_1fr] lg:items-end"}`}>
            {[[latest], earlier].map((group, g) => (
              <div key={g} className={`grid gap-5 ${wide ? (g === 1 ? "lg:grid-cols-3" : "") : g === 0 ? "order-last lg:order-none" : ""}`}>
                {group.map((t) => (
                  <figure key={t.photo.src}>
                    <div className="relative">
                      <Image src={t.photo.src} alt={t.photo.caption} width={t.photo.width} height={t.photo.height} sizes={wide && g === 0 ? "100vw" : "(min-width: 1024px) 720px, 100vw"} className="block h-auto w-full" />
                      {t.year && <span className="absolute bottom-0 left-0 bg-brand-1 pr-4 pt-1.5 text-3xl font-extrabold leading-tight">{t.year}</span>}
                    </div>
                    {t.names && (
                      <details className="group text-sm">
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 font-semibold text-[#9fe0ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
                          Зурагт хэн байна <ChevronDown size={16} aria-hidden className="transition-transform group-open:rotate-180" />
                        </summary>
                        <div className="max-w-[80ch] space-y-2 pb-4">
                          {t.names.map((n) => (
                            <p key={n}>{n}</p>
                          ))}
                        </div>
                      </details>
                    )}
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {people && (
        <section className={`bg-white ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-brand-1`}>Ахмад холбоочид</h2>
            <People people={people} />
          </div>
        </section>
      )}

      {memoirs && (
        <section className={`bg-[#e6f6fd] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-brand-1`}>Дурсамж</h2>
            <Memoirs people={memoirs} />
          </div>
        </section>
      )}

      <section className={`bg-white ${PAD}`}>
        <div className={WRAP}>
          <h2 className={`${H2} text-brand-1`}>{awards.title ?? "Шагнал, амжилт"}</h2>
          {awards.years && (
            <dl className="mb-9 mt-9 grid grid-cols-1 gap-x-11 gap-y-6 lg:grid-cols-3">
              {awards.years.map((a) => (
                <div key={a.title}>
                  <dt className="font-bold leading-snug">{a.title}</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 text-xl font-extrabold tabular-nums text-[#0077a8]">
                    {a.years.map((y) => (
                      <span key={y}>{y}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {awards.people && (
            <dl className="mt-9 grid grid-cols-1 gap-x-11 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {awards.people.map((a) => (
                <div key={a.name}>
                  <dt className="text-xl font-bold leading-snug">{a.name}</dt>
                  {a.items.map((x) => (
                    <dd key={x.title} className="mt-1 flex gap-3 text-base leading-snug">
                      <span className="font-extrabold tabular-nums text-[#0077a8]">{x.year}</span>
                      <span>{x.title}</span>
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          )}
          {awards.text && <p className="max-w-[70ch]">{awards.text}</p>}
        </div>
      </section>

      <section className={`bg-[#e6f6fd] ${PAD}`}>
        <div className={WRAP}>
          <h2 className={`${H2} text-brand-1`}>Холбооны газрын дарга нар</h2>
          <ol className="mt-9 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 md:gap-x-8 lg:grid-cols-5">
            {leaders.map((l) => (
              <li key={l.name}>
                <p className="text-base font-bold leading-snug sm:text-lg md:text-xl">{l.name}</p>
                <p className="tabular-nums">{l.to === l.from ? l.from : l.to ? `${l.from}–${l.to}` : `${l.from} оноос`}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {gallery && (
        <section className={`bg-white ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-brand-1`}>Зургийн цомог</h2>
            <Gallery photos={gallery} />
          </div>
        </section>
      )}

      {location && (
        <section className="bg-brand-2 py-10 text-[#0c2350] md:py-16">
          <div className={WRAP}>
            <h2 className={H2}>Холбоо барих</h2>
            <dl className="mt-7 grid grid-cols-1 gap-x-11 gap-y-5 md:grid-cols-2">
              <div>
                <dt className="text-sm font-bold">Хаяг</dt>
                <dd>{location.address}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold">Цагийн хуваарь</dt>
                <dd>{location.hours}</dd>
              </div>
              {location.phones.length > 0 && (
                <div>
                  <dt className="text-sm font-bold">Утас</dt>
                  <dd className="flex flex-wrap gap-x-4">
                    {location.phones.map((p) => (
                      <a key={p} href={`tel:${p}`} className="py-1 font-bold underline">
                        {p}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
              {location.emails.length > 0 && (
                <div>
                  <dt className="text-sm font-bold">И-мэйл</dt>
                  <dd className="flex flex-col">
                    {location.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="break-all py-1 font-bold underline">
                        {e}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </section>
      )}
    </article>
  );
}
