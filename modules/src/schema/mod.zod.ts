import { z } from "zod"
import { countryCode, unixTime } from "../core"

function zInt({ min, max }: { min: number; max: number }) {
  return z.int().min(min, `min ${min}`).max(max, `max ${max}`)
}

export const zCountryCode = z.enum(countryCode.data, "Invalid Country Code")

export const zId = z.int().positive("Invalid ID: Must be positive.")

export const zUnixTime = zInt(unixTime.range)
