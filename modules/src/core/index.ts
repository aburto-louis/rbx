import { countries, countryCodes, countryMap } from "./mod.countries"

/* Countries: Official ISO data. */

export type { Country, CountryCode } from "./mod.countries"

export const country = {
  data: countries,
  fold: (v: string) => v.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
  lookup: (k: string) => countryMap.get(k),
} as const

export const countryCode = {
  data: countryCodes,
  rgx: /^[A-Z]{2}$/,
  glob: "[A-Z][A-Z]",
} as const

/* Timestamp: All values are in seconds. */

export const unixTime = {
  range: { min: 1, max: 10_000_000_000 },
  oneHour: 60 * 60,
  oneWeek: 7 * 24 * 60 * 60,
  now: () => Math.floor(Date.now() / 1_000),
  date: (v: number) => new Date(v * 1_000),
} as const
