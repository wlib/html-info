import { readFile, readdir } from "node:fs/promises"
import { test, expect } from "vitest"

const read = async path => JSON.parse(await readFile(new URL(`../built/data/${path}`, import.meta.url), "utf8"))
const [html, svg, mathml] = await Promise.all(["html", "svg", "mathml"].map(language => read(`${language}/index.json`)))

const attributesOf = data => [
  ...Object.entries(data.globalAttributes),
  ...Object.values(data.tagToAttributes).flatMap(elementInfo => Object.entries(elementInfo.specificAttributes))
]

test("spec links are absolute and current", () => {
  for (const data of [html, svg, mathml]) {
    const specLinks = [
      ...Object.values(data.tagToAttributes).map(elementInfo => elementInfo.specLink),
      ...attributesOf(data).flatMap(([, attributeInfo]) => attributeInfo.specLinks ?? [attributeInfo.specLink])
    ]

    for (const specLink of specLinks) {
      const url = new URL(specLink)
      expect(url.protocol, specLink).toBe("https:")
      expect(url.hash, specLink).not.toBe("")
      expect(url.host, specLink).not.toBe("drafts.fxtf.org")
    }
  }

  // The index has linked attributes to others' definitions, e.g. `slot` to `id`'s and `headingoffset` to `tabindex`'s
  for (const [attribute, attributeInfo] of Object.entries(html.globalAttributes))
    expect(new URL(attributeInfo.specLink).hash, attribute).toContain(attribute)
})

test("event handlers and ARIA are left to the event maps and ARIA types", () => {
  for (const data of [html, svg, mathml])
    for (const [attribute] of attributesOf(data))
      expect(attribute).not.toMatch(/^(on|aria-|role$)/)
})

test("SVG attributes", () => {
  for (const attribute of ["fill", "stroke", "stroke-width", "opacity", "transform", "class", "tabindex"])
    expect(svg.globalAttributes, attribute).toHaveProperty([attribute])

  // Those SVG shares with HTML are typed as HTML's
  for (const attribute of ["class", "id", "lang", "style", "tabindex", "autofocus"])
    expect(svg.globalAttributes[attribute].type, attribute).toBe(html.globalAttributes[attribute].type)

  // Keywords come from the attribute's or presentation attribute's value syntax
  expect(svg.globalAttributes["fill-rule"].type).toBe('"nonzero" | "evenodd" | (string & {})')
  expect(svg.tagToAttributes.linearGradient.specificAttributes.gradientUnits.keywords).toEqual(["userSpaceOnUse", "objectBoundingBox"])
  expect(svg.tagToAttributes.animate.specificAttributes.fill.type).toBe('"freeze" | "remove"')
  expect(svg.globalAttributes.fill.type).toMatch(/^"none" \| .* \| number \| \(string & \{\}\)$/)
  expect(svg.tagToAttributes.a.specificAttributes["xlink:href"].deprecated).toBe(true)

  const specificAttributes = element => Object.keys(svg.tagToAttributes[element].specificAttributes)
  expect(specificAttributes("path")).toContain("d")
  expect(specificAttributes("circle")).toEqual(expect.arrayContaining(["cx", "cy", "r"]))
  expect(specificAttributes("svg")).toContain("viewBox")
  expect(specificAttributes("feGaussianBlur")).toContain("stdDeviation")
  expect(specificAttributes("path")).not.toContain("x")
  expect(specificAttributes("svg"), "duplicates the global presentation attribute").not.toContain("transform")
})

