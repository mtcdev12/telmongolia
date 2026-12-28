"use client";

import { UB_TILE, groupOf, unitsIn } from "@/lib/aimags105-data";

const COLS = 9;
const ROWS = 4;
/** Газрын зураг дээрх Улаанбаатарын нүд — Хотын холбооны газрыг төлөөлнө */
export const UB_KEY = "__ub";

/** Жижиг дэлгэцэд зориулсан товчлол: Улаанбаатар → УБ, Баян-Өлгий → БӨ, Хөвсгөл → Хөв */
const abbr = (name: string) =>
  name === "Улаанбаатар" ? "УБ" : name.includes("-") ? name.split("-").map((p) => p[0]).join("") : name.slice(0, 3);

/** Нийлмэл нэрийг үгийн хил дээр нь мөр шилжүүлнэ: Улаан|баатар, Баян|хонгор, Өвөр|хангай… */
const SPLIT = /^(Улаан|Баян|Өвөр|Говь|Дорно|Өмнө|Дунд|Сүх|Ар)(?=[а-яөү]{3,})/;
const breakable = (name: string) => {
  const m = name.match(SPLIT);
  if (m) return [m[1] + "-", name.slice(m[1].length)];
  if (name.includes("-")) {
    const [a, b] = name.split("-");
    return [a + "-", b];
  }
  return [name];
};

type Props = {
  /** Идэвхтэй нүд: аймгийн slug эсвэл UB_KEY */
  active?: string | null;
  dimmed?: (key: string) => boolean;
  onHover?: (key: string | null) => void;
  onSelect: (key: string) => void;
};

/** Монголын схем газрын зураг: 21 аймаг + Улаанбаатар, ойролцоо газарзүйн байрлалаар */
export default function TileMap({ active, dimmed, onHover, onSelect }: Props) {
  const tiles = [
    ...unitsIn("aimag").map((u) => ({ key: u.slug, label: u.short, sub: u.name, tile: u.tile!, color: groupOf("aimag").color })),
    { key: UB_KEY, label: "Улаанбаатар", sub: groupOf("city").name, tile: UB_TILE, color: groupOf("city").color },
  ];

  return (
    <div
      className="grid gap-1.5 md:gap-2"
      style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${ROWS}, auto)` }}
      onMouseLeave={() => onHover?.(null)}
    >
      {tiles.map((t) => {
        const isActive = active === t.key;
        const isDim = dimmed?.(t.key) ?? false;
        return (
          <button
            key={t.key}
            type="button"
            aria-label={t.sub}
            title={t.sub}
            onMouseEnter={() => onHover?.(t.key)}
            onFocus={() => onHover?.(t.key)}
            onClick={() => onSelect(t.key)}
            className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-lg p-0.5 text-center text-[10px] font-semibold leading-[1.05] text-white
              outline-none transition-all duration-150 focus-visible:ring-2 focus-visible:ring-brand-2 focus-visible:ring-offset-2 md:rounded-xl
              ${isActive ? "z-10 scale-110 shadow-xl ring-2 ring-brand-2 ring-offset-2" : "hover:z-10 hover:scale-105 hover:shadow-lg"}
              ${isDim ? "opacity-20" : ""}`}
            style={{ gridColumn: t.tile[0] + 1, gridRow: t.tile[1] + 1, background: t.color, containerType: "inline-size" }}
          >
            <span className="sm:hidden">{abbr(t.label)}</span>
            <span className="hidden flex-col items-center sm:flex" style={{ fontSize: "clamp(8px, 15cqw, 15px)" }}>
              {breakable(t.label).map((part) => (
                <span key={part} className="block whitespace-nowrap">
                  {part}
                </span>
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
