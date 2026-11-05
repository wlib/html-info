import { expect } from "vitest"
import { test, fc } from "@fast-check/vitest"

import {
  HTMLNamespace,
  SVGNamespace,
  MathMLNamespace,
  HTMLTagNames,
  SVGTagNames,
  MathMLTagNames,
  namespaceForTag
} from "html-info"

const html   = new Set(HTMLTagNames)
const svg    = new Set(SVGTagNames)
const mathml = new Set(MathMLTagNames)

test("tag names are frozen and unique", () => {
  for (const tagNames of [HTMLTagNames, SVGTagNames, MathMLTagNames]) {
    expect(Object.isFrozen(tagNames)).toBe(true)
    expect(new Set(tagNames).size).toBe(tagNames.length)
  }

  expect(html.has("div")).toBe(true)
  expect(svg.has("feGaussianBlur")).toBe(true)
  expect(mathml.has("mprescripts")).toBe(true)
  expect(html.has("svg")).toBe(false)
  expect(html.has("math")).toBe(false)
})

test("namespaceForTag", () => {
  for (const name of ["div", "my-element", ""])
    expect(namespaceForTag(name)).toBe(HTMLNamespace)

  for (const name of ["svg", "path", "foreignObject", "image", "set"])
    expect(namespaceForTag(name)).toBe(SVGNamespace)

  for (const name of ["math", "mfrac", "annotation-xml"])
    expect(namespaceForTag(name)).toBe(MathMLNamespace)

  for (const name of ["a", "script", "style", "title"])
    expect(namespaceForTag(name)).toBe(HTMLNamespace)
})

test.prop([fc.oneof(fc.constantFrom(...HTMLTagNames, ...SVGTagNames, ...MathMLTagNames), fc.string())])(
  "a name is HTML's if HTML has it or no other language does, then SVG's, then MathML's",
  name => {
    expect(namespaceForTag(name)).toBe(
      html.has(name) || !(svg.has(name) || mathml.has(name)) ? HTMLNamespace :
      svg.has(name)                                          ? SVGNamespace  :
                                                               MathMLNamespace
    )
  }
)
