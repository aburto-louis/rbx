import { countries, countryCodes, countryMap } from "./mod.countries"
import { argonStr, memoryCost, timeCost } from "./mod.crypto"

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

/* Crypto: Argon2id, Sha256. */

export const passwordHash = {
  algorithm: "argon2id",
  memoryCost: memoryCost,
  timeCost: timeCost,
  len: { min: 117, max: 119 },
  rgx: /^\$argon2id\$v=19\$m=[1-9]\d{3,5},t=[1-9],p=1\$[A-Za-z0-9+/]{43}\$[A-Za-z0-9+/]{43}$/,
  glob: "$argon2id$v=19$m=*,t=*,p=1$*$*",
  dummy: argonStr(),
} as const

export const tokenHash = {
  algorithm: "sha256",
  variant: "hex",
  len: 64,
  rgx: /^[0-9a-f]{64}$/,
  notGlob: "*[^0-9a-f]*",
} as const

/* Timestamp: All values are in seconds. */

export const unixTime = {
  range: { min: 1, max: 10_000_000_000 },
  oneHour: 60 * 60,
  oneWeek: 7 * 24 * 60 * 60,
  now: () => Math.floor(Date.now() / 1_000),
  date: (v: number) => new Date(v * 1_000),
} as const
