import { JSDOM } from "jsdom"
import { writeFile } from "node:fs/promises"

import { makeInterface, makeCommentedEntry, makeUnion } from "../utils/typescript.mjs"
import { writeJSON, makeAttributeEntries } from "../utils/language.mjs"
import { nodeToMarkdown } from "../utils/markdown.mjs"
import { getAriaType } from "../utils/attributes.mjs"

// ARIA, and the modules that add roles for digital publishing and graphics
const [ariaSpec, ...roleModuleSpecs] = await Promise.all([
  "https://w3c.github.io/aria/",
  "https://w3c.github.io/dpub-aria/",
  "https://w3c.github.io/graphics-aria/"
].map(async url => (await JSDOM.fromURL(url)).window.document))

const isDeprecated = description => /^\[Deprecated\b/.test(description)

// https://w3c.github.io/aria/#abstract_roles
const abstractRoles = new Set(
  [...ariaSpec.querySelectorAll("#abstract_roles ul li code")]
    .map(code => code.textContent.trim())
)

// https://w3c.github.io/aria/#index_role, e.g. "<code>command</code> (abstract role)"
/** @type { import("./index").RolesData } */
const rolesData = Object.fromEntries(
  [ariaSpec, ...roleModuleSpecs].flatMap(spec =>
    [...spec.querySelectorAll("#index_role dt")].flatMap(dt => {
      const link = dt.querySelector("a")
      const name = dt.querySelector("code")?.textContent.trim() ?? link.textContent.trim()
      if (abstractRoles.has(name)) return []

      const description = nodeToMarkdown(dt.nextElementSibling)
      return [[name, {
        description,
        specLink: link.href,
        ...(isDeprecated(description) && { deprecated: true })
      }]]
    })
  )
)

await writeJSON(new URL("../../built/data/aria/roles.json", import.meta.url), rolesData)

// https://w3c.github.io/aria/#state_prop_def
/** @type { import("../utils/language").AttributesData } */
const ariaAttributesData = Object.fromEntries(
  [...ariaSpec.querySelectorAll("#index_state_prop dt")]
    .map(dt => {
      const name = dt.textContent.trim()
      const link = dt.querySelector("a")

      const detailSection = ariaSpec.querySelector(link.getAttribute("href"))
      const typeDescription = detailSection.querySelector("td:is(.property-value, .state-value)")
      // e.g. "additions text (default)"
      const values = [...detailSection.querySelectorAll(".value-name")]
        .map(value => value.textContent.replace(/\(default\)|:/g, "").trim())

      const description = nodeToMarkdown(dt.nextElementSibling)
      return [name, {
        description,
        typeDescription: nodeToMarkdown(typeDescription),
        ...getAriaType(typeDescription, values),
        specLink: link.href,
        ...(isDeprecated(description) && { deprecated: true })
      }]
    })
)

await writeJSON(new URL("../../built/data/aria/attributes.json", import.meta.url), ariaAttributesData)


const AriaRole = `
/**
 * A non-abstract role from WAI-ARIA, DPUB-ARIA or Graphics-ARIA, described in \`built/data/aria/roles.json\`
 *
 * **Spec**: https://w3c.github.io/aria/#role_definitions
 */
export type AriaRole =
${makeUnion(Object.keys(rolesData).map(role => JSON.stringify(role)))}
`.trim()

// Open, as roles are matched ASCII case-insensitively, and fallback roles can follow
const role = makeCommentedEntry(
  "The element's role, then any fallback roles for user agents that don't support it\n\n" +
  "**Spec**: https://w3c.github.io/aria/#host_general_role",
  "role",
  "AriaRole | (string & {})",
  { optional: true }
)

const AriaAttributes = makeInterface("StandardAriaAttributes", [role, ...makeAttributeEntries(ariaAttributesData)])

await writeFile(
  new URL("../../built/types/aria/index.d.ts", import.meta.url),
  AriaRole + "\n\n" + AriaAttributes + "\n"
)
