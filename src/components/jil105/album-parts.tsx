import Image from "next/image";
import type { Photo105 } from "@/lib/history105";

/** Цомогт наасан зургийн цагаан хүрээ */
export const MOUNT = "bg-white p-2.5 shadow-[0_1px_2px_rgba(20,40,80,.18),0_10px_24px_-12px_rgba(20,40,80,.35)] md:p-3.5";

export function Photo({ photo, priority = false }: { photo: Photo105; priority?: boolean }) {
  return (
    <figure>
      <div className={MOUNT}>
        <Image src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} className="block h-auto w-full" priority={priority} />
      </div>
      <figcaption className="mt-3 text-base italic leading-snug text-[#4a5a75]">{photo.caption}</figcaption>
    </figure>
  );
}

/** Шуудангийн дардас: тухайн үйл явдлын бодит огноо */
export function Postmark({ place, day, year, className = "" }: { place: string; day: string; year: string; className?: string }) {
  return (
    <svg viewBox="0 0 220 120" className={className} role="img" aria-label={`${place}, ${year} оны ${day}`}>
      <g fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="55" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="49" strokeWidth="1" />
        <path d="M14 45h92M14 77h92" strokeWidth="1.5" />
        <path d="M112 36q13-9 26 0t26 0 26 0 26 0M115 52q12-9 25 0t25 0 25 0 25 0M115 68q12-9 25 0t25 0 25 0 25 0M112 84q13-9 26 0t26 0 26 0 26 0" strokeWidth="2.5" />
      </g>
      <g fill="currentColor" textAnchor="middle" fontWeight="700">
        <text x="60" y="36" fontSize="13">{place}</text>
        <text x="60" y="68" fontSize="19">{day}</text>
        <text x="60" y="95" fontSize="16">{year}</text>
      </g>
    </svg>
  );
}
