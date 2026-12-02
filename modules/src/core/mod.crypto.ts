export const memoryCost = 65_536
export const timeCost = 2

export const salt = "kcaxaWdkqbHBGdwl+6jjB79+UpxYANR64Ow/RVJs44c"
export const digest = "kbSlLuPVxD5WqrzOvXkm8S+rg/0nrn2lunJlYV9KRjI"

export function argonStr({
  m = memoryCost,
  t = timeCost,
  s = salt,
  d = digest,
}: {
  m?: number
  t?: number
  s?: string
  d?: string
} = {}) {
  return `$argon2id$v=19$m=${m},t=${t},p=1$${s}$${d}`
}
