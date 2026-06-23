/**
 * cn — minimal classnames merger with no external deps.
 * Accepts strings, arrays, objects (`{ 'class': boolean }`), and ignores
 * falsy values. Later occurrences win for duplicate tokens.
 */
function flatten(input, out) {
  if (!input) return
  if (typeof input === 'string' || typeof input === 'number') {
    out.push(String(input))
    return
  }
  if (Array.isArray(input)) {
    for (const v of input) flatten(v, out)
    return
  }
  if (typeof input === 'object') {
    for (const key of Object.keys(input)) {
      if (input[key]) out.push(key)
    }
  }
}

export function cn(...inputs) {
  const out = []
  for (const i of inputs) flatten(i, out)
  // Last-wins dedupe by token (split on whitespace)
  const seen = new Set()
  const final = []
  for (let i = out.length - 1; i >= 0; i--) {
    const parts = out[i].split(/\s+/).filter(Boolean)
    for (let j = parts.length - 1; j >= 0; j--) {
      const p = parts[j]
      if (seen.has(p)) continue
      seen.add(p)
      final.unshift(p)
    }
  }
  return final.join(' ')
}
