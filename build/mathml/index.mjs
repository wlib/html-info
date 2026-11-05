import { JSDOM } from "jsdom"

import { writeLanguage, readLanguage } from "../utils/language.mjs"
import { numberType, getKeywordsType } from "../utils/attributes.mjs"

const mathmlCore = (await JSDOM.fromURL("https://w3c.github.io/mathml-core/")).window.document

// Attributes MathML defines as HTML's, like `id` and `href`, are typed as HTML's
const html = await readLanguage("html")

const withoutSpecLinks = ({ specLink, specLinks, ...valueInfo }) => valueInfo

const specLinkOf = dfn => new URL(`#${dfn.id}`, mathmlCore.URL).href

/**
 * Types a MathML attribute from the prose that defines its value, e.g.
 * - "The href, target, … attributes have the same syntax and semantics as defined for the HTML <a> element" → `<a href>`'s
 * - "The id, class, … attributes have the same syntax and semantics as defined for id, class, … on HTML elements" → HTML's
 * - "The columnspan (respectively rowspan) attribute has the same syntax and semantics as the colspan (respectively rowspan)
 *   attribute on the <td> element" → `<td colspan>`'s
 * - "must have a value that is a boolean" → `"true" | "false" | (string & {})`
 * - "must be an ASCII case-insensitive match to ltr or rtl" → `"ltr" | "rtl" | (string & {})`
 * - "+<U>, -<U> or <U> where <U> is an unsigned-integer" → number | `${number}`
 * - anything else (lengths, colors, …) → `string`
 *
 * Keywords stay open, as MathML matches them ASCII case-insensitively
 *
 * @param { string } attribute
 * @param { Array<string> } paragraphs the prose about the attribute, most specific first
 * @returns { import("../utils/language").ValueInfo }
 */
const getMathMLType = (attribute, paragraphs) => {
  for (const text of paragraphs) {
    const element = text.match(/same syntax and semantics as defined for the HTML <([\w-]+)> element/)?.[1]
    if (element)
      return withoutSpecLinks(html.tagToAttributes[element].specificAttributes[attribute])

    if (/same syntax and semantics as defined for .* on HTML elements/.test(text) && html.globalAttributes[attribute])
      return withoutSpecLinks(html.globalAttributes[attribute])

    const respectively = text.match(/The ([\w-]+) \(respectively ([\w-]+)\) attribute has the same syntax and semantics as the ([\w-]+) \(respectively ([\w-]+)\) attribute on the <([\w-]+)> element/)
    if (respectively) {
      const [, first, second, htmlFirst, htmlSecond, htmlElement] = respectively
      const htmlAttribute = { [first]: htmlFirst, [second]: htmlSecond }[attribute]
      if (htmlAttribute)
        return withoutSpecLinks(html.tagToAttributes[htmlElement].specificAttributes[htmlAttribute])
    }

    if (/must (have (a )?values? that (is|are) |be )?(a )?booleans?\b/.test(text))
      return getKeywordsType(["true", "false"], { open: true })

    // e.g. "match to ltr or rtl", or "match to one of these values" after "either infix, prefix or postfix"
    const match = text.match(/ASCII case-insensitive match (?:to|of) (one of these values|[\w-]+(?:(?:, | or )[\w-]+)*)/)?.[1]
    const list = match === "one of these values" ? text.match(/either ([\w-]+(?:(?:, | or )[\w-]+)*)/)?.[1] : match
    if (list)
      return getKeywordsType(list.split(/, | or /), { open: true })

    if (/\bunsigned-integer\b/.test(text))
      return { type: numberType }
  }

  return { type: "string" }
}

// The paragraph defining `dfn`, then the others of its section that name the attribute, e.g. `<mtd columnspan>`'s
const paragraphsAbout = (dfn, attribute) => {
  const section = dfn.closest("section")
  const named = [...section?.querySelectorAll("p") ?? []].filter(p => new RegExp(`\\b${attribute}\\b`).test(p.textContent))
  return [dfn.closest("p"), ...named]
    .filter(Boolean)
    .map(p => p.textContent.replace(/\s+/g, " ").trim())
}

// Types an attribute, describing its value by the first sentence about it, as MathML Core has no index
const getValueInfo = (dfn, attribute) => {
  const paragraphs = paragraphsAbout(dfn, attribute)
  const sentence = paragraphs.flatMap(paragraph => paragraph.split(/(?<=\.) /))
    .find(sentence => new RegExp(`\\b${attribute}\\b`).test(sentence) && /\b(must|same syntax|reserved|does not define)\b/.test(sentence))
  return {
    // e.g. "must have a value that is a <color>", where `<color>` is a CSS type
    ...(sentence && { typeDescription: sentence.replace(/<[^>]+>/g, "`$&`") }),
    ...getMathMLType(attribute, paragraphs)
  }
}

/** @type { import("../utils/language").LanguageData } */
const data = {
  globalAttributes: {},
  tagToAttributes: {}
}

for (const dfn of mathmlCore.querySelectorAll('dfn[data-dfn-type="element"]')) {
  data.tagToAttributes[dfn.textContent.trim()] = {
    specLink: specLinkOf(dfn),
    specificAttributes: {}
  }
}

const addAttribute = (dfn, elements) => {
  const attribute = dfn.textContent.trim()
  const specLink = specLinkOf(dfn)

  for (const element of elements) {
    const attributeInfo = data.tagToAttributes[element].specificAttributes[attribute] ??= {
      specLinks: [],
      ...getValueInfo(dfn, attribute)
    }
    if (!attributeInfo.specLinks.includes(specLink))
      attributeInfo.specLinks.push(specLink)
  }
}

// https://w3c.github.io/mathml-core/#global-attributes
for (const a of mathmlCore.querySelectorAll("#global-attributes > ul > li > a")) {
  const target = mathmlCore.querySelector(a.getAttribute("href"))

  // A section reference adds the attributes it defines, e.g. `intent` and `arg`
  const dfns = target.matches("dfn")
    ? [target]
    : [...target.querySelectorAll('dfn[data-dfn-type="element-attr"]')]

  for (const dfn of dfns) {
    const attribute = dfn.textContent.trim()
    // Typed by the `data-*` index signature
    if (attribute === "data-*") continue

    data.globalAttributes[attribute] = {
      ...getValueInfo(dfn, attribute),
      specLink: specLinkOf(dfn)
    }
  }
}

// "The <mo> element accepts the attributes described in 2.1.3 Global Attributes as well as the following attributes:"
for (const p of mathmlCore.querySelectorAll("p")) {
  const text = p.textContent.replace(/\s+/g, " ")
  const ul = p.nextElementSibling
  if (!/\baccepts? the attributes? described in\b/.test(text) || ul?.tagName !== "UL")
    continue

  const elements = new Set([...text.matchAll(/<([\w-]+)>/g)].map(([, element]) => element))
  for (const a of ul.querySelectorAll("li a"))
    addAttribute(mathmlCore.querySelector(a.getAttribute("href")), elements)
}

// Attributes defined for elements whose prose has no list, e.g. `accent` on `<mover>`
for (const dfn of mathmlCore.querySelectorAll('dfn[data-dfn-type="element-attr"][data-dfn-for]'))
  addAttribute(dfn, dfn.dataset.dfnFor.split(","))

await writeLanguage("mathml", "MathML", data)
