// A number, or a string of one (`${number}` excludes e.g. "", "1px", and "Infinity")
export const numberType = "number | `${number}`"

/**
 * Types a set of keywords, closed unless `open`, which keeps other strings while still suggesting the keywords
 *
 * @param { Array<string> } keywords
 * @param { { open?: boolean, others?: Array<string> } } options, where `others` are the types of non-keyword values
 * @returns { import("./language").ValueInfo }
 */
export const getKeywordsType = (keywords, { open = false, others = [] } = {}) => ({
  type: [...keywords.map(keyword => JSON.stringify(keyword)), ...others, ...(open ? ["(string & {})"] : [])].join(" | "),
  keywords,
  ...(open && { open: true })
})

/**
 * Types an HTML attribute from its value grammar in the spec's attributes index, e.g.
 * - "Boolean attribute" → `boolean | "" | "checked"`
 * - "Valid non-negative integer greater than zero" → number | `${number}`
 * - "Valid non-negative integer between 0 and 8" → `0 | 1 | … | 8 | "0" | "1" | … | "8"`
 * - `Valid floating-point number greater than zero, or "any"` → number | `${number}` | "any"
 * - `"auto"; "manual"; "hint"; the empty string` → `"auto" | "manual" | "hint" | "" | (string & {})`
 * - `"1"; "a"; "A"; "i"; "I"` → `"1" | "a" | "A" | "i" | "I"`
 * - anything else (URLs, tokens, dates, CSS, …) → `string`
 *
 * Keywords stay open, as HTML matches them ASCII case-insensitively (and some grammars have other values, like MIME types),
 * unless some differ only by case, which makes them case-sensitive
 *
 * @param { string } attribute
 * @param { Element } typeDescription
 * @returns { import("./language").ValueInfo }
 */
export const getHTMLType = (attribute, typeDescription) => {
  // e.g. "Valid floating-point number*", where the asterisk refers to a footnote
  const grammar = typeDescription.textContent.replace(/\s+/g, " ").trim().replace(/\*$/, "")

  // `true` and `false` add and remove the attribute, like `Element.toggleAttribute()`
  if (grammar === "Boolean attribute")
    return { type: `boolean | "" | ${JSON.stringify(attribute)}`, boolean: true }

  if (/^Valid (non-negative integer|integer|floating-point number)\b/.test(grammar)) {
    const range = grammar.match(/^Valid (?:non-negative )?integer between (\d+) and (\d+)$/)
    if (range) {
      const numbers = Array.from({ length: range[2] - range[1] + 1 }, (_, i) => Number(range[1]) + i)
      return { type: [...numbers, ...numbers.map(number => JSON.stringify(String(number)))].join(" | ") }
    }

    const keywords = [...grammar.matchAll(/"([^"]+)"/g)].map(([, keyword]) => keyword)
    return keywords.length
      ? { type: [numberType, ...keywords.map(keyword => JSON.stringify(keyword))].join(" | "), keywords }
      : { type: numberType }
  }

  // e.g. `"any"; "closerequest"; "none";`
  const keywords = grammar.split(/;\s*/).flatMap(part =>
    part === "the empty string"
      ? [""]
      : part.match(/^(?:ASCII case-insensitive match for )?"([^"]+)"$/)?.slice(1) ?? []
  )
  if (!keywords.length)
    return { type: "string" }

  const isCaseSensitive = new Set(keywords.map(keyword => keyword.toLowerCase())).size < keywords.length
  return getKeywordsType(keywords, { open: !isCaseSensitive })
}

/**
 * Types an ARIA attribute from its value type and the values in its definition, e.g.
 * - "true/false" → `"false" | "true"`
 * - "token" → `"off" | "polite" | "assertive"`
 * - "token list" → `"additions" | "all" | "removals" | "text" | (string & {})`, as tokens can be combined
 * - "integer" → number | `${number}`, by the link's text, as e.g. `aria-colindextext` links "string" to the integer value type
 *
 * @param { Element } typeDescription
 * @param { Array<string> } values
 * @returns { import("./language").ValueInfo }
 */
