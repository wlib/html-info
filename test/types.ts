import { namespaceForTag } from "html-info"
import type {
  ElementType,
  ElementToAttributes,
  ElementToEventMap,
  NamespaceForTag,

  StandardHTMLTagToAttributes,
  AriaRole,
  InputType,
  InputAttributes,

  HTMLTag,
  SVGTag,
  MathMLTag,

  HTMLNamespace,
  SVGNamespace,
  MathMLNamespace
} from "html-info"
import type { Assert, Equal } from "./assert.js"

// Elements, events, and namespaces

export type ElementTests = [
  Assert<Equal<ElementType<"div">, HTMLDivElement>>,
  Assert<Equal<ElementType<"unknown-element">, HTMLElement>>,
  Assert<Equal<ElementType<"path", SVGNamespace>, SVGPathElement>>,
  Assert<Equal<ElementType<"a", SVGNamespace>, SVGAElement>>,
  Assert<Equal<ElementType<"mfrac", MathMLNamespace>, MathMLElement>>,
  Assert<Equal<ElementType<"a", MathMLNamespace>, MathMLElement>>,

  Assert<"div" extends HTMLTag ? true : false>,
  Assert<"feGaussianBlur" extends SVGTag ? true : false>,
  Assert<"mprescripts" extends MathMLTag ? true : false>,

  Assert<Equal<ElementToEventMap<"video">, HTMLVideoElementEventMap>>,
  Assert<Equal<ElementToEventMap<"body">, HTMLBodyElementEventMap>>,
  Assert<Equal<ElementToEventMap<"svg", SVGNamespace>, SVGSVGElementEventMap>>,
  Assert<Equal<ElementToEventMap<"path", SVGNamespace>, SVGElementEventMap>>,
  Assert<Equal<ElementToEventMap<"animate", SVGNamespace>["endEvent"], Event>>,
  Assert<Equal<ElementToEventMap<"mfrac", MathMLNamespace>, MathMLElementEventMap>>,

  Assert<Equal<NamespaceForTag<"div">, HTMLNamespace>>,
  Assert<Equal<NamespaceForTag<"a" | "script" | "style" | "title">, HTMLNamespace>>,
  Assert<Equal<NamespaceForTag<"my-element">, HTMLNamespace>>,
  Assert<Equal<NamespaceForTag<"svg" | "path" | "image" | "set">, SVGNamespace>>,
  Assert<Equal<NamespaceForTag<"math" | "mfrac">, MathMLNamespace>>,
  Assert<Equal<NamespaceForTag<"div" | "path">, HTMLNamespace | SVGNamespace>>,
  Assert<Equal<NamespaceForTag<string>, HTMLNamespace | SVGNamespace | MathMLNamespace>>,
  Assert<Equal<ReturnType<typeof namespaceForTag<"path">>, SVGNamespace>>
]

// Attributes

export type AttributeTests = [
  Assert<Equal<ElementToAttributes<"input">, InputAttributes>>,
  Assert<"href" extends keyof ElementToAttributes<"a", SVGNamespace> ? true : false>,
  Assert<"href" extends keyof ElementToAttributes<"a", MathMLNamespace> ? true : false>,
  Assert<"stroke" extends keyof ElementToAttributes<"a"> ? false : true>
]

export const html: Array<ElementToAttributes<"div">> = [
  { id: "a", hidden: "until-found", tabindex: 0, headingreset: true, "data-anything": "", "aria-hidden": "true", role: "switch" },
  // @ts-expect-error attributes are strings
  { id: 1 },
  // @ts-expect-error `href` is not an attribute of `<div>`
  { href: "#" },
  // @ts-expect-error event handlers belong to the event map
  { onclick: "" }
]

export const svg: Array<ElementToAttributes<"path", SVGNamespace>> = [
  { d: "M 0 0 L 1 1", fill: "currentColor", "stroke-width": 2, transform: "rotate(45)", pathLength: 1 },
  { class: "icon", style: "color: red", tabindex: -1, lang: "en", "aria-label": "Icon", "data-id": "1" },
  // @ts-expect-error `class` is a string
  { class: 1 },
  // @ts-expect-error `cx` is not an attribute of `<path>`
  { cx: 0 }
]

