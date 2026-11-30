# html-info

Reasonably-complete JSON data and TypeScript definitions for HTML, SVG, MathML and ARIA attributes, continuously scraped directly from the specs.

## Sources

- [HTML Living Standard](https://html.spec.whatwg.org/multipage/)
- [SVG 2 Specification](https://svgwg.org/svg2-draft/) (its element and attribute indices also cover SVG Animations, CSS Masking and Filter Effects), with presentation attributes' values from [webref's CSS data](https://github.com/w3c/webref/tree/main/packages/css)
- [MathML Core Specification](https://w3c.github.io/mathml-core/)
- [WAI-ARIA Specification](https://w3c.github.io/aria/), with the roles of [DPUB-ARIA](https://w3c.github.io/dpub-aria/) and [Graphics-ARIA](https://w3c.github.io/graphics-aria/)

## Usage

TypeScript 7 or later.

```ts
import type {
  ElementType,
  ElementToAttributes,
  ElementToEventMap,
  SVGNamespace,
  StandardHTMLTagToAttributes
} from 'html-info'

type HTMLButtonElement_ = ElementType<'button'> // HTMLButtonElement

type DivAttributes = ElementToAttributes<'div'> // the global attributes and div's own

type PathAttributes = ElementToAttributes<'path', SVGNamespace> // SVG's global attributes and path's own

type InputSpecificAttributes = StandardHTMLTagToAttributes['input'] // input's own attributes in the spec

type VideoEvents = ElementToEventMap<'video'> // HTMLVideoElementEventMap

type SVGEvents = ElementToEventMap<'svg', SVGNamespace> // SVGSVGElementEventMap
```

Every attribute is optional.

### Attribute values

HTML attribute values are typed from the value grammars in the spec's [attributes index](https://html.spec.whatwg.org/multipage/indices.html#attributes-3), and the rest stay `string` (URLs, tokens, dates, CSS, …) with the grammar in their docs.

| Grammar | Example | Type |
| --- | --- | --- |
| Keywords | `dir` | `"ltr" \| "rtl" \| "auto" \| (string & {})` |
| Keywords and the empty string | `popover` | `"auto" \| "manual" \| "hint" \| "" \| (string & {})` |
| Keywords differing by case | `<ol type>` | `"1" \| "a" \| "A" \| "i" \| "I"` |
| Numbers | `tabindex` | ``number \| `${number}` `` |
| A range | `headingoffset` | ``0 \| 1 \| … \| 8 \| "0" \| "1" \| … \| "8"`` |
| Numbers and keywords | `<input step>` | ``number \| `${number}` \| "any"`` |
| Boolean attribute | `<input checked>` | `boolean \| "" \| "checked"` |

Keywords stay open (`(string & {})`) wherever the spec matches them ASCII case-insensitively, as HTML does (`method="POST"`), or allows other values (like `<script type>`'s MIME types), so they autocomplete without rejecting anything. A set with keywords differing only by case is case-sensitive, so it's closed.
A boolean attribute's `true` and `false` mean present and absent, like `Element.toggleAttribute()`, so they can be found with `true extends Attributes[Name]`.
Only the spec's boolean attributes accept `true` and `false`: e.g. `false` would remove `spellcheck` rather than set it to `"false"`.

ARIA values are typed from each attribute's value type and values, e.g. `aria-hidden` is `"false" | "true" | "undefined"`, and `role` suggests every role, which can be followed by fallback roles (`"switch checkbox"`).
SVG values come from each attribute's or presentation attribute's value syntax: SVG's own keywords are closed (`gradientUnits` is `"userSpaceOnUse" | "objectBoundingBox"`), presentation attributes' are open as CSS's are case-insensitive, and the rest are `number | string`, suggesting any keywords.
MathML values come from MathML Core's prose, with keywords open as it matches them ASCII case-insensitively.
Attributes SVG and MathML share with HTML (like `class` and `lang`) are typed as HTML's.

The JSON data, under `html-info/built/data/` (e.g. `html-info/built/data/svg/index.json`), has each attribute's `type`, its `"keywords"`, `"open": true` if other values are valid too, `"boolean": true` for boolean attributes, and `"deprecated": true`.

### `<input type>`

`ElementToAttributes<'input'>` (also named `InputAttributes`) is a union discriminated by `type`, where the [attributes that don't apply](https://html.spec.whatwg.org/multipage/input.html#concept-input-apply) to a type are `never`:

```ts
import type { InputAttributes } from 'html-info'

const checkbox: InputAttributes = { type: 'checkbox', checked: true }
// @ts-expect-error `maxlength` doesn't apply to checkboxes
const invalid: InputAttributes = { type: 'checkbox', maxlength: 10 }
// Without a `type`, every `<input>` attribute is allowed
const any: InputAttributes = { maxlength: 10, checked: true }

type ColorAttributes = Extract<InputAttributes, { type: 'color' }>
```

Every member has every attribute, so `keyof InputAttributes` has them all, and mapping over it keeps them.
Mapping over it distributively (`Attributes extends unknown ? { … } : never`) keeps `type` discriminating, which JSX libraries can do by keeping `type` a literal, as in [`test/types.ts`](./test/types.ts).
A `type` of `string` must be narrowed to `InputType`, as TypeScript can't tell it apart from a keyword.

### Namespaces

`namespaceForTag` finds the namespace of a tag name without context, like a JSX intrinsic element.
Names shared with HTML (`a`, `script`, `style`, `title`) and unknown names (custom elements) are HTML.

```ts
import { namespaceForTag, type NamespaceForTag } from 'html-info'

namespaceForTag('path')  // "http://www.w3.org/2000/svg"
namespaceForTag('mfrac') // "http://www.w3.org/1998/Math/MathML"
namespaceForTag('a')     // "http://www.w3.org/1999/xhtml"

type PathNamespace = NamespaceForTag<'path'> // SVGNamespace
```

`HTMLNamespace`, `SVGNamespace`, `MathMLNamespace`, `HTMLTagNames`, `SVGTagNames` and `MathMLTagNames` are exported too.

## Extending

Merge into html-info's interfaces: their attributes are added to the spec's, replacing any of the same name.

```ts
declare module 'html-info' {
  interface HTMLTagToAttributes {
    'my-card': { side?: 'front' | 'back' }, // a custom element
    a: { 'x-track'?: string }, // an attribute of a standard tag
    img: { width?: StandardHTMLTagToAttributes['img']['width'] | `${number}%` } // an attribute widened
  }
}
```

[`test/extending.ts`](./test/extending.ts) shows each interface: tags and events for HTML, SVG and MathML, `<input>` for every type or one, global attributes, and ARIA attributes and roles.

## Development

`npm run build` scrapes the specs into `built/`, `npm test` tests it (vitest, with fast-check for properties), and `npm run typecheck` runs the type tests. CI tests the committed `built/` on every push and pull request, while a daily workflow opens a pull request with the latest scraped data, after which it runs the tests itself (pull requests opened by workflows don't trigger CI).

A change worth a release gets a changeset (`npx changeset`), and the daily workflow adds one when the data changes. While any are pending on `main`, a "Version Packages" pull request holds the next version and its changelog entry, and merging it publishes to npm with provenance, through [trusted publishing](https://docs.npmjs.com/trusted-publishers), and tags the release. It needs a trusted publisher on npmjs.com, under the package's settings: GitHub Actions, user `wlib`, repository `html-info`, workflow `publish.yml`.

## License Info

html-info's code itself is MIT, but the derived data has been taken from sources with the following notices

HTML spec:
- https://html.spec.whatwg.org/multipage/acknowledgements.html#ipr
> Copyright © WHATWG (Apple, Google, Mozilla, Microsoft). This work is licensed under a Creative Commons Attribution 4.0 International License. To the extent portions of it are incorporated into source code, such portions in the source code are licensed under the BSD 3-Clause License instead.

WAI-ARIA, DPUB-ARIA and Graphics-ARIA specs:
- https://w3c.github.io/aria/
- https://w3c.github.io/dpub-aria/
- https://w3c.github.io/graphics-aria/
- https://www.w3.org/copyright/software-license-2023/
> Copyright © 2013-2024 World Wide Web Consortium. W3C® liability, trademark and permissive document license rules apply.

SVG and MathML Core specs, and CSS specs through webref:
- https://svgwg.org/svg2-draft/
- https://w3c.github.io/mathml-core/
- https://github.com/w3c/webref
- https://www.w3.org/copyright/software-license-2023/
> Copyright © World Wide Web Consortium. W3C® liability, trademark and permissive document license rules apply.
