import { passwordHash, tokenHash } from "modules/server"

const algorithm = passwordHash.algorithm

export async function hashPassword(password: string): Promise<string> {
  return Bun.password.hash(password, {
    algorithm: algorithm,
    memoryCost: passwordHash.memoryCost,
    timeCost: passwordHash.timeCost,
  })
}

export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  try {
    return await Bun.password.verify(password, hash, algorithm)
  } catch {
    return false
  }
}

export function hashToken(token: string) {
  return Bun.SHA256.hash(token, tokenHash.variant)
}
