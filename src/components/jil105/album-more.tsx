import Image from "next/image";
import { ChevronDown } from "lucide-react";
import type { Person105, Photo105 } from "@/lib/history105";

const FOCUS = "cursor-pointer list-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-1 [&::-webkit-details-marker]:hidden";

/** Хөргийн тор: дарахад тухайн хүн бүтэн мөр эзэлж, намтар нь нээгдэнэ */
export function People({ people }: { people: Person105[] }) {
  return (
    <div className="mt-9 grid grid-flow-row-dense grid-cols-3 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-6 md:gap-y-9 lg:grid-cols-6">
      {people.map((p) => {
        const words = p.name.split(" ");
        const card = (
          <>
            <span className="relative block aspect-[4/5] w-full shrink-0 overflow-hidden bg-slate-200 group-open:w-28 md:group-open:w-44">
              <Image src={p.photo.src} alt="" fill sizes="(min-width: 768px) 300px, 60vw" className="object-cover object-top" style={{ objectPosition: p.photo.focus }} />
            </span>
            <span className="mt-2 block min-w-0 leading-snug group-open:mt-0">
              {words.length > 1 && <span className="block break-words text-xs md:text-sm">{words.slice(0, -1).join(" ")}</span>}
              <span className="block break-words text-[13px] font-bold tracking-tight md:text-lg md:tracking-normal">{words[words.length - 1]}</span>
              <span className="mt-1 hidden text-sm text-slate-600 group-open:block md:block">{p.role}</span>
              {p.text.length > 0 && (
                <span className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#0077a8] md:text-sm">
                  <span className="group-open:hidden">Намтар</span>
                  <span className="hidden group-open:inline">Хаах</span>
                  <ChevronDown size={14} aria-hidden className="transition-transform group-open:rotate-180" />
                </span>
              )}
            </span>
          </>
        );
        return p.text.length ? (
          <details key={p.name} className="group open:col-span-full open:bg-[#e6f6fd] open:p-4 md:open:p-7">
            <summary className={`${FOCUS} block group-open:flex group-open:items-end group-open:gap-4 md:group-open:gap-7`}>{card}</summary>
            <Paragraphs text={p.text} />
          </details>
        ) : (
          <div key={p.name}>{card}</div>
        );
      })}
    </div>
  );
}

function Paragraphs({ text }: { text: string[] }) {
  return (
    <div className="mt-5 max-w-[72ch] space-y-3 text-base">
      {text.map((t) => (
        <p key={t}>{t}</p>
      ))}
    </div>
  );
}

export function Memoirs({ people }: { people: Person105[] }) {
  return (
    <div className="mt-8 border-t border-brand-1/20">
      {people.map((p) => (
        <details key={p.name} className="group border-b border-brand-1/20">
          <summary className={`${FOCUS} flex items-center gap-4 py-4 hover:text-brand-1 md:gap-7`}>
            <span className="relative block h-24 w-[4.8rem] shrink-0 overflow-hidden md:h-32 md:w-[6.4rem]">
              <Image src={p.photo.src} alt="" fill sizes="110px" className="object-cover object-top" />
            </span>
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block text-lg font-bold md:text-2xl">{p.name}</span>
              <span className="mt-1 block text-sm md:text-base">{p.role}</span>
            </span>
            <ChevronDown size={22} aria-hidden className="shrink-0 text-brand-1 transition-transform group-open:rotate-180" />
          </summary>
          <div className="pb-8 md:pl-[8.15rem]">
            <Paragraphs text={p.text} />
          </div>
        </details>
      ))}
    </div>
  );
}

const Grid = ({ photos }: { photos: Photo105[] }) => (
  <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-6 lg:grid-cols-3">
    {photos.map((p) => (
      <figure key={p.src}>
        {/* Дарахад зураг бүтнээрээ шинэ цонхонд нээгдэнэ */}
        <a href={p.src} target="_blank" rel="noreferrer" className="relative block aspect-[3/2] overflow-hidden bg-slate-200">
          <Image src={p.src} alt={p.caption} fill sizes="(min-width: 1024px) 380px, 50vw" className={p.height > p.width ? "object-contain" : "object-cover"} />
        </a>
        <figcaption className="mt-2 text-xs leading-snug md:text-sm">{p.caption}</figcaption>
      </figure>
    ))}
  </div>
);

export function Gallery({ photos }: { photos: Photo105[] }) {
  return (
    <div className="mt-9">
      <Grid photos={photos.slice(0, 6)} />
      {photos.length > 6 && (
        <details className="group mt-8">
          <summary className={`${FOCUS} inline-flex min-h-[48px] items-center gap-2 bg-brand-1 px-6 font-bold text-white`}>
            <span className="group-open:hidden">Бусад {photos.length - 6} зургийг үзэх</span>
            <span className="hidden group-open:inline">Хураах</span>
            <ChevronDown size={18} aria-hidden className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-8">
            <Grid photos={photos.slice(6)} />
          </div>
        </details>
      )}
    </div>
  );
}
