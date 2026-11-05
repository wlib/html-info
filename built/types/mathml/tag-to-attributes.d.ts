export interface StandardMathMLTagToAttributes {
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-math
   */
  "math": {
    /**
     * **Type**: The display attribute, if present, must be an ASCII case-insensitive match to block or inline.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-display
     */
    "display"?: "block" | "inline" | (string & {}),
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the alttext attribute.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-alttext
     */
    "alttext"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mtext
   */
  "mtext": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mi
   */
  "mi": {
    /**
     * **Type**: The mathvariant attribute, if present, must be an ASCII case-insensitive match of normal.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-mathvariant
     */
    "mathvariant"?: "normal" | (string & {})
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mn
   */
  "mn": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mo
   */
  "mo": {
    /**
     * **Type**: The corresponding form attribute on the mo element, if present, must be an ASCII case-insensitive match to one of these values.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-form
     */
    "form"?: "infix" | "prefix" | "postfix" | (string & {}),
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the fence and separator attributes.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-fence
     */
    "fence"?: string,
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the fence and separator attributes.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-separator
     */
    "separator"?: string,
    /**
     * **Type**: The lspace, rspace, minsize and maxsize attributes on the mo element, if present, must be a `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-lspace-0
     */
    "lspace"?: string,
    /**
     * **Type**: The lspace, rspace, minsize and maxsize attributes on the mo element, if present, must be a `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-rspace-0
     */
    "rspace"?: string,
    /**
     * **Type**: The corresponding stretchy, symmetric, largeop, movablelimits attributes on the mo element, if present, must be a boolean.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-stretchy-0
     */
    "stretchy"?: "true" | "false" | (string & {}),
    /**
     * **Type**: The corresponding stretchy, symmetric, largeop, movablelimits attributes on the mo element, if present, must be a boolean.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-symmetric-0
     */
    "symmetric"?: "true" | "false" | (string & {}),
    /**
     * **Type**: The lspace, rspace, minsize and maxsize attributes on the mo element, if present, must be a `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-maxsize-0
     */
    "maxsize"?: string,
    /**
     * **Type**: The lspace, rspace, minsize and maxsize attributes on the mo element, if present, must be a `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-minsize-0
     */
    "minsize"?: string,
    /**
     * **Type**: The corresponding stretchy, symmetric, largeop, movablelimits attributes on the mo element, if present, must be a boolean.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-largeop-0
     */
    "largeop"?: "true" | "false" | (string & {}),
    /**
     * **Type**: The corresponding stretchy, symmetric, largeop, movablelimits attributes on the mo element, if present, must be a boolean.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-movablelimits-0
     */
    "movablelimits"?: "true" | "false" | (string & {})
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mspace
   */
  "mspace": {
    /**
     * **Type**: The width, height, depth, if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mspace-width
     */
    "width"?: string,
    /**
     * **Type**: The width, height, depth, if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mspace-height
     */
    "height"?: string,
    /**
     * **Type**: The width, height, depth, if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mspace-depth
     */
    "depth"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-ms
   */
  "ms": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mrow
   */
  "mrow": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mfrac
   */
  "mfrac": {
    /**
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-linethickness
     */
    "linethickness"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-msqrt
   */
  "msqrt": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mroot
   */
  "mroot": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mstyle
   */
  "mstyle": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-merror
   */
  "merror": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mpadded
   */
  "mpadded": {
    /**
     * **Type**: The width, height, depth, lspace and voffset if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mpadded-width
     */
    "width"?: string,
    /**
     * **Type**: The width, height, depth, lspace and voffset if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mpadded-height
     */
    "height"?: string,
    /**
     * **Type**: The width, height, depth, lspace and voffset if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mpadded-depth
     */
    "depth"?: string,
    /**
     * **Type**: The width, height, depth, lspace and voffset if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mpadded-lspace
     */
    "lspace"?: string,
    /**
     * **Type**: The width, height, depth, lspace and voffset if present, must have a value that is a valid `<length-percentage>`.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#attribute-mpadded-voffset
     */
    "voffset"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mphantom
   */
  "mphantom": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-msub
   */
  "msub": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-msup
   */
  "msup": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-msubsup
   */
  "msubsup": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-munder
   */
  "munder": {
    /**
     * **Type**: accent, accentunder attributes, if present, must have values that are booleans.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-accent
     */
    "accent"?: "true" | "false" | (string & {}),
    /**
     * **Type**: accent, accentunder attributes, if present, must have values that are booleans.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-accentunder
     */
    "accentunder"?: "true" | "false" | (string & {})
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mover
   */
  "mover": {
    /**
     * **Type**: accent, accentunder attributes, if present, must have values that are booleans.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-accent
     */
    "accent"?: "true" | "false" | (string & {}),
    /**
     * **Type**: accent, accentunder attributes, if present, must have values that are booleans.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-accentunder
     */
    "accentunder"?: "true" | "false" | (string & {})
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-munderover
   */
  "munderover": {
    /**
     * **Type**: accent, accentunder attributes, if present, must have values that are booleans.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-accent
     */
    "accent"?: "true" | "false" | (string & {}),
    /**
     * **Type**: accent, accentunder attributes, if present, must have values that are booleans.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-accentunder
     */
    "accentunder"?: "true" | "false" | (string & {})
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mmultiscripts
   */
  "mmultiscripts": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mprescripts
   */
  "mprescripts": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mtable
   */
  "mtable": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mtr
   */
  "mtr": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-mtd
   */
  "mtd": {
    /**
     * Number of columns that the cell is to span
     *
     * **Type**: [Valid non-negative integer](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-non-negative-integer) greater than zero
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-columnspan
     */
    "columnspan"?: number | `${number}`,
    /**
     * Number of rows that the cell is to span
     *
     * **Type**: [Valid non-negative integer](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-non-negative-integer)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-rowspan
     */
    "rowspan"?: number | `${number}`
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-a
   */
  "a": {
    /**
     * Address of the [hyperlink](https://html.spec.whatwg.org/multipage/links.html#hyperlink)
     *
     * **Type**: [Valid URL potentially surrounded by spaces](https://html.spec.whatwg.org/multipage/urls-and-fetching.html#valid-url-potentially-surrounded-by-spaces)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-href
     */
    "href"?: string,
    /**
     * [Navigable](https://html.spec.whatwg.org/multipage/document-sequences.html#navigable) for [hyperlink](https://html.spec.whatwg.org/multipage/links.html#hyperlink) [navigation](https://html.spec.whatwg.org/multipage/browsing-the-web.html#navigate)
     *
     * **Type**: [Valid navigable target name or keyword](https://html.spec.whatwg.org/multipage/document-sequences.html#valid-navigable-target-name-or-keyword)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-target
     */
    "target"?: string,
    /**
     * Whether to download the resource instead of navigating to it, and its filename if so
     *
     * **Type**: Text
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-download
     */
    "download"?: string,
    /**
     * [URLs](https://url.spec.whatwg.org/#concept-url) to ping
     *
     * **Type**: [Set of space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#set-of-space-separated-tokens) consisting of [valid non-empty URLs](https://html.spec.whatwg.org/multipage/urls-and-fetching.html#valid-non-empty-url)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-ping
     */
    "ping"?: string,
    /**
     * Relationship between the location in the document containing the [hyperlink](https://html.spec.whatwg.org/multipage/links.html#hyperlink) and the destination resource
     *
     * **Type**: [Unordered set of unique space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#unordered-set-of-unique-space-separated-tokens)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-rel
     */
    "rel"?: string,
    /**
     * Language of the linked resource
     *
     * **Type**: Valid BCP 47 language tag
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-hreflang
     */
    "hreflang"?: string,
    /**
     * Hint for the type of the referenced resource
     *
     * **Type**: [Valid MIME type string](https://mimesniff.spec.whatwg.org/#valid-mime-type)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-type
     */
    "type"?: string,
    /**
     * [Referrer policy](https://w3c.github.io/webappsec-referrer-policy/#referrer-policy) for [fetches](https://fetch.spec.whatwg.org/#concept-fetch) initiated by the element
     *
     * **Type**: [Referrer policy](https://w3c.github.io/webappsec-referrer-policy/#referrer-policy)
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-referrerpolicy
     */
    "referrerpolicy"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-maction
   */
  "maction": {
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the actiontype and selection attributes.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-actiontype
     */
    "actiontype"?: string,
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the actiontype and selection attributes.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-selection
     */
    "selection"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-semantics
   */
  "semantics": {},
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-annotation
   */
  "annotation": {
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the encoding attribute.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-encoding
     */
    "encoding"?: string
  },
  /**
   * **Spec**: https://w3c.github.io/mathml-core/#dfn-annotation-xml
   */
  "annotation-xml": {
    /**
     * **Type**: This specification does not define any observable behavior that is specific to the encoding attribute.
     *
     * **Specs**:
     * - https://w3c.github.io/mathml-core/#dfn-encoding
     */
    "encoding"?: string
  }
}
