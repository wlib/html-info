// How to extend html-info's types, by merging into its interfaces.
// An interface's entries are added to the spec's attributes, replacing any of the same name,
// and the `Standard*` types are the spec's, to build on (inside `declare module "html-info"`, without importing them)

import type {
  ElementToAttributes,
  ElementToEventMap,
  ElementType,
  InputAttributes,

  HTMLTag,
  SVGTag,
  SVGNamespace,
  MathMLNamespace
} from "html-info"
import type { Assert, Equal } from "./assert.js"

class HTMLMyCardElement extends HTMLElement {}

declare global {
  // A custom element's class, as for `document.createElement()`
  interface HTMLElementTagNameMap {
    "my-card": HTMLMyCardElement
  }

  // A newer SVG element, which TypeScript's DOM types don't have yet
  interface SVGElementTagNameMap {
    discard: SVGElement
  }
}

declare module "html-info" {
  interface HTMLTagToAttributes {
    // A custom element
    "my-card": { side?: "front" | "back" },
    // One that's a form control, without its own class
    "my-rating": FormAssociatedCustomElementAttributes & { max?: number },
    // An attribute added to a standard tag
    a: { "x-track"?: string },
    // An attribute widened, here to percentages
    img: { width?: StandardHTMLTagToAttributes["img"]["width"] | `${number}%` },
    // `<input>`'s, for every type
    input: { "x-mask"?: string }
  }

  // `<input>`'s, for one type
  interface InputTypeToAttributes {
    file: { webkitdirectory?: boolean | "" }
  }

  interface HTMLTagToEventMap {
    "my-card": { flip: CustomEvent<{ side: "front" | "back" }> }
  }

  interface SVGTagToAttributes {
    svg: { "xmlns:xlink"?: string },
    discard: { begin?: string, href?: string }
  }

  interface MathMLTagToAttributes {
    // From MathML Full, beyond MathML Core
    mtable: { columnalign?: string }
  }

  // Every element's, in every namespace
  interface GlobalAttributes {
    "x-test-id"?: string
  }

  // Every HTML element's
  interface HTMLGlobalAttributes {
    "hx-get"?: string
  }

  // ARIA's, here a newer attribute, a keyword set widened (with ARIA 1.0's "rude"), and a role suggested
  interface GlobalAriaAttributes {
    "aria-actions"?: string,
    "aria-live"?: StandardAriaAttributes["aria-live"] | "rude",
    role?: StandardAriaAttributes["role"] | "suggestion-list"
  }
}

export const card: ElementToAttributes<"my-card"> = { side: "back", id: "card", "aria-label": "Card" }
export const rating: ElementToAttributes<"my-rating"> = { name: "stars", disabled: true, max: 5 }
export const link: ElementToAttributes<"a"> = { href: "/", "x-track": "nav", "hx-get": "/nav" }
export const image: ElementToAttributes<"img"> = { src: "/a.png", width: "50%" }
export const files: InputAttributes = { type: "file", webkitdirectory: true, "x-mask": "*" }
export const icon: ElementToAttributes<"svg", SVGNamespace> = { viewBox: "0 0 1 1", "xmlns:xlink": "http://www.w3.org/1999/xlink", "x-test-id": "icon" }
export const end: ElementToAttributes<"discard", SVGNamespace> = { begin: "2s", fill: "none" }
export const table: ElementToAttributes<"mtable", MathMLNamespace> = { columnalign: "left", "x-test-id": "table" }
export const menu: ElementToAttributes<"div"> = { role: "suggestion-list", "aria-actions": "menu", "aria-live": "rude" }

export type Tests = [
  // A custom element is a tag, with its class if `HTMLElementTagNameMap` has one
  Assert<"my-card" | "my-rating" extends HTMLTag ? true : false>,
  Assert<Equal<ElementType<"my-card">, HTMLMyCardElement>>,
  Assert<Equal<ElementType<"my-rating">, HTMLElement>>,
  Assert<"discard" extends SVGTag ? true : false>,
  // Its events are added to its element's
  Assert<Equal<ElementToEventMap<"my-card">["flip"], CustomEvent<{ side: "front" | "back" }>>>,
  Assert<Equal<ElementToEventMap<"my-card">["click"], HTMLElementEventMap["click"]>>
]

export const failures = [
  // @ts-expect-error the attributes keep their types
  { side: "top" } satisfies ElementToAttributes<"my-card">,
  // @ts-expect-error a tag's attributes are only its own
  { "x-track": "nav" } satisfies ElementToAttributes<"div">,
  // @ts-expect-error HTML's global attributes aren't SVG's
  { "hx-get": "/" } satisfies ElementToAttributes<"path", SVGNamespace>,
  // @ts-expect-error a type's `<input>` attributes are only its own
  { type: "text", webkitdirectory: true } satisfies InputAttributes
]

declare module "html-info" {
  interface HTMLTagToAttributes {
    // @ts-expect-error merging the same attribute again needs the same type
    a: { "x-track"?: number }
  }
}
