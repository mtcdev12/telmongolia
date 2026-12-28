"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Archive, Download, ExternalLink, Loader2, MapPin, Printer, QrCode, Search, X } from "lucide-react";
import TileMap, { UB_KEY } from "./tile-map";
import ShareButton from "./share-button";
import { GROUPS, UNITS_105, findUnit, groupOf, unitsIn, type GroupId, type Unit105 } from "@/lib/aimags105-data";

type Props = {
  qrSvgs: Record<string, string>;
  /** Номд хэвлэгдэх (токентой) холбоосууд */
  urls: Record<string, string>;
  adminKey: string;
};

const ALL = "all";

/**
 * Postel's law: оруулгыг өргөн хүлээж авна — том/жижиг үсэг, зураас, зай,
 * ө/о, ү/у ялгахгүй; латин бичиглэл, салбарын нэмэлт нэрс (alias) танина.
 */
const norm = (s: string) =>
  s.toLowerCase().replace(/ө/g, "о").replace(/ү/g, "у").replace(/ё/g, "е").replace(/[\s\-–—.,]/g, "");
const haystack = (u: Unit105) => [u.name, u.short, u.place ?? "", u.slug, ...(u.location?.aliases ?? [])].map(norm);

function QrBox({ svg, className = "" }: { svg: string; className?: string }) {
  return <div className={`aspect-square [&>svg]:h-full [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}

export default function Explorer105({ qrSvgs, urls, adminKey }: Props) {
  const k = encodeURIComponent(adminKey);
  const pngHref = (slug: string) => `/api/105jil/qr/${slug}?download&key=${k}`;
  const posterHref = (slug: string) => `/105jil/qr/poster/${slug}?key=${k}`;

  const [group, setGroup] = useState<GroupId | typeof ALL>(ALL);
  const [query, setQuery] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>(unitsIn("aimag")[0].slug);
  const [modal, setModal] = useState<string | null>(null);
  const [zipping, setZipping] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const q = norm(query.trim());
  const matches = useCallback(
    (u: Unit105) => (group === ALL || u.group === group) && (!q || haystack(u).some((h) => h.includes(q))),
    [group, q]
  );
  const list = useMemo(() => UNITS_105.filter(matches), [matches]);
  const filtered = group !== ALL || !!q;
  // Газрын зураг зөвхөн хайлтын үгээр бүдгэрнэ (табын шүүлтүүр нөлөөлөхгүй)
  const searchHit = (u: Unit105) => !q || haystack(u).some((h) => h.includes(q));
  const tileDimmed = (key: string) =>
    key === UB_KEY ? !unitsIn("city").some(searchHit) : !searchHit(findUnit(key)!);

  const previewKey = hovered ?? selected;
  const preview = previewKey === UB_KEY ? null : findUnit(previewKey)!;
  const modalUnit = modal && modal !== UB_KEY ? findUnit(modal) : null;

  // Том дэлгэцэд хажуугийн самбар шинэчлэгдэнэ (хуудас хөдлөхгүй); жижиг дэлгэцэд самбар байхгүй тул цонх нээнэ.
  // Улаанбаатар: хотын 7 салбарын жагсаалт гарна.
  const selectFromMap = (key: string) => {
    setSelected(key);
    if (!window.matchMedia("(min-width: 1024px)").matches) setModal(key);
  };

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModal(null);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [modal]);

  // Doherty threshold: ZIP бэлтгэх хугацаанд шууд хариу үзүүлнэ
  const downloadZip = async () => {
    if (zipping) return;
    setZipping(true);
    try {
      const blob = await (await fetch(`/api/105jil/qr-zip?key=${k}`)).blob();
      const href = URL.createObjectURL(blob);
      Object.assign(document.createElement("a"), { href, download: "105jil-qr-codes.zip" }).click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    } finally {
      setZipping(false);
    }
  };

  const card = (u: Unit105) => (
    <button
      key={u.slug}
      type="button"
      onClick={() => setModal(u.slug)}
      className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:border-brand-2 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-2"
    >
      <QrBox svg={qrSvgs[u.slug]} className="w-16 shrink-0 md:w-[72px]" />
      <div className="min-w-0">
        <div className="line-clamp-2 text-sm font-bold leading-snug text-brand-1 group-hover:text-brand-2">{u.name}</div>
        {u.place && <div className="mt-0.5 truncate text-xs text-slate-500">{u.place}</div>}
      </div>
    </button>
  );

  const grid = (items: Unit105[]) => (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map(card)}</div>
  );

  return (
    <>
      {/* 1. Газрын зураг + урьдчилан харах самбар */}
      <section className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 md:p-6">
          <h2 className="mb-4 text-lg font-bold text-brand-1 md:text-xl">Аймаг, хотоо сонгоно уу</h2>
          <TileMap active={previewKey} dimmed={tileDimmed} onHover={setHovered} onSelect={selectFromMap} />
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500" aria-label="Тайлбар">
            {(["city", "aimag"] as const).map((g) => (
              <li key={g} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded" style={{ background: groupOf(g).color }} />
                {groupOf(g).name}
              </li>
            ))}
          </ul>
        </div>

        {/* Самбарын өндрийг газрын зураг тодорхойлно — агуулга солигдоход хэсэг сунахгүй */}
        <aside className="relative hidden rounded-3xl bg-brand-1 text-white shadow-xl lg:block" aria-live="polite">
          <div className="absolute inset-0 flex flex-col overflow-y-auto p-6">
          {preview ? (
            <>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">{groupOf(preview.group).name}</div>
              <div className="mt-1 text-2xl font-extrabold leading-tight">{preview.short}</div>
              {preview.place && (
                <div className="flex items-center gap-1 text-sm text-white/70">
                  <MapPin size={14} /> {preview.place}
                </div>
              )}
              {/* QR нь самбарт үлдсэн өндөрт багтаж жижгэрнэ */}
              <div className="mt-4 flex min-h-0 flex-1 items-center justify-center">
                <div className="aspect-square h-full max-h-[220px] max-w-full rounded-2xl bg-white p-3">
                  <QrBox svg={qrSvgs[preview.slug]} className="h-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-4 text-sm">
                <a href={pngHref(preview.slug)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white font-semibold text-brand-1 hover:bg-slate-100">
                  <Download size={15} /> PNG татах
                </a>
                <Link href={posterHref(preview.slug)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/30 font-semibold hover:bg-white/10">
                  <Printer size={15} /> Постер
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60">Улаанбаатар</div>
              <div className="mt-1 text-2xl font-extrabold leading-tight">{groupOf("city").name}</div>
              <ul className="mt-4 divide-y divide-white/10 text-sm">
                {unitsIn("city").map((u) => (
                  <li key={u.slug}>
                    <button
                      type="button"
                      onClick={() => setModal(u.slug)}
                      title={`${u.name} — ${u.place}`}
                      className="flex min-h-[40px] w-full items-center gap-2 rounded-lg px-2 text-left hover:bg-white/10"
                    >
                      <QrCode size={15} className="shrink-0 text-brand-3" />
                      <span className="truncate font-medium">{u.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          </div>
        </aside>
      </section>

      {/* 2. Шүүлтүүр — нэг мөрөнд бүлэглэсэн (Law of Proximity) */}
      <div className="sticky top-0 z-20 -mx-2 mb-6 border-b border-slate-100 bg-white/95 px-2 py-3 backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0" role="tablist">
            {[{ id: ALL, name: "Бүгд" }, ...GROUPS].map((g) => {
              const on = group === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setGroup(g.id as GroupId | typeof ALL)}
                  className={`min-h-[40px] whitespace-nowrap rounded-full px-4 text-sm font-medium transition ${
                    on ? "bg-brand-1 text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {g.name}
                </button>
              );
            })}
          </div>
          <div className="flex flex-1 gap-2 md:justify-end">
            <label className="relative flex-1 md:max-w-xs">
              <span className="sr-only">Хайх</span>
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Хайх…"
                className="min-h-[40px] w-full rounded-full border border-slate-200 pl-9 pr-9 text-sm outline-none focus:border-brand-2"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Цэвэрлэх" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100">
                  <X size={14} />
                </button>
              )}
            </label>
            <button
              type="button"
              onClick={downloadZip}
              disabled={zipping}
              className="flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-brand-1 px-4 text-sm font-semibold text-brand-1 hover:bg-brand-1 hover:text-white disabled:opacity-70"
            >
              {zipping ? <Loader2 size={16} className="animate-spin" /> : <Archive size={16} />}
              {zipping ? "Бэлтгэж байна…" : `${UNITS_105.length} QR (ZIP)`}
            </button>
          </div>
        </div>
        {filtered && (
          <div className="mt-2 text-xs text-slate-500" aria-live="polite">
            {list.length} нэгж олдлоо
          </div>
        )}
      </div>

      {/* 3. Жагсаалт — газар нэгжээр бүлэглэнэ (Chunking, Common Region) */}
      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500">
          “{query}” олдсонгүй.{" "}
          <button type="button" className="font-semibold text-brand-2 hover:underline" onClick={() => { setQuery(""); setGroup(ALL); }}>
            Шүүлтүүрийг арилгах
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {GROUPS.map((g) => {
            const items = list.filter((u) => u.group === g.id);
            if (!items.length) return null;
            return (
              <section key={g.id} className="rounded-3xl bg-slate-50 p-4 md:p-5">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-600">
                  <span className="h-3 w-3 rounded" style={{ background: g.color }} />
                  {g.name}
                  <span className="font-normal text-slate-400">{items.length}</span>
                </h3>
                {grid(items)}
              </section>
            );
          })}
        </div>
      )}

      {/* Мобайл: Улаанбаатарын салбаруудын жагсаалт */}
      {modal === UB_KEY && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={groupOf("city").name}
        >
          <div className="relative w-full max-w-sm rounded-t-3xl bg-white p-6 pb-24 shadow-2xl sm:rounded-3xl sm:pb-6" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setModal(null)}
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
              aria-label="Хаах"
            >
              <X size={20} />
            </button>
            <div className="text-xs font-semibold text-slate-500">Улаанбаатар</div>
            <div className="mt-1 text-xl font-extrabold text-brand-1">{groupOf("city").name}</div>
            <ul className="mt-4 divide-y divide-slate-100">
              {unitsIn("city").map((u) => (
                <li key={u.slug}>
                  <button type="button" onClick={() => setModal(u.slug)} className="flex min-h-[48px] w-full items-center justify-between gap-2 text-left">
                    <span className="font-medium text-slate-800">{u.name}</span>
                    <span className="shrink-0 text-xs text-slate-400">{u.place}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Цонх */}
      {modalUnit && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modalUnit.name}
        >
          <div className="relative w-full max-w-sm rounded-t-3xl bg-white p-6 pb-24 shadow-2xl sm:rounded-3xl sm:pb-6" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setModal(null)}
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
              aria-label="Хаах"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-1.5 pr-10 text-xs font-semibold text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: groupOf(modalUnit.group).color }} />
              {groupOf(modalUnit.group).name}
            </div>
            <div className="mt-1 pr-8 text-xl font-extrabold leading-tight text-brand-1">{modalUnit.name}</div>
            {modalUnit.place && <div className="text-sm text-slate-500">{modalUnit.place}</div>}
            <QrBox svg={qrSvgs[modalUnit.slug]} className="mx-auto mt-4 w-full max-w-[240px]" />
            <a href={pngHref(modalUnit.slug)} className="mt-5 flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-1 font-semibold text-white hover:bg-brand-2">
              <Download size={17} /> PNG татах
            </a>
            <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
              <Link href={posterHref(modalUnit.slug)} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 font-medium text-slate-700 hover:bg-slate-50">
                <Printer size={15} /> Постер
              </Link>
              <a
                href={urls[modalUnit.slug]}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 font-medium text-slate-700 hover:bg-slate-50"
              >
                <ExternalLink size={15} /> Үзэх
              </a>
              <ShareButton url={urls[modalUnit.slug]} title={modalUnit.name} label="Хуулах" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
