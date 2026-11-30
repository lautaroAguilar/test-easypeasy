import raw from "@/data/market-data.json";
import { intlLocale, type Locale } from "@/lib/i18n";

// Datos del análisis que no dependen del idioma. Los textos viven en app/[lang]/dictionaries.

export type SeriesKey = "sp" | "nas" | "dow";
export type MomentId =
  "prologo" | "inflacion" | "caida" | "fondo" | "rebote" | "cierre";

type TradingDay = {
  fecha: string;
  sp: number;
  dow: number;
  nas: number;
  rut: number;
  base?: boolean;
  media_rueda?: boolean;
};

export type Point = {
  date: string; // ISO, p. ej. "2026-11-13"
  close: Record<SeriesKey, number>;
  pct: Record<SeriesKey, number>; // % vs. cierre base (12/11)
  halfDay: boolean;
};

export const SERIES: {
  key: SeriesKey;
  name: string;
  short: string;
  color: string;
}[] = [
  { key: "nas", name: "Nasdaq", short: "Nasdaq", color: "var(--series-nas)" },
  { key: "sp", name: "S&P 500", short: "S&P 500", color: "var(--series-sp)" },
  { key: "dow", name: "Dow Jones", short: "Dow", color: "var(--series-dow)" },
];

const days = (
  raw.diario as Array<Partial<TradingDay> & { fecha: string }>
).filter((d): d is TradingDay => typeof d.sp === "number");
const base = days[0];

export const POINTS: Point[] = days.map((d) => ({
  date: d.fecha,
  close: { sp: d.sp, nas: d.nas, dow: d.dow },
  pct: {
    sp: (d.sp / base.sp - 1) * 100,
    nas: (d.nas / base.nas - 1) * 100,
    dow: (d.dow / base.dow - 1) * 100,
  },
  halfDay: !!d.media_rueda,
}));

const indexOf = (iso: string) => POINTS.findIndex((p) => p.date === iso);

export const MOMENT_IDS: MomentId[] = [
  "prologo",
  "inflacion",
  "caida",
  "fondo",
  "rebote",
  "cierre",
];

// Tramo del gráfico que ilumina cada momento (índices de días hábiles, inclusive).
const RANGE_DATES: Record<MomentId, [string, string]> = {
  prologo: ["2026-11-12", "2026-11-12"],
  inflacion: ["2026-11-12", "2026-11-13"],
  caida: ["2026-11-13", "2026-11-19"],
  fondo: ["2026-11-19", "2026-11-20"],
  rebote: ["2026-11-20", "2026-11-23"],
  cierre: ["2026-11-23", "2026-11-27"],
};

export const MOMENT_RANGES = Object.fromEntries(
  MOMENT_IDS.map((id) => [
    id,
    [indexOf(RANGE_DATES[id][0]), indexOf(RANGE_DATES[id][1])],
  ]),
) as Record<MomentId, [number, number]>;

export const SUMMARY = raw.resumen_periodo;

// ---------- Formato según el idioma ----------

const toDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

/** "13 nov" / "Nov 13", el día del mes solo, y el día de la semana corto. */
export function dayLabel(iso: string, locale: Locale) {
  const date = toDate(iso);
  const tag = intlLocale[locale];
  const label = new Intl.DateTimeFormat(tag, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  })
    .format(date)
    .replace(".", "");
  const weekday = new Intl.DateTimeFormat(tag, {
    weekday: "short",
    timeZone: "UTC",
  })
    .format(date)
    .replace(".", "");
  return { label, weekday, day: String(date.getUTCDate()) };
}

/** +4,7% / +4.7%, con signo menos tipográfico. */
export function signedPct(v: number, locale: Locale) {
  const n = new Intl.NumberFormat(intlLocale[locale], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(v));
  return `${v > 0 ? "+" : v < 0 ? "−" : ""}${n}%`;
}

/** 7.297,49 / 7,297.49 */
export function points(v: number, locale: Locale) {
  return new Intl.NumberFormat(intlLocale[locale], {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(v);
}

/** Minutos de lectura estimados (230 palabras por minuto). */
export function readMinutes(texts: string[]) {
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
