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