export const mathml: Array<ElementToAttributes<"mfrac", MathMLNamespace>> = [
  { linethickness: "0", displaystyle: "true", scriptlevel: 1, mathcolor: "red", intent: "fraction", dir: "rtl" },
  { class: "fraction", nonce: "abc", "aria-label": "One half", "data-id": "1" },
  // @ts-expect-error `stretchy` is not an attribute of `<mfrac>`
  { stretchy: "true" }
]

export const cell: ElementToAttributes<"mtd", MathMLNamespace> = { columnspan: 2, rowspan: "3" }
export const link: ElementToAttributes<"a", MathMLNamespace> = { href: "https://example.com" }

// Values

type Div    = ElementToAttributes<"div">
type Input  = StandardHTMLTagToAttributes["input"]
type Path   = ElementToAttributes<"path", SVGNamespace>
type Mstyle = ElementToAttributes<"mstyle", MathMLNamespace>

export type ValueTests = [
  // HTML matches keywords ASCII case-insensitively, so they stay open, except a set that differs by case
  Assert<Equal<Div["dir"], "ltr" | "rtl" | "auto" | (string & {}) | undefined>>,
  Assert<Equal<Div["popover"], "auto" | "manual" | "hint" | "" | (string & {}) | undefined>>,
  Assert<Equal<ElementToAttributes<"ol">["type"], "1" | "a" | "A" | "i" | "I" | undefined>>,
  Assert<Equal<Div["tabindex"], number | `${number}` | undefined>>,
  Assert<Equal<Div["headingoffset"], 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | undefined>>,
  Assert<Equal<Div["title"], string | undefined>>,
  Assert<Equal<Div["role"], AriaRole | (string & {}) | undefined>>,
  Assert<Equal<Div["aria-hidden"], "false" | "true" | "undefined" | undefined>>,
  Assert<Equal<Input["checked"], boolean | "" | "checked" | undefined>>,
  Assert<Equal<Input["step"], number | `${number}` | "any" | undefined>>,
  Assert<Equal<Input["type"], InputType | undefined>>,
  // Varies by `type`, e.g. a date
  Assert<Equal<Input["max"], string | undefined>>,
  Assert<Equal<ElementToAttributes<"meter">["max"], number | `${number}` | undefined>>,
  Assert<Equal<ElementToAttributes<"meta">["charset"], "utf-8" | (string & {}) | undefined>>,
  // SVG's own keywords are case-sensitive, and presentation attributes' are CSS's, which aren't
  Assert<Equal<ElementToAttributes<"linearGradient", SVGNamespace>["gradientUnits"], "userSpaceOnUse" | "objectBoundingBox" | undefined>>,
  Assert<Equal<Path["fill-rule"], "nonzero" | "evenodd" | (string & {}) | undefined>>,
  Assert<Equal<Path["lang"], string | undefined>>,
  // MathML keywords are ASCII case-insensitive
  Assert<Equal<Mstyle["displaystyle"], "true" | "false" | (string & {}) | undefined>>,
  Assert<Equal<Mstyle["dir"], "ltr" | "rtl" | (string & {}) | undefined>>,
  // Consumers can find boolean attributes, e.g. to only allow `true` and `false` for them
  Assert<Equal<{ [Attribute in keyof Input]-?: true extends Input[Attribute] ? Attribute : never }[keyof Input], "alpha" | "checked" | "disabled" | "formnovalidate" | "multiple" | "readonly" | "required" | "switch">>
]

declare const someString: string

export const values: Array<Div | ElementToAttributes<"meta"> | ElementToAttributes<"textarea">> = [
  { dir: "rtl", hidden: "until-found", autocapitalize: "words", enterkeyhint: "SEND" },
  { charset: "UTF-8" },
  { disabled: true, required: false, readonly: "readonly", maxlength: 10, minlength: "1", tabindex: -1 },
  { role: "doc-chapter" },
  { role: "switch checkbox", "aria-live": "polite", "aria-relevant": "additions text" },
  // @ts-expect-error `aria-hidden` is "true", "false" or "undefined"
  { "aria-hidden": "yes" },
  // @ts-expect-error a boolean attribute's value is empty or its name
  { disabled: "false" },
  // @ts-expect-error not a number
  { maxlength: "10px" },
  // @ts-expect-error not a number
  { tabindex: someString }
]

