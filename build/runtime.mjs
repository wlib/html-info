import { writeFile } from "node:fs/promises"

import { readLanguage } from "./utils/language.mjs"

const tagNames = async language =>
  Object.keys((await readLanguage(language)).tagToAttributes)

const runtime = `
export const HTMLNamespace   = "http://www.w3.org/1999/xhtml"
export const SVGNamespace    = "http://www.w3.org/2000/svg"
export const MathMLNamespace = "http://www.w3.org/1998/Math/MathML"

export const HTMLTagNames   = Object.freeze(${JSON.stringify(await tagNames("html"))})
export const SVGTagNames    = Object.freeze(${JSON.stringify(await tagNames("svg"))})
export const MathMLTagNames = Object.freeze(${JSON.stringify(await tagNames("mathml"))})

// Later entries take precedence, so names shared with HTML (like \`a\`) resolve to HTML
const tagToNamespace = new Map([
  ...MathMLTagNames.map(name => [name, MathMLNamespace]),
  ...   SVGTagNames.map(name => [name,    SVGNamespace]),
  ...  HTMLTagNames.map(name => [name,   HTMLNamespace])
])

export const namespaceForTag = name =>
  tagToNamespace.get(name) ?? HTMLNamespace
`.trimStart()

await writeFile(new URL("../built/index.mjs", import.meta.url), runtime)
