import { z } from "zod"
import {
  zCountryCode,
  zId,
  zPasswordHash,
  zTokenHash,
  zUnixTime,
} from "./mod.zod"

export const userRowSchema = z.strictObject({
  id: zId,
  name: z.string(),
  email: z.email().lowercase(),
  username: z.string().lowercase(),
  passwordHash: zPasswordHash,
  countryCode: zCountryCode.nullable(),
  aviKey: z.string().nullable(),
  admin: z.boolean(),
  createdAt: zUnixTime,
})

export type UserRow = z.infer<typeof userRowSchema>

export const userSessionSchema = z.strictObject({
  tokenHash: zTokenHash,
  userId: userRowSchema.shape.id,
  createdAt: zUnixTime,
  expiresAt: zUnixTime,
})

export type UserSession = z.infer<typeof userSessionSchema>
