import { mkdir, readFile, writeFile } from "node:fs/promises"

import { makeInterface, makeCommentedEntry, makeCommaSeparatedBlock } from "./typescript.mjs"

export const makeDocumentation = ({ description, typeDescription, specLink, specLinks, deprecated }) =>
  [
    description,
    typeDescription && `**Type**: ${typeDescription}`,
    specLink && `**Spec**: ${specLink}`,
    specLinks && `**Specs**:\n${specLinks.map(specLink => "- " + specLink).join("\n")}`,
    deprecated && "@deprecated"
  ]
    .filter(Boolean)
    .join("\n\n")

// Each attribute's entry in an interface, documented and optional
export const makeAttributeEntries = attributes =>
  Object.entries(attributes).map(([attribute, attributeInfo]) =>
    makeCommentedEntry(makeDocumentation(attributeInfo), attribute, attributeInfo.type, { optional: true })
  )

export const writeJSON = (url, data) =>
  writeFile(url, JSON.stringify(data, null, 2) + "\n")

/**
 * Reads `built/data/${language}/index.json`, as written by `writeLanguage`
 *
 * @param { string } language
 * @returns { Promise<import("./language").LanguageData> }
 */
export const readLanguage = async language =>
  JSON.parse(await readFile(new URL(`../../built/data/${language}/index.json`, import.meta.url), "utf8"))

/**
 * Writes `built/data/${language}/index.json` and its TypeScript declarations
 *
 * @param { string } language
 * @param { string } prefix of the generated interface names
 * @param { import("./language").LanguageData } data
 */
export const writeLanguage = async (language, prefix, data) => {
  const dataDirectory  = new URL(`../../built/data/${language}/` , import.meta.url)
  const typesDirectory = new URL(`../../built/types/${language}/`, import.meta.url)
  await mkdir(dataDirectory,  { recursive: true })
  await mkdir(typesDirectory, { recursive: true })

  await writeJSON(new URL("index.json", dataDirectory), data)

  const GlobalAttributes = makeInterface(`Standard${prefix}GlobalAttributes`, makeAttributeEntries(data.globalAttributes))

  await writeFile(
    new URL("global-attributes.d.ts", typesDirectory),
    GlobalAttributes + "\n"
  )

  const TagToAttributes = makeInterface(`Standard${prefix}TagToAttributes`,
    Object.entries(data.tagToAttributes).map(([element, elementInfo]) =>
      makeCommentedEntry(
        makeDocumentation(elementInfo),
        element,
        makeCommaSeparatedBlock(makeAttributeEntries(elementInfo.specificAttributes))
      )
    )
  )

  await writeFile(
    new URL("tag-to-attributes.d.ts", typesDirectory),
    TagToAttributes + "\n"
  )
}