test("MathML attributes", () => {
  for (const attribute of ["displaystyle", "scriptlevel", "mathcolor", "intent", "arg"])
    expect(mathml.globalAttributes, attribute).toHaveProperty([attribute])

  const specificAttributes = element => Object.keys(mathml.tagToAttributes[element].specificAttributes)
  expect(specificAttributes("mo")).toContain("stretchy")
  expect(specificAttributes("mtd")).toContain("columnspan")
  expect(specificAttributes("a")).toContain("href")
  expect(specificAttributes("math")).toContain("display")
  expect(mathml.globalAttributes).not.toHaveProperty(["data-*"])

  // Typed from the prose, where keywords are ASCII case-insensitive, or as HTML's
  expect(mathml.globalAttributes.dir.type).toBe('"ltr" | "rtl" | (string & {})')
  expect(mathml.globalAttributes.displaystyle.keywords).toEqual(["true", "false"])
  expect(mathml.tagToAttributes.mo.specificAttributes.form.keywords).toEqual(["infix", "prefix", "postfix"])
  expect(mathml.globalAttributes.scriptlevel.type).toBe("number | `${number}`")
  expect(mathml.tagToAttributes.mtd.specificAttributes.columnspan.type).toBe(html.tagToAttributes.td.specificAttributes.colspan.type)
  for (const attribute of ["class", "id", "style", "tabindex", "autofocus", "nonce"])
    expect(mathml.globalAttributes[attribute].type, attribute).toBe(html.globalAttributes[attribute].type)
  expect(mathml.globalAttributes.mathcolor.type).toBe("string")
})

test("HTML attribute value types", () => {
  const { input, meter } = html.tagToAttributes
  expect(html.globalAttributes.dir.keywords).toEqual(["ltr", "rtl", "auto"])
  expect(html.globalAttributes.popover.type).toBe('"auto" | "manual" | "hint" | "" | (string & {})')
  expect(html.globalAttributes.headingoffset.type).toMatch(/^0 \| 1 \| .* \| 8 \| "0" \| .* \| "8"$/)
  expect(html.globalAttributes.tabindex.type).toBe("number | `${number}`")
  expect(input.specificAttributes.step.type).toBe('number | `${number}` | "any"')
  expect(meter.specificAttributes.max.type).toBe("number | `${number}`")
  expect(input.specificAttributes.max.type).toBe("string")
  expect(html.globalAttributes.title.type).toBe("string")

  for (const [attribute, attributeInfo] of attributesOf(html)) {
    const isBoolean = attributeInfo.typeDescription?.startsWith("[Boolean attribute]") ?? false
    expect(attributeInfo.boolean ?? false, attribute).toBe(isBoolean)
    if (isBoolean)
      expect(attributeInfo.type).toBe(`boolean | "" | "${attribute}"`)

    if (attributeInfo.keywords && attribute !== "type") {
      expect(attributeInfo.type, attribute).toContain(attributeInfo.keywords.map(keyword => JSON.stringify(keyword)).join(" | "))
      // Every quoted keyword, e.g. "`none`" in `"any"; "closerequest"; "none";`
      const quoted = attributeInfo.typeDescription.match(/"[^"]+"/g)
      expect(attributeInfo.keywords.filter(Boolean).length, attribute).toBe(quoted.length)
    }
  }

  expect(html.tagToAttributes.dialog.specificAttributes.closedby.keywords).toEqual(["any", "closerequest", "none"])

  // Keywords are open, as they're ASCII case-insensitive, unless some differ by case (and `<input type>`'s discriminate)
  const closed = Object.entries(html.tagToAttributes).flatMap(([element, { specificAttributes }]) =>
    Object.entries(specificAttributes)
      .filter(([, attributeInfo]) => attributeInfo.keywords && !attributeInfo.open && !attributeInfo.type.startsWith("number"))
      .map(([attribute]) => `<${element} ${attribute}>`)
  )
  expect(closed).toEqual(["<input type>", "<ol type>"])
  expect(Object.values(html.globalAttributes).every(attributeInfo => !attributeInfo.keywords || attributeInfo.open)).toBe(true)

  // Rows of the same element and attribute are merged, and an element's attribute without a row takes the others'
  expect(html.tagToAttributes.link.specificAttributes.title.description).toMatch(/^Title of the link; /)
  expect(html.tagToAttributes.form.specificAttributes.rel.description).toBe(html.tagToAttributes.a.specificAttributes.rel.description)
  expect(Object.keys(html.formAssociatedCustomElementAttributes)).toEqual(["disabled", "form", "name", "readonly"])
})

