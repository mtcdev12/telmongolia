// Түүхэн үйл явдлууд. Баталгаажсан огноо, тайлбарыг 1921 ба 2026-ийн хооронд нэмнэ үү —
// энд нэмсэн мөр бүр шугам дээр автоматаар гарна.
const EVENTS: { year: string; title: string }[] = [
  { year: "1921", title: "Харилцаа холбооны салбар үүссэн" },
  { year: "2026", title: "105 жилийн ой" },
];

/** Peak-End rule: хуудас ойн гол мессежээр төгсөнө */
export default function Timeline105() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0f2d6b] to-brand-1 px-6 py-10 text-white md:px-12">
      <div className="relative flex items-start justify-between gap-4">
        <div className="absolute left-6 right-6 top-[26px] h-0.5 bg-gradient-to-r from-white/40 via-brand-3 to-white/40 md:left-10 md:right-10" />
        {EVENTS.map((e, i) => {
          const last = i === EVENTS.length - 1;
          return (
            <div key={e.year} className={`relative flex flex-col ${i === 0 ? "items-start" : last ? "items-end text-right" : "items-center text-center"}`}>
              <div className={`h-[14px] w-[14px] rounded-full border-[3px] border-[#0f2d6b] ${last ? "bg-brand-3" : "bg-white"} mt-5`} />
              <div className={`mt-3 text-3xl font-black md:text-5xl ${last ? "text-brand-3" : ""}`}>{e.year}</div>
              <div className="mt-1 max-w-[16ch] text-xs text-white/75 md:text-sm">{e.title}</div>
            </div>
          );
        })}
        <div className="absolute left-1/2 top-[14px] -translate-x-1/2 rounded-full bg-brand-3 px-4 py-1 text-sm font-black text-brand-1 shadow-lg">
          105 жил
        </div>
      </div>
    </section>
  );
}
