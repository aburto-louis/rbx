import { z } from "zod"
import { countryCode } from "../core"

export const zCountryCode = z.enum(countryCode.data, "Invalid Country Code")

export const zId = z.int().positive("Invalid ID: Must be positive.")