test("ARIA attribute value types", async () => {
  const aria = await read("aria/attributes.json")
  for (const attribute of ["aria-level", "aria-colcount", "aria-valuenow"])
    expect(aria[attribute].type, attribute).toBe("number | `${number}`")
  // The spec links their "string" to the integer value type
  for (const attribute of ["aria-colindextext", "aria-rowindextext", "aria-label"])
    expect(aria[attribute].type, attribute).toBe("string")

  expect(aria["aria-busy"].type).toBe('"false" | "true"')
  expect(aria["aria-checked"].keywords).toEqual(["false", "mixed", "true", "undefined"])
  expect(aria["aria-live"].keywords).toEqual(["assertive", "off", "polite"])
  // Tokens of a list can be combined
  expect(aria["aria-relevant"].open).toBe(true)
  expect(aria["aria-grabbed"].deprecated).toBe(true)
})

test("ARIA roles", async () => {
  const roles = await read("aria/roles.json")
  for (const role of ["button", "doc-chapter", "graphics-symbol"])
    expect(roles, role).toHaveProperty([role])
  expect(roles).not.toHaveProperty(["command"])
  expect(roles.directory.deprecated).toBe(true)
})

test("<input type> attributes", () => {
  const attributes = html.tagToAttributes.input.specificAttributes
  const inputTypes = attributes.type.keywords
  expect(inputTypes).toHaveLength(22)
  expect(inputTypes).toContain("datetime-local")

  const appliesTo = attribute => attributes[attribute].inputTypes
  expect(appliesTo("checked")).toEqual(["checkbox", "radio"])
  expect(appliesTo("accept")).toEqual(["file"])
  expect(appliesTo("maxlength")).toContain("password")
  expect(appliesTo("maxlength")).not.toContain("checkbox")
  for (const attribute of ["name", "value", "disabled", "form", "type"])
    expect(appliesTo(attribute), attribute).toBeUndefined()

  for (const [attribute, attributeInfo] of Object.entries(attributes))
    for (const inputType of attributeInfo.inputTypes ?? [])
      expect(inputTypes, `${attribute}: ${inputType}`).toContain(inputType)
})

test("declarations match the data", async () => {
  for (const [language, data] of Object.entries({ html, svg, mathml })) {
    const source = await readFile(new URL(`../built/types/${language}/tag-to-attributes.d.ts`, import.meta.url), "utf8")
    const blocks = Object.fromEntries([...source.matchAll(/^  "([^"]+)": \{$([\s\S]*?)^  \}/gm)].map(([, tag, block]) => [tag, block]))
    expect(Object.keys(blocks), language).toEqual(Object.keys(data.tagToAttributes).filter(tag => Object.keys(data.tagToAttributes[tag].specificAttributes).length))

    for (const [tag, { specificAttributes }] of Object.entries(data.tagToAttributes))
      for (const [attribute, { type }] of Object.entries(specificAttributes))
        expect(blocks[tag], `<${tag} ${attribute}>`).toContain(`"${attribute}"?: ${type}`)
  }
})

test("generated declarations are clean", async () => {
  const typesDirectory = new URL("../built/types/", import.meta.url)
  for (const path of await readdir(typesDirectory, { recursive: true })) {
    if (!path.endsWith(".d.ts")) continue

    const source = await readFile(new URL(path, typesDirectory), "utf8")
    expect(source, `${path} has trailing whitespace`).not.toMatch(/[ \t]$/m)
    expect(source, `${path} has an undefined type`).not.toMatch(/\*\*Type\*\*: undefined|": undefined\b/)
    expect(source.endsWith("}\n"), `${path} is not terminated by a newline`).toBe(true)
  }
})
