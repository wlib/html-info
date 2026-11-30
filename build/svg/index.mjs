import { JSDOM } from "jsdom"
import css from "@webref/css"

import { writeLanguage, readLanguage } from "../utils/language.mjs"
import { getCSSSyntaxType } from "../utils/attributes.mjs"

const [elementIndex, attributeIndex, styling] = await Promise.all([
  "https://svgwg.org/svg2-draft/eltindex.html",
  "https://svgwg.org/svg2-draft/attindex.html",
  "https://svgwg.org/svg2-draft/styling.html"
].map(async url => (await JSDOM.fromURL(url)).window.document))

// Presentation attributes take their property's value syntax, and syntaxes can refer to CSS types
const { properties, types } = await css.index()
const resolve = (name, isProperty) => (isProperty ? properties : types)[name]?.syntax

// Global attributes SVG shares with HTML (e.g. `lang` and `tabindex`) are typed as HTML's
const html = await readLanguage("html")

// Filter Effects and CSS Masking moved from drafts.fxtf.org, which SVG 2 still links to
const fixSpecLink = specLink => specLink.replace("https://drafts.fxtf.org/", "https://drafts.csswg.org/")

// The specs whose attribute definitions have a value syntax, by page
const definitionPages = /^https:\/\/(svgwg\.org\/svg2-draft\/|svgwg\.org\/specs\/animations\/|drafts\.csswg\.org\/(filter-effects|css-masking-1)\/)/

/**
 * The value syntax of the attribute defined at `specLink`, like `userSpaceOnUse | objectBoundingBox`, in any of
 * - SVG 2: `<dt id>` then a `<dd>` with a `dl.attrdef-svg2` whose "Value" is the syntax
 * - SVG Animations: a row of a `table.attrdef` (Name, Value, …)
 * - Filter Effects and CSS Masking (Bikeshed): `<dt><dfn id>operator</dfn> = "over | in | …"`
 *
 * @param { Document } document
 * @param { string } id
 */
const getSyntax = (document, id) => {
  const target = document.getElementById(id)
  if (!target) return

  // Its types are links, e.g. `<a>Clock-value</a> | "media" | "indefinite"`
  const row = target.closest("table.attrdef tr")
  if (row) {
    const cell = row.cells[1].cloneNode(true)
    for (const a of cell.querySelectorAll("a"))
      a.replaceWith(`<${a.textContent.trim()}>`)
    return cell.textContent.replace(/"([\w-]+)"/g, "$1").trim()
  }

  const dt = target.closest("dt")
  if (!dt) return

  const text = dt.textContent.replace(/\s+/g, " ")
  if (text.includes("=")) return text.slice(text.indexOf("=") + 1).trim().replace(/^"|"$/g, "")

  const valueDt = [...dt.nextElementSibling?.querySelectorAll(":scope > dl.attrdef-svg2 > dt") ?? []]
    .find(valueDt => valueDt.textContent.trim() === "Value")
  return valueDt?.nextElementSibling.textContent.replace(/\s+/g, " ").trim()
}

const attributeRows = [...attributeIndex.querySelectorAll("table.attrtable tbody tr")]
  .map(row => ({ a: row.querySelector(".attr-name a"), elements: row.cells[1] }))
  // Event handlers are typed by `ElementToEventMap` and ARIA by `StandardAriaAttributes`
  .filter(({ a }) => !/^(on|aria-|role$)/.test(a.textContent.trim()))

const definitions = new Map(
  await Promise.all(
    [...new Set(attributeRows.map(({ a }) => fixSpecLink(a.href).split("#")[0]))]
      .filter(page => definitionPages.test(page))
      .map(async page => [page, (await JSDOM.fromURL(page)).window.document])
  )
)

// Shows the syntax in the docs, as SVG's indices have no descriptions.
// SVG's own keywords are case-sensitive, and presentation attributes' are CSS's, which aren't
const getValueInfo = (syntax, { caseInsensitive = false } = {}) => ({
  ...(syntax && { typeDescription: "`" + syntax + "`" }),
  ...getCSSSyntaxType(syntax, { resolve, caseInsensitive })
})

const getAttributeSyntax = specLink => {
  const url = new URL(specLink)
  const document = definitions.get(url.href.split("#")[0])
  return document && getSyntax(document, decodeURIComponent(url.hash.slice(1)))
}

/** @type { import("../utils/language").LanguageData } */
const data = {
  globalAttributes: {},
  tagToAttributes: {}
}

// https://svgwg.org/svg2-draft/eltindex.html
for (const a of elementIndex.querySelectorAll(".element-index .element-name a")) {
  data.tagToAttributes[a.textContent.trim()] = {
    specLink: fixSpecLink(a.href),
    specificAttributes: {}
  }
}

// SVG 2 deprecates the XLink and XML namespace attributes, e.g. `xlink:href` for `href`
// https://svgwg.org/svg2-draft/changes.html#linking
const isDeprecated = attribute => /^(xlink|xml):/.test(attribute)

const addAttribute = (attribute, specLink, elements, valueInfo) => {
  const deprecated = isDeprecated(attribute) && { deprecated: true }

  if (elements.length === Object.keys(data.tagToAttributes).length) {
    data.globalAttributes[attribute] ??= { ...valueInfo, ...html.globalAttributes[attribute], specLink, ...deprecated }
    return
  }

  for (const element of elements) {
    // e.g. the index lists the `transform` presentation attribute for `<svg>` only
    if (data.globalAttributes[attribute]?.specLink === specLink) continue

    const elementInfo = data.tagToAttributes[element]
    if (!elementInfo) {
      console.warn(`skipping SVG attribute "${attribute}" of unknown element <${element}>`)
      continue
    }

    const attributeInfo = elementInfo.specificAttributes[attribute] ??= { specLinks: [], ...valueInfo, ...deprecated }
    if (!attributeInfo.specLinks.includes(specLink))
      attributeInfo.specLinks.push(specLink)
  }
}

const elementNames = node =>
  [...new Set(
    [...node.querySelectorAll(".element-name")]
      .map(span => span.textContent.trim().replace(/^‘|’$/g, ""))
  )]

// https://svgwg.org/svg2-draft/styling.html#PresentationAttributes
const presentationAttributesTable = styling.querySelector("#PresentationAttributes ~ table")
for (const row of presentationAttributesTable.tBodies[0].rows) {
  const [propertyCells, elements] = row.cells

  // Presentation attributes on "any element in the SVG namespace" are global, ignoring exceptions like `fill` on
  // animation elements, which have their own `fill` attribute. The others are geometry properties
  const elementsOrGlobal = /any element/i.test(elements.textContent)
    ? Object.keys(data.tagToAttributes)
    : elementNames(elements)

  for (const property of propertyCells.querySelectorAll("a.property")) {
    const name = property.textContent.trim()
    addAttribute(name, fixSpecLink(property.href), elementsOrGlobal, getValueInfo(properties[name]?.syntax, { caseInsensitive: true }))
  }
}

// https://svgwg.org/svg2-draft/attindex.html
for (const { a, elements } of attributeRows) {
  const specLink = fixSpecLink(a.href)
  addAttribute(a.textContent.trim(), specLink, elementNames(elements), getValueInfo(getAttributeSyntax(specLink)))
}

await writeLanguage("svg", "SVG", data)
