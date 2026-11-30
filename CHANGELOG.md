# Changelog

## 0.1.0

### Breaking changes

- Extending works by merging into empty interfaces, whose attributes are added to the spec's, replacing any of the same name. So `HTMLTagToAttributes`, `SVGTagToAttributes`, `MathMLTagToAttributes`, `GlobalAttributes`, `HTMLGlobalAttributes`, `SVGGlobalAttributes`, `MathMLGlobalAttributes`, `GlobalAriaAttributes`, `InputTypeToAttributes` and the `*TagToEventMap`s only have what's merged into them. The spec's are `StandardHTMLTagToAttributes`, `StandardHTMLGlobalAttributes`, `StandardAriaAttributes` and so on, and `ElementToAttributes` / `ElementToEventMap` combine them. See `test/extending.ts`
- Every attribute is optional
- `ElementToAttributes<"input">` is `InputAttributes`, a union discriminated by `type`, where the attributes that don't apply to a type are `never`
- HTML attribute values are typed from their grammars, instead of `string` or `number | string`:
  - Keywords suggest themselves and stay open, as HTML matches them ASCII case-insensitively, unless some differ only by case (`<ol type>`)
  - Numbers are ``number | `${number}` ``, so strings like `"1px"` and `string`s are errors
  - Boolean attributes are `boolean | "" | name`, so `"false"` and `string`s are errors
- ARIA values are typed from their value types and values, e.g. `aria-hidden` is `"false" | "true" | "undefined"`. `role` suggests DPUB-ARIA's and Graphics-ARIA's roles too, and stays open for fallback roles (`"switch checkbox"`)
- `HTMLTag`, `SVGTag` and `MathMLTag` include the tags given attributes by merging, not only those in TypeScript's `*ElementTagNameMap`
- SVG's `lang` is typed as HTML's, as are the other attributes SVG and MathML share with HTML
- Event handler content attributes are removed (e.g. `<body onafterprint>`), which `ElementToEventMap` covers
- An ES module with a runtime, and an `exports` map: only the JSON data can be deep imported, at exact paths under `html-info/built/data/`
- `.d.ts` files instead of `.ts`, so consumers don't typecheck them
- TypeScript 7 or later, as an optional peer dependency

### Added

- SVG attributes, scraped from the SVG 2 element, attribute and presentation attribute indices (including SVG Animations, CSS Masking and Filter Effects). Values come from each attribute's value syntax, and presentation attributes' from webref's CSS data: SVG's own keywords are closed, presentation attributes' open as CSS's are case-insensitive, and the rest are `number | string`. Presentation attributes for "any element … except …" are global
- MathML Core attributes, typed from its prose
- `InputAttributes`, `InputType` and `InputTypeToAttributes`, typing `<input>` attributes by `type`. The data's `<input>` attributes have the `"inputTypes"` they apply to, if not all
- `namespaceForTag()`, `NamespaceForTag`, the namespace constants, and `HTMLTagNames` / `SVGTagNames` / `MathMLTagNames`
- `StandardHTMLTag`, `StandardSVGTag`, `StandardMathMLTag`, `AriaRole` and `FormAssociatedCustomElementAttributes`
- SVG Animations' `beginEvent`, `endEvent` and `repeatEvent` in `ElementToEventMap`
- `@deprecated` for deprecated ARIA attributes and SVG's `xlink:*` and `xml:*` attributes, also marked (like deprecated roles) in the JSON data
- In the JSON data, every attribute's `type`, `"keywords"`, `"open": true` if other values are valid too, `"boolean": true` for boolean attributes, and `"deprecated": true`

### Fixed

- Abstract ARIA roles leaking into `role` (e.g. `"command (abstract role)"`)
- Spec links the attributes index has wrong, like `slot`'s, now fixed upstream
- An element's attribute in several rows of the attributes index (`<link title>`) keeps every description, and one in none (`<form rel>`) takes the others' grammar
- `<time datetime>` accepting numbers

### Tooling

- CI, and publishing with provenance from `v*` tags
