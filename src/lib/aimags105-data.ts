import { VERIFIED_SERVICE_LOCATIONS } from "./chatbot/contact";

export type ServiceLocation = (typeof VERIFIED_SERVICE_LOCATIONS)[number];

/** Газар нэгжийн бүлэг */
export const GROUPS = [
  { id: "hq", name: "Төв оффис", color: "#0EA5E9" },
  { id: "city", name: "Хотын холбооны газар", color: "#DCBA65" },
  { id: "aimag", name: "Аймгийн холбооны газар", color: "#224C9F" },
] as const;
export type GroupId = (typeof GROUPS)[number]["id"];
export const groupOf = (id: GroupId) => GROUPS.find((g) => g.id === id)!;

export type Unit105 = {
  slug: string;
  /** Бүтэн нэр (QR, постер, цонхонд) */
  name: string;
  /** Богино нэр (карт, газрын зураг) */
  short: string;
  group: GroupId;
  /** Аймгийн төв эсвэл дүүрэг */
  place?: string;
  /** Газрын зураг дээрх байрлал (багана, мөр) — зөвхөн аймагт */
  tile?: [number, number];
  location?: ServiceLocation;
  /** Нэгжийн хуудсанд харуулах бичлэгүүд (public/assets/videos/105/) */
  videos?: { title: string; src: string; poster?: string }[];
};

const loc = (name: string) => VERIFIED_SERVICE_LOCATIONS.find((l) => l.name === name);

// 1. Төв оффисын газар, төв (байгууллагын бүтцийн дагуу)
const HQ: Unit105[] = [
  ["udirdlaga-hunii-nuuts", "Удирдлага, хүний нөөцийн газар"],
  ["dotood-audit", "Дотоод аудитын газар"],
  ["innovats-biznes-hugjil", "Инновац, бизнес хөгжлийн газар"],
  ["sankhuu-aj-ahui", "Санхүү бүртгэл, аж ахуйн газар"],
  ["tekhnik-tekhnologi", "Техник, технологийн ашиглалтын газар"],
  ["marketing-borluulalt", "Маркетинг, борлуулалтын газар"],
  ["medeelliin-tekhnologi", "Мэдээллийн технологийн төв"],
  ["mts-service", "МТС сервис ХХК"],
].map(([slug, name]) => ({ slug, name, short: name, group: "hq" as const }));

// 2. Хотын холбооны газар — Улаанбаатарын үйлчилгээний төв, салбарууд
const CITY_SLUGS: Record<string, string> = {
  "Хэрэглэгчийн үйлчилгээний төв": "ub-hereglegchiin-tuv",
  "Хан-Уул үйлчилгээний төв": "ub-khan-uul",
  "Баянзүрх үйлчилгээний төв": "ub-bayanzurkh",
  "Сонгинохайрхан үйлчилгээний төв": "ub-songinokhairkhan",
  "11-р хороолол салбар": "ub-11-khoroolol",
  "3, 4-р хороолол салбар": "ub-3-4-khoroolol",
  "Өлзийт салбар": "ub-ulziit",
};
const CITY: Unit105[] = VERIFIED_SERVICE_LOCATIONS.filter((l) => l.region === "Улаанбаатар").map((l) => ({
  slug: CITY_SLUGS[l.name] ?? l.name,
  name: l.name,
  short: l.name,
  group: "city",
  place: l.address.split(",")[0],
  location: l,
}));
// Багануур: холбоо барих мэдээлэл нь contact.ts-д баталгаажаагүй тул location-гүй
CITY.push({
  slug: "ub-baganuur",
  name: "Багануурын холбооны газар",
  short: "Багануурын холбооны газар",
  group: "city",
  place: "Багануур дүүрэг",
  videos: [
    {
      title: "Бидний бахархал – бидний түүх",
      src: "/assets/videos/105/baganuur-tuukh.mp4",
      poster: "/assets/images/105/baganuur/video-poster.webp",
    },
  ],
});
// Налайх: холбоо барих мэдээлэл, түүх нь хараахан ирээгүй
CITY.push({
  slug: "ub-nalaikh",
  name: "Налайхын холбооны газар",
  short: "Налайхын холбооны газар",
  group: "city",
  place: "Налайх дүүрэг",
});

// 3. Аймгийн холбооны газар — 21 аймаг, цагаан толгойн дарааллаар
const AIMAG_INFO: [slug: string, aimag: string, center: string, tile: [number, number]][] = [
  ["arkhangai", "Архангай", "Цэцэрлэг", [3, 1]],
  ["bayan-ulgii", "Баян-Өлгий", "Өлгий", [0, 1]],
  ["bayankhongor", "Баянхонгор", "Баянхонгор", [3, 2]],
  ["bulgan", "Булган", "Булган", [4, 0]],
  ["gobi-altai", "Говь-Алтай", "Алтай", [2, 2]],
  ["gobisumber", "Говьсүмбэр", "Чойр", [6, 3]],
  ["darkhan-uul", "Дархан-Уул", "Дархан", [5, 1]],
  ["dornogobi", "Дорноговь", "Сайншанд", [7, 3]],
  ["dornod", "Дорнод", "Чойбалсан", [8, 1]],
  ["dundgobi", "Дундговь", "Мандалговь", [5, 3]],
  ["zavkhan", "Завхан", "Улиастай", [2, 1]],
  ["orkhon", "Орхон", "Эрдэнэт", [4, 1]],
  ["uvurkhangai", "Өвөрхангай", "Арвайхээр", [4, 2]],
  ["umnugobi", "Өмнөговь", "Даланзадгад", [4, 3]],
  ["sukhbaatar", "Сүхбаатар", "Баруун-Урт", [8, 2]],
  ["selenge", "Сэлэнгэ", "Сүхбаатар", [5, 0]],
  ["tuv", "Төв", "Зуунмод", [5, 2]],
  ["uvs", "Увс", "Улаангом", [1, 0]],
  ["khovd", "Ховд", "Ховд", [1, 1]],
  ["khuvsgul", "Хөвсгөл", "Мөрөн", [3, 0]],
  ["khentii", "Хэнтий", "Чингис хот", [7, 2]],
];
const AIMAG: Unit105[] = AIMAG_INFO.map(([slug, aimag, center, tile]) => {
  const name = `${aimag} аймгийн холбооны газар`;
  return { slug, name, short: aimag, group: "aimag", place: center, tile, location: loc(name) };
});

/** Улаанбаатарын нүд газрын зураг дээр (Хотын холбооны газрыг төлөөлнө) */
export const UB_TILE: [number, number] = [6, 2];

export const UNITS_105: Unit105[] = [...HQ, ...CITY, ...AIMAG];
export const findUnit = (slug: string) => UNITS_105.find((u) => u.slug === slug);
export const unitsIn = (g: GroupId) => UNITS_105.filter((u) => u.group === g);

