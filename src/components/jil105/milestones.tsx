"use client";

import { useState } from "react";
import type { UnitHistory } from "@/lib/history105";

type Milestone = UnitHistory["milestones"][number];

const label = (d: string) => (d === "2010" ? "2010-аас" : d === "2000" ? "2000-аад" : `${d}-ээд`);

/** Он дарааллыг арван жилээр нь сонгож үзнэ */
export default function Milestones105({ milestones }: { milestones: Milestone[] }) {
  // 2010 оноос хойшхыг нэг бүлэгт нэгтгэнэ
  const decadeOf = (m: Milestone) => (Number(m.year) >= 2010 ? "2010" : `${m.year.slice(0, 3)}0`);
  const decades = Array.from(new Set(milestones.map(decadeOf)));
  const [active, setActive] = useState(decades[0]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 border-b-2 border-[#1b3568]">
        <h2 className="pb-4 text-3xl font-bold leading-tight text-[#1b3568] md:text-4xl">Он дараалал</h2>
        <div className="flex w-full gap-6 sm:w-auto md:gap-8" role="group" aria-label="Арван жилээр сонгох">
          {decades.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={active === d}
              onClick={() => setActive(d)}
              className={`-mb-0.5 min-h-[48px] whitespace-nowrap border-b-4 text-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3568] ${
                active === d ? "border-[#1b3568] font-bold text-[#1b3568]" : "border-transparent text-[#4a5a75] hover:text-[#1b3568]"
              }`}
            >
              {label(d)}
            </button>
          ))}
        </div>
      </div>

      <ol>
        {milestones
          .filter((m) => decadeOf(m) === active)
          .map((m) => (
            <li key={m.year} className="grid grid-cols-1 gap-x-12 gap-y-2 border-b border-[#1b3568]/20 py-7 last:border-b-0 md:grid-cols-[9rem_minmax(0,1fr)]">
              <h3 className="text-4xl leading-none text-[#1b3568] md:text-5xl">{m.year}</h3>
              <div className="max-w-[68ch] space-y-4 leading-[1.7] text-[#26324a]">
                {m.items.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </li>
          ))}
      </ol>
    </div>
  );
}