export const svgValues: Array<Path | ElementToAttributes<"linearGradient", SVGNamespace>> = [
  { "fill-rule": "evenodd", "stroke-linecap": "round", gradientUnits: "userSpaceOnUse" },
  // @ts-expect-error not a keyword
  { gradientUnits: "userspaceonuse" },
  // @ts-expect-error `lang` is a language tag
  { lang: 1 }
]

export const mathmlValues: Array<Mstyle> = [
  { displaystyle: "false", dir: "ltr" },
  // @ts-expect-error `displaystyle` is "true" or "false"
  { displaystyle: 3 },
  // @ts-expect-error `dir` is "ltr" or "rtl"
  { dir: 1 }
]

// `<input type>`

type InputTypeAttributes<Type extends InputType> = keyof Extract<InputAttributes, { type: Type }>
type Checkbox = Extract<InputAttributes, { type: "checkbox" }>

export type InputTypeTests = [
  Assert<Equal<InputType, "hidden" | "text" | "search" | "tel" | "url" | "email" | "password" | "date" | "month" | "week" | "time" | "datetime-local" | "number" | "range" | "color" | "checkbox" | "radio" | "file" | "submit" | "image" | "reset" | "button">>,
  Assert<Equal<Checkbox["type"], "checkbox">>,
  Assert<Equal<Checkbox["checked"], boolean | "" | "checked" | undefined>>,
  // Attributes that don't apply are `never`, so every type has every attribute
  Assert<Equal<Checkbox["maxlength"], undefined>>,
  Assert<"checked" | "maxlength" | "accept" | "name" extends keyof InputAttributes ? true : false>,
  Assert<"src" | "alt" | "formaction" extends InputTypeAttributes<"image"> ? true : false>,
  // Attributes missing from the spec's table apply to every type
  Assert<"name" | "value" | "disabled" | "form" extends InputTypeAttributes<"hidden"> ? true : false>
]

declare const inputType: InputType
declare const textOrEmail: "text" | "email"

export const input: Array<InputAttributes> = [
  { type: "checkbox", checked: true, switch: true, name: "agree", id: "agree", "aria-label": "Agree", "data-id": "1" },
  { type: "email", multiple: true, maxlength: 254, placeholder: "you@example.com" },
  { type: "number", min: "0", max: "10", step: "any" },
  { type: textOrEmail, maxlength: 10 },
  { type: inputType, name: "any" },
  // Without a `type`, every attribute is allowed
  { checked: true, maxlength: 10 },
  // @ts-expect-error `maxlength` doesn't apply to checkboxes
  { type: "checkbox", maxlength: 10 },
  // @ts-expect-error `checked` doesn't apply to text
  { type: "text", checked: true },
  // @ts-expect-error `maxlength` doesn't apply to every type
  { type: inputType, maxlength: 10 },
  // @ts-expect-error `href` is not an attribute of `<input>`
  { type: "text", href: "#" },
  // @ts-expect-error not a keyword
  { type: "checkbx" },
  // @ts-expect-error a string must be narrowed to `InputType`
  { type: someString }
]

// A JSX library's props, which needs `type` to stay a literal to discriminate.
// A reactive `type` can't be narrowed, so it allows every attribute
declare class Reactive<T> { value: T }
type JSXAttributes<Attributes> = Attributes extends unknown
  ? {
    [Attribute in keyof Attributes]?:
      Attribute extends "type"
        ? [Attributes[Attribute]] extends [undefined] ? Reactive<string> : Attributes[Attribute]
        : Attributes[Attribute] | Reactive<Attributes[Attribute]> | null
  }
  : never
type JSXInputProps = { children?: unknown, onclick?: () => void } & JSXAttributes<InputAttributes>

export const jsx: Array<JSXInputProps> = [
  { type: "checkbox", checked: new Reactive<boolean>(), onclick() {} },
  { type: new Reactive<string>(), checked: true, maxlength: 10 },
  // @ts-expect-error `maxlength` doesn't apply to checkboxes
  { type: "checkbox", maxlength: 10 }
]

// Mapping over `keyof` without distributing keeps every attribute, without discriminating by `type`
type Loose = { [Attribute in keyof InputAttributes]?: InputAttributes[Attribute] | null }
export const loose: Loose = { type: "checkbox", maxlength: 10, readonly: true }
