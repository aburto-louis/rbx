import { z } from "zod"
import { countryCode, passwordHash, tokenHash, unixTime } from "../core"

function zInt({ min, max }: { min: number; max: number }) {
  return z.int().min(min, `min ${min}`).max(max, `max ${max}`)
}

function zStr({ min, max }: { min: number; max: number }, rgx?: RegExp) {
  const str = z.string().min(min, `min ${min}`).max(max, `max ${max}`)
  return rgx ? str.regex(rgx, `${rgx.source}`) : str
}

export const zCountryCode = z.enum(countryCode.data, "Invalid Country Code")

export const zId = z.int().positive("Invalid ID: Must be positive")

export const zPasswordHash = zStr(passwordHash.len, passwordHash.rgx)

export const zTokenHash = z.string().regex(tokenHash.rgx, "Invalid Token Hash")

export const zUnixTime = zInt(unixTime.range)
