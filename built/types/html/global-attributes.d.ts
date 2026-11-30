export interface StandardHTMLGlobalAttributes {
  /**
   * Keyboard shortcut to activate or focus element
   *
   * **Type**: [Ordered set of unique space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#ordered-set-of-unique-space-separated-tokens), none of which are [identical to](https://infra.spec.whatwg.org/#string-is) another, each consisting of one code point in length
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#the-accesskey-attribute
   */
  "accesskey"?: string,
  /**
   * Recommended autocapitalization behavior (for supported input methods)
   *
   * **Type**: "[`on`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize-on)"; "[`off`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize-off)"; "[`none`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize-none)"; "[`sentences`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize-sentences)"; "[`words`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize-words)"; "[`characters`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize-characters)"
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-autocapitalize
   */
  "autocapitalize"?: "on" | "off" | "none" | "sentences" | "words" | "characters" | (string & {}),
  /**
   * Recommended autocorrection behavior (for supported input methods)
   *
   * **Type**: "[`on`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocorrect-on)"; "[`off`](https://html.spec.whatwg.org/multipage/interaction.html#attr-autocorrect-off)"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-autocorrect
   */
  "autocorrect"?: "on" | "off" | "" | (string & {}),
  /**
   * Automatically focus the element when the page is loaded
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-fe-autofocus
   */
  "autofocus"?: boolean | "" | "autofocus",
  /**
   * Classes to which the element belongs
   *
   * **Type**: [Set of space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#set-of-space-separated-tokens)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#classes
   */
  "class"?: string,
  /**
   * Whether the element is editable
   *
   * **Type**: "`true`"; "`false`"; "`plaintext-only`"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-contenteditable
   */
  "contenteditable"?: "true" | "false" | "plaintext-only" | "" | (string & {}),
  /**
   * Whether the parser should leave the element's custom element registry null
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/custom-elements.html#the-customelementregistry-attribute
   */
  "customelementregistry"?: boolean | "" | "customelementregistry",
  /**
   * [The text directionality](https://html.spec.whatwg.org/multipage/dom.html#the-directionality) of the element
   *
   * **Type**: "[`ltr`](https://html.spec.whatwg.org/multipage/dom.html#attr-dir-ltr)"; "[`rtl`](https://html.spec.whatwg.org/multipage/dom.html#attr-dir-rtl)"; "[`auto`](https://html.spec.whatwg.org/multipage/dom.html#attr-dir-auto)"
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#attr-dir
   */
  "dir"?: "ltr" | "rtl" | "auto" | (string & {}),
  /**
   * Whether the element is draggable
   *
   * **Type**: "`true`"; "`false`"
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dnd.html#attr-draggable
   */
  "draggable"?: "true" | "false" | (string & {}),
  /**
   * Hint for selecting an enter key action
   *
   * **Type**: "[`enter`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-enter)"; "[`done`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-done)"; "[`go`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-go)"; "[`next`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-next)"; "[`previous`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-previous)"; "[`search`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-search)"; "[`send`](https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint-keyword-send)"
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-enterkeyhint
   */
  "enterkeyhint"?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | (string & {}),
  /**
   * Offsets heading levels for descendants
   *
   * **Type**: [Valid non-negative integer](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-non-negative-integer) between 0 and 8
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/sections.html#attr-headingoffset
   */
  "headingoffset"?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8",
  /**
   * Prevents a heading offset computation from traversing beyond the element with the attribute
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/sections.html#attr-headingreset
   */
  "headingreset"?: boolean | "" | "headingreset",
  /**
   * Whether the element is relevant
   *
   * **Type**: "[`until-found`](https://html.spec.whatwg.org/multipage/interaction.html#attr-hidden-until-found)"; "[`hidden`](https://html.spec.whatwg.org/multipage/interaction.html#attr-hidden)"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-hidden
   */
  "hidden"?: "until-found" | "hidden" | "" | (string & {}),
  /**
   * The element's [ID](https://dom.spec.whatwg.org/#concept-id)
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#the-id-attribute
   */
  "id"?: string,
  /**
   * Whether the element is [inert](https://html.spec.whatwg.org/multipage/interaction.html#inert).
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#the-inert-attribute
   */
  "inert"?: boolean | "" | "inert",
  /**
   * Hint for selecting an input modality
   *
   * **Type**: "[`none`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-none)"; "[`text`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-text)"; "[`tel`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-tel)"; "[`email`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-email)"; "[`url`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-url)"; "[`numeric`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-numeric)"; "[`decimal`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-decimal)"; "[`search`](https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode-keyword-search)"
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode
   */
  "inputmode"?: "none" | "text" | "tel" | "email" | "url" | "numeric" | "decimal" | "search" | (string & {}),
  /**
   * Creates a [customized built-in element](https://html.spec.whatwg.org/multipage/custom-elements.html#customized-built-in-element)
   *
   * **Type**: [Valid custom element name](https://html.spec.whatwg.org/multipage/custom-elements.html#valid-custom-element-name) of a defined [customized built-in element](https://html.spec.whatwg.org/multipage/custom-elements.html#customized-built-in-element)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/custom-elements.html#attr-is
   */
  "is"?: string,
  /**
   * [Global identifier](https://html.spec.whatwg.org/multipage/microdata.html#global-identifier) for a microdata item
   *
   * **Type**: [Valid URL potentially surrounded by spaces](https://html.spec.whatwg.org/multipage/urls-and-fetching.html#valid-url-potentially-surrounded-by-spaces)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/microdata.html#attr-itemid
   */
  "itemid"?: string,
  /**
   * [Property names](https://html.spec.whatwg.org/multipage/microdata.html#property-names) of a microdata item
   *
   * **Type**: [Unordered set of unique space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#unordered-set-of-unique-space-separated-tokens) consisting of [valid absolute URLs](https://url.spec.whatwg.org/#syntax-url-absolute), [defined property names](https://html.spec.whatwg.org/multipage/microdata.html#defined-property-name), or text
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/microdata.html#names:-the-itemprop-attribute
   */
  "itemprop"?: string,
  /**
   * [Referenced](https://html.spec.whatwg.org/multipage/dom.html#referenced) elements
   *
   * **Type**: [Unordered set of unique space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#unordered-set-of-unique-space-separated-tokens) consisting of IDs
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/microdata.html#attr-itemref
   */
  "itemref"?: string,
  /**
   * Introduces a microdata item
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/microdata.html#attr-itemscope
   */
  "itemscope"?: boolean | "" | "itemscope",
  /**
   * [Item types](https://html.spec.whatwg.org/multipage/microdata.html#item-types) of a microdata item
   *
   * **Type**: [Unordered set of unique space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#unordered-set-of-unique-space-separated-tokens) consisting of [valid absolute URLs](https://url.spec.whatwg.org/#syntax-url-absolute)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/microdata.html#attr-itemtype
   */
  "itemtype"?: string,
  /**
   * [Language](https://html.spec.whatwg.org/multipage/dom.html#language) of the element
   *
   * **Type**: Valid BCP 47 language tag or the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#attr-lang
   */
  "lang"?: string,
  /**
   * Cryptographic nonce used in Content Security Policy checks [[CSP]](https://html.spec.whatwg.org/multipage/references.html#refsCSP)
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/urls-and-fetching.html#attr-nonce
   */
  "nonce"?: string,
  /**
   * Makes the element a [popover](https://html.spec.whatwg.org/multipage/popover.html#attr-popover) element
   *
   * **Type**: "[`auto`](https://html.spec.whatwg.org/multipage/popover.html#attr-popover-auto)"; "[`manual`](https://html.spec.whatwg.org/multipage/popover.html#attr-popover-manual)"; "[`hint`](https://html.spec.whatwg.org/multipage/popover.html#attr-popover-hint)"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/popover.html#attr-popover
   */
  "popover"?: "auto" | "manual" | "hint" | "" | (string & {}),
  /**
   * The element's desired slot
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#attr-slot
   */
  "slot"?: string,
  /**
   * Whether the element is to have its spelling and grammar checked
   *
   * **Type**: "[`true`](https://html.spec.whatwg.org/multipage/interaction.html#attr-spellcheck-true)"; "[`false`](https://html.spec.whatwg.org/multipage/interaction.html#attr-spellcheck-false)"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-spellcheck
   */
  "spellcheck"?: "true" | "false" | "" | (string & {}),
  /**
   * Presentational and formatting instructions
   *
   * **Type**: CSS declarations
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#attr-style
   */
  "style"?: string,
  /**
   * Whether the element is [focusable](https://html.spec.whatwg.org/multipage/interaction.html#focusable) and [sequentially focusable](https://html.spec.whatwg.org/multipage/interaction.html#sequentially-focusable), and the relative order of the element for the purposes of [sequential focus navigation](https://html.spec.whatwg.org/multipage/interaction.html#sequential-focus-navigation)
   *
   * **Type**: [Valid integer](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-integer)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-tabindex
   */
  "tabindex"?: number | `${number}`,
  /**
   * Advisory information for the element
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#attr-title
   */
  "title"?: string,
  /**
   * Whether the element is to be translated when the page is localized
   *
   * **Type**: "`yes`"; "`no`"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/dom.html#attr-translate
   */
  "translate"?: "yes" | "no" | "" | (string & {}),
  /**
   * Whether the element can offer writing suggestions or not.
   *
   * **Type**: "[`true`](https://html.spec.whatwg.org/multipage/interaction.html#attr-writingsuggestions-true)"; "[`false`](https://html.spec.whatwg.org/multipage/interaction.html#attr-writingsuggestions-false)"; the empty string
   *
   * **Spec**: https://html.spec.whatwg.org/multipage/interaction.html#attr-writingsuggestions
   */
  "writingsuggestions"?: "true" | "false" | "" | (string & {}),
  /**
   * Used to expose the element outside of the shadow tree to CSS with the `::part()` pseudo-element.
   *
   * **Type**: [Set of space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#set-of-space-separated-tokens)
   *
   * **Spec**: https://drafts.csswg.org/css-shadow-parts/#element-attrdef-html-global-part
   */
  "part"?: string,
  /**
   * If the element is a shadow host, this is used to allow styling of parts from hosts inside the shadow tree by rules outside the shadow tree (as if they were elements in the same tree as the host, named by a part attribute).
   *
   * **Type**: Comma-separated list of part mappings. Each part mapping is one of e.g. `innerIdent: outerIdent`, `ident` (shorthand), or `::fullyStyleablePseudoElement: outerIdent`
   *
   * **Spec**: https://drafts.csswg.org/css-shadow-parts/#element-attrdef-html-global-exportparts
   */
  "exportparts"?: string
}
