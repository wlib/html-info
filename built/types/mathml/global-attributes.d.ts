export interface StandardMathMLGlobalAttributes {
  /**
   * Automatically focus the element when the page is loaded
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-autofocus
   */
  "autofocus"?: boolean | "" | "autofocus",
  /**
   * Classes to which the element belongs
   *
   * **Type**: [Set of space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#set-of-space-separated-tokens)
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-class
   */
  "class"?: string,
  /**
   * **Type**: The dir attribute, if present, must be an ASCII case-insensitive match to ltr or rtl.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-dir
   */
  "dir"?: "ltr" | "rtl" | (string & {}),
  /**
   * **Type**: The displaystyle attribute, if present, must have a value that is a boolean.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-displaystyle
   */
  "displaystyle"?: "true" | "false" | (string & {}),
  /**
   * The element's [ID](https://dom.spec.whatwg.org/#concept-id)
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-id
   */
  "id"?: string,
  /**
   * **Type**: The mathcolor and mathbackground attributes, if present, must have a value that is a `<color>`.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mathbackground
   */
  "mathbackground"?: string,
  /**
   * **Type**: The mathcolor and mathbackground attributes, if present, must have a value that is a `<color>`.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mathcolor
   */
  "mathcolor"?: string,
  /**
   * **Type**: The mathsize attribute, if present, must have a value that is a valid `<length-percentage>`.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mathsize
   */
  "mathsize"?: string,
  /**
   * Cryptographic nonce used in Content Security Policy checks [[CSP]](https://html.spec.whatwg.org/multipage/references.html#refsCSP)
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-nonce
   */
  "nonce"?: string,
  /**
   * **Type**: The scriptlevel attribute, if present, must have value +`<U>`, -`<U>` or `<U>` where `<U>` is an unsigned-integer.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-scriptlevel
   */
  "scriptlevel"?: number | `${number}`,
  /**
   * Presentational and formatting instructions
   *
   * **Type**: CSS declarations
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-style
   */
  "style"?: string,
  /**
   * Whether the element is [focusable](https://html.spec.whatwg.org/multipage/interaction.html#focusable) and [sequentially focusable](https://html.spec.whatwg.org/multipage/interaction.html#sequentially-focusable), and the relative order of the element for the purposes of [sequential focus navigation](https://html.spec.whatwg.org/multipage/interaction.html#sequential-focus-navigation)
   *
   * **Type**: [Valid integer](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-integer)
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-tabindex
   */
  "tabindex"?: number | `${number}`,
  /**
   * **Type**: The attributes intent and arg are reserved as valid attributes.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-intent
   */
  "intent"?: string,
  /**
   * **Type**: The attributes intent and arg are reserved as valid attributes.
   *
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-arg
   */
  "arg"?: string
}