export const getAriaType = (typeDescription, values) => {
  const valueTypes = [...typeDescription.querySelectorAll("a")].map(link => link.textContent.trim())

  if (valueTypes.some(valueType => ["integer", "number"].includes(valueType)))
    return { type: numberType }

  if (valueTypes.some(valueType => ["true/false", "tristate", "true/false/undefined", "token"].includes(valueType)))
    return getKeywordsType(values)

  if (valueTypes.includes("token list"))
    return getKeywordsType(values, { open: true })

  return { type: "string" }
}

// The top-level alternatives of a value definition syntax, outside of brackets and not `||`, e.g.
// `none | [ fill || stroke ]` → ["none", "[ fill || stroke ]"]
const getAlternatives = syntax => {
  const alternatives = []
  let depth = 0, start = 0
  for (let i = 0; i < syntax.length; i++) {
    const character = syntax[i]
    if ("[(".includes(character)) depth++
    else if ("])".includes(character)) depth--
    else if (character === "|" && depth === 0 && syntax[i + 1] !== "|" && syntax[i - 1] !== "|") {
      alternatives.push(syntax.slice(start, i).trim())
      start = i + 1
    }
  }
  alternatives.push(syntax.slice(start).trim())

  // e.g. `[ normal | bold | <number [1,1000]> ]`
  const [only] = alternatives
  return alternatives.length === 1 && /^\[.*\]$/.test(only) && getAlternatives(only.slice(1, -1)).length > 1
    ? getAlternatives(only.slice(1, -1))
    : alternatives
}

// More than this many keywords from a reference (like `<color>`'s named colors) would only be noise
const maxReferencedKeywords = 24

/**
 * The keywords of a value definition syntax, through the references it's only an alternative of, and whether it has nothing else
 *
 * @param { string } syntax
 * @param { (name: string, isProperty: boolean) => string | undefined } resolve a type's (`<length>`) or property's (`<'fill'>`) syntax
 * @returns { { keywords: Array<string>, closed: boolean } }
 */
const getSyntaxKeywords = (syntax, resolve, depth = 0) => {
  const keywords = []
  let closed = true

  for (const alternative of getAlternatives(syntax)) {
    if (/^[a-z][\w-]*$/i.test(alternative)) {
      keywords.push(alternative)
      continue
    }

    // e.g. `<baseline-metric>` and `<'overflow-block'>`, but not `<number [0,∞]>` or `<length>#`
    const [, quote, name] = alternative.match(/^<('?)([\w-]+)'?>$/) ?? []
    const referenced = name && depth < 4 && resolve(name, Boolean(quote))
    const inner = referenced && getSyntaxKeywords(referenced, resolve, depth + 1)
    if (inner && inner.keywords.length <= maxReferencedKeywords) {
      keywords.push(...inner.keywords)
      closed &&= inner.closed
    }
    else
      closed = false
  }

  return { keywords: [...new Set(keywords)], closed }
}

/**
 * Types an SVG attribute or CSS property from its value definition syntax, like `nonzero | evenodd`.
 * Only keywords is a closed set, unless they're matched case-insensitively (as CSS does), and anything else is loose,
 * suggesting the keywords among its alternatives
 *
 * @param { string | undefined } syntax
 * @param { { resolve?: (name: string, isProperty: boolean) => string | undefined, caseInsensitive?: boolean } } options
 * @returns { import("./language").ValueInfo }
 */
export const getCSSSyntaxType = (syntax, { resolve = () => undefined, caseInsensitive = false } = {}) => {
  const loose = "number | string"
  if (!syntax) return { type: loose }

  const { keywords, closed } = getSyntaxKeywords(syntax, resolve)
  if (!keywords.length) return { type: loose }

  return closed
    ? getKeywordsType(keywords, { open: caseInsensitive })
    : getKeywordsType(keywords, { open: true, others: ["number"] })
}
