import { describe, expect, test } from "bun:test"
import { passwordHash, tokenHash } from "../index"
import { argonStr, digest, salt } from "../mod.crypto"

const rgx = {
  argon: passwordHash.rgx,
  sha: tokenHash.rgx,
} as const

const mem = { min: 1_000, max: 999_999 }
const time = { min: 1, max: 9 }

const argon2id = await Bun.password.hash("test", {
  algorithm: passwordHash.algorithm,
  memoryCost: passwordHash.memoryCost,
  timeCost: passwordHash.timeCost,
})

const sha256 = Bun.SHA256.hash("test", tokenHash.variant)

describe("Password Hash", () => {
  test("Regex accepts fn output", () => {
    expect(rgx.argon.test(argon2id)).toBe(true)
  })
  test("Regex accepts dummy hash", () => {
    expect(rgx.argon.test(passwordHash.dummy)).toBe(true)
  })
  test("Regex accepts params in range", () => {
    expect(rgx.argon.test(argonStr({ m: mem.min, t: time.min }))).toBe(true)
    expect(rgx.argon.test(argonStr({ m: mem.max, t: time.max }))).toBe(true)
  })
  test("Regex rejects params outside range", () => {
    expect(rgx.argon.test(argonStr({ m: mem.min - 1 }))).toBe(false)
    expect(rgx.argon.test(argonStr({ m: mem.max + 1 }))).toBe(false)
    expect(rgx.argon.test(argonStr({ t: time.min - 1 }))).toBe(false)
    expect(rgx.argon.test(argonStr({ t: time.max + 1 }))).toBe(false)
  })
  test("Regex rejects invalid salt length", () => {
    expect(rgx.argon.test(argonStr({ s: `${salt}=` }))).toBe(false)
    expect(rgx.argon.test(argonStr({ s: `${salt.slice(0, -1)}` }))).toBe(false)
  })
  test("Regex rejects invalid digest length", () => {
    expect(rgx.argon.test(argonStr({ d: `${digest}=` }))).toBe(false)
    expect(rgx.argon.test(argonStr({ d: `${digest.slice(0, -1)}` }))).toBe(
      false
    )
  })
})

describe("Token Hash", () => {
  test("Regex accepts fn output", () => {
    expect(rgx.sha.test(sha256)).toBe(true)
  })
  test("Regex accepts 64 lowercase hex chars only", () => {
    expect(rgx.sha.test("a".repeat(64))).toBe(true)
    expect(rgx.sha.test("0".repeat(64))).toBe(true)
    expect(rgx.sha.test("A".repeat(64))).toBe(false)
    expect(rgx.sha.test("g".repeat(64))).toBe(false)
    expect(rgx.sha.test("a".repeat(63))).toBe(false)
    expect(rgx.sha.test("a".repeat(65))).toBe(false)
  })
})
