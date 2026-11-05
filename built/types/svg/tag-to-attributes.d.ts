export interface StandardSVGTagToAttributes {
  /**
   * **Spec**: https://svgwg.org/svg2-draft/linking.html#AElement
   */
  "a": {
    /**
     * **Type**: `any value (if non-empty, value represents a suggested file name)`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementDownloadAttribute
     */
    "download"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `A BCP 47 language tag string <[HTML]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementHreflangAttribute
     */
    "hreflang"?: number | string,
    /**
     * **Type**: `space-separated valid non-empty URL tokens <[HTML]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementPingAttribute
     */
    "ping"?: number | string,
    /**
     * **Type**: `A referrer policy string <[REFERRERPOLICY]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementReferrerpolicyAttribute
     */
    "referrerpolicy"?: number | string,
    /**
     * **Type**: `space-separated keyword tokens <[HTML]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementRelAttribute
     */
    "rel"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `_self | _parent | _top | _blank | <XML-Name>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementTargetAttribute
     */
    "target"?: number | string,
    /**
     * **Type**: `A MIME type string <[HTML]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#AElementTypeAttribute
     */
    "type"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/specs/animations/#AnimateElement
   */
  "animate": {
    /**
     * **Type**: `none | sum`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AccumulateAttribute
     */
    "accumulate"?: "none" | "sum",
    /**
     * **Type**: `replace | sum`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AdditiveAttribute
     */
    "additive"?: "replace" | "sum",
    /**
     * **Type**: `<Name> <[EBNF]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AttributeNameAttribute
     */
    "attributeName"?: number | string,
    /**
     * **Type**: `<begin-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#BeginAttribute
     */
    "begin"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ByAttribute
     */
    "by"?: number | string,
    /**
     * **Type**: `discrete | linear | paced | spline`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#CalcModeAttribute
     */
    "calcMode"?: "discrete" | "linear" | "paced" | "spline",
    /**
     * **Type**: `<Clock-value> | media | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#DurAttribute
     */
    "dur"?: "media" | "indefinite" | number | (string & {}),
    /**
     * **Type**: `<end-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#EndAttribute
     */
    "end"?: number | string,
    /**
     * **Type**: `freeze | remove`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FillAttribute
     */
    "fill"?: "freeze" | "remove",
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FromAttribute
     */
    "from"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#HrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `<<control-point>> [; <<control-point>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeySplinesAttribute
     */
    "keySplines"?: number | string,
    /**
     * **Type**: `<<number>> [; <<number>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeyTimesAttribute
     */
    "keyTimes"?: number | string,
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MaxAttribute
     */
    "max"?: "media" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MinAttribute
     */
    "min"?: "media" | number | (string & {}),
    /**
     * **Type**: `<<number>> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatCountAttribute
     */
    "repeatCount"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatDurAttribute
     */
    "repeatDur"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `always | whenNotActive | never`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RestartAttribute
     */
    "restart"?: "always" | "whenNotActive" | "never",
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ToAttribute
     */
    "to"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ValuesAttribute
     */
    "values"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/specs/animations/#AnimateMotionElement
   */
  "animateMotion": {
    /**
     * **Type**: `none | sum`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AccumulateAttribute
     */
    "accumulate"?: "none" | "sum",
    /**
     * **Type**: `replace | sum`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AdditiveAttribute
     */
    "additive"?: "replace" | "sum",
    /**
     * **Type**: `<begin-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#BeginAttribute
     */
    "begin"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ByAttribute
     */
    "by"?: number | string,
    /**
     * **Type**: `discrete | linear | paced | spline`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#CalcModeAttribute
     */
    "calcMode"?: "discrete" | "linear" | "paced" | "spline",
    /**
     * **Type**: `<Clock-value> | media | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#DurAttribute
     */
    "dur"?: "media" | "indefinite" | number | (string & {}),
    /**
     * **Type**: `<end-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#EndAttribute
     */
    "end"?: number | string,
    /**
     * **Type**: `freeze | remove`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FillAttribute
     */
    "fill"?: "freeze" | "remove",
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FromAttribute
     */
    "from"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#HrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `<<number>> [; <<number>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeyPointsAttribute
     */
    "keyPoints"?: number | string,
    /**
     * **Type**: `<<control-point>> [; <<control-point>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeySplinesAttribute
     */
    "keySplines"?: number | string,
    /**
     * **Type**: `<<number>> [; <<number>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeyTimesAttribute
     */
    "keyTimes"?: number | string,
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MaxAttribute
     */
    "max"?: "media" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MinAttribute
     */
    "min"?: "media" | number | (string & {}),
    /**
     * **Type**: `default`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#OriginAttribute
     */
    "origin"?: "default",
    /**
     * **Type**: `<svg-path> <[EBNF]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AnimateMotionElementPathAttribute
     */
    "path"?: number | string,
    /**
     * **Type**: `<<number>> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatCountAttribute
     */
    "repeatCount"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatDurAttribute
     */
    "repeatDur"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `always | whenNotActive | never`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RestartAttribute
     */
    "restart"?: "always" | "whenNotActive" | "never",
    /**
     * **Type**: `<<number>> | auto | auto-reverse`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RotateAttribute
     */
    "rotate"?: "auto" | "auto-reverse" | number | (string & {}),
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ToAttribute
     */
    "to"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ValuesAttribute
     */
    "values"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/specs/animations/#AnimateTransformElement
   */
  "animateTransform": {
    /**
     * **Type**: `none | sum`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AccumulateAttribute
     */
    "accumulate"?: "none" | "sum",
    /**
     * **Type**: `replace | sum`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AdditiveAttribute
     */
    "additive"?: "replace" | "sum",
    /**
     * **Type**: `<Name> <[EBNF]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AttributeNameAttribute
     */
    "attributeName"?: number | string,
    /**
     * **Type**: `<begin-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#BeginAttribute
     */
    "begin"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ByAttribute
     */
    "by"?: number | string,
    /**
     * **Type**: `discrete | linear | paced | spline`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#CalcModeAttribute
     */
    "calcMode"?: "discrete" | "linear" | "paced" | "spline",
    /**
     * **Type**: `<Clock-value> | media | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#DurAttribute
     */
    "dur"?: "media" | "indefinite" | number | (string & {}),
    /**
     * **Type**: `<end-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#EndAttribute
     */
    "end"?: number | string,
    /**
     * **Type**: `freeze | remove`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FillAttribute
     */
    "fill"?: "freeze" | "remove",
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FromAttribute
     */
    "from"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#HrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `<<control-point>> [; <<control-point>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeySplinesAttribute
     */
    "keySplines"?: number | string,
    /**
     * **Type**: `<<number>> [; <<number>>]* ;?`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#KeyTimesAttribute
     */
    "keyTimes"?: number | string,
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MaxAttribute
     */
    "max"?: "media" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MinAttribute
     */
    "min"?: "media" | number | (string & {}),
    /**
     * **Type**: `<<number>> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatCountAttribute
     */
    "repeatCount"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatDurAttribute
     */
    "repeatDur"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `always | whenNotActive | never`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RestartAttribute
     */
    "restart"?: "always" | "whenNotActive" | "never",
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ToAttribute
     */
    "to"?: number | string,
    /**
     * **Type**: `translate | scale | rotate | skewX | skewY`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AnimateTransformElementTypeAttribute
     */
    "type"?: "translate" | "scale" | "rotate" | "skewX" | "skewY",
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#ValuesAttribute
     */
    "values"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/shapes.html#CircleElement
   */
  "circle": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#CxProperty
     */
    "cx"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#CyProperty
     */
    "cy"?: number | string,
    /**
     * **Type**: `<length-percentage [0,∞]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#RProperty
     */
    "r"?: number | string,
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/css-masking-1/#ClipPathElement
   */
  "clipPath": {
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-clippath-clippathunits
     */
    "clipPathUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#DefsElement
   */
  "defs": {},
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#DescElement
   */
  "desc": {},
  /**
   * **Spec**: https://svgwg.org/svg2-draft/shapes.html#EllipseElement
   */
  "ellipse": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#CxProperty
     */
    "cx"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#CyProperty
     */
    "cy"?: number | string,
    /**
     * **Type**: `<length-percentage [0,∞]> | auto`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#RxProperty
     */
    "rx"?: "auto" | number | (string & {}),
    /**
     * **Type**: `<length-percentage [0,∞]> | auto`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#RyProperty
     */
    "ry"?: "auto" | number | (string & {}),
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feBlendElement
   */
  "feBlend": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `(see in attribute)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feblend-in2
     */
    "in2"?: number | string,
    /**
     * **Type**: `<blend-mode>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feblend-mode
     */
    "mode"?: "normal" | "darken" | "multiply" | "color-burn" | "lighten" | "screen" | "color-dodge" | "overlay" | "soft-light" | "hard-light" | "difference" | "exclusion" | "hue" | "saturation" | "color" | "luminosity",
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feColorMatrixElement
   */
  "feColorMatrix": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `matrix | saturate | hueRotate | luminanceToAlpha`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecolormatrix-type
     */
    "type"?: "matrix" | "saturate" | "hueRotate" | "luminanceToAlpha",
    /**
     * **Type**: `list of <number>s`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecolormatrix-values
     */
    "values"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feComponentTransferElement
   */
  "feComponentTransfer": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feCompositeElement
   */
  "feComposite": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `(see in attribute)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomposite-in2
     */
    "in2"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomposite-k1
     */
    "k1"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomposite-k2
     */
    "k2"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomposite-k3
     */
    "k3"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomposite-k4
     */
    "k4"?: number | string,
    /**
     * **Type**: `over | in | out | atop | xor | lighter | arithmetic`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomposite-operator
     */
    "operator"?: "over" | "in" | "out" | "atop" | "xor" | "lighter" | "arithmetic",
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feConvolveMatrixElement
   */
  "feConvolveMatrix": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-bias
     */
    "bias"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-divisor
     */
    "divisor"?: number | string,
    /**
     * **Type**: `duplicate | wrap | mirror | none`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-edgemode
     */
    "edgeMode"?: "duplicate" | "wrap" | "mirror" | "none",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<list of numbers>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-kernelmatrix
     */
    "kernelMatrix"?: number | string,
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-kernelunitlength
     */
    "kernelUnitLength"?: number | string,
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-order
     */
    "order"?: number | string,
    /**
     * **Type**: `false | true`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-preservealpha
     */
    "preserveAlpha"?: "false" | "true",
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<integer>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-targetx
     */
    "targetX"?: number | string,
    /**
     * **Type**: `<integer>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feconvolvematrix-targety
     */
    "targetY"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feDiffuseLightingElement
   */
  "feDiffuseLighting": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fediffuselighting-diffuseconstant
     */
    "diffuseConstant"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fediffuselighting-kernelunitlength
     */
    "kernelUnitLength"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fediffuselighting-surfacescale
     */
    "surfaceScale"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feDisplacementMapElement
   */
  "feDisplacementMap": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `(see in attribute)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedisplacementmap-in2
     */
    "in2"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedisplacementmap-scale
     */
    "scale"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `R | G | B | A`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedisplacementmap-xchannelselector
     */
    "xChannelSelector"?: "R" | "G" | "B" | "A",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string,
    /**
     * **Type**: `R | G | B | A`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedisplacementmap-ychannelselector
     */
    "yChannelSelector"?: "R" | "G" | "B" | "A"
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feDistantLightElement
   */
  "feDistantLight": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedistantlight-azimuth
     */
    "azimuth"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedistantlight-elevation
     */
    "elevation"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feDropShadowElement
   */
  "feDropShadow": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedropshadow-dx
     */
    "dx"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedropshadow-dy
     */
    "dy"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fedropshadow-stddeviation
     */
    "stdDeviation"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feFloodElement
   */
  "feFlood": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feFuncAElement
   */
  "feFuncA": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-amplitude
     */
    "amplitude"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-exponent
     */
    "exponent"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-intercept
     */
    "intercept"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-offset
     */
    "offset"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-slope
     */
    "slope"?: number | string,
    /**
     * **Type**: `(list of <number>s)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-tablevalues
     */
    "tableValues"?: number | string,
    /**
     * **Type**: `identity | table | discrete | linear | gamma`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-type
     */
    "type"?: "identity" | "table" | "discrete" | "linear" | "gamma"
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feFuncBElement
   */
  "feFuncB": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-amplitude
     */
    "amplitude"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-exponent
     */
    "exponent"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-intercept
     */
    "intercept"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-offset
     */
    "offset"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-slope
     */
    "slope"?: number | string,
    /**
     * **Type**: `(list of <number>s)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-tablevalues
     */
    "tableValues"?: number | string,
    /**
     * **Type**: `identity | table | discrete | linear | gamma`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-type
     */
    "type"?: "identity" | "table" | "discrete" | "linear" | "gamma"
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feFuncGElement
   */
  "feFuncG": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-amplitude
     */
    "amplitude"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-exponent
     */
    "exponent"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-intercept
     */
    "intercept"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-offset
     */
    "offset"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-slope
     */
    "slope"?: number | string,
    /**
     * **Type**: `(list of <number>s)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-tablevalues
     */
    "tableValues"?: number | string,
    /**
     * **Type**: `identity | table | discrete | linear | gamma`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-type
     */
    "type"?: "identity" | "table" | "discrete" | "linear" | "gamma"
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feFuncRElement
   */
  "feFuncR": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-amplitude
     */
    "amplitude"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-exponent
     */
    "exponent"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-intercept
     */
    "intercept"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-offset
     */
    "offset"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-slope
     */
    "slope"?: number | string,
    /**
     * **Type**: `(list of <number>s)`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-tablevalues
     */
    "tableValues"?: number | string,
    /**
     * **Type**: `identity | table | discrete | linear | gamma`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fecomponenttransfer-type
     */
    "type"?: "identity" | "table" | "discrete" | "linear" | "gamma"
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feGaussianBlurElement
   */
  "feGaussianBlur": {
    /**
     * **Type**: `duplicate | wrap | mirror | none`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fegaussianblur-edgemode
     */
    "edgeMode"?: "duplicate" | "wrap" | "mirror" | "none",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fegaussianblur-stddeviation
     */
    "stdDeviation"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feImageElement
   */
  "feImage": {
    /**
     * **Type**: `anonymous | use-credentials`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feimage-crossorigin
     */
    "crossorigin"?: "anonymous" | "use-credentials",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `<url>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feimage-href
     */
    "href"?: number | string,
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<url>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feimage-xlinkhref
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feMergeElement
   */
  "feMerge": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feMergeElement
   */
  "feMergeNode": {
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {})
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feMorphologyElement
   */
  "feMorphology": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `erode | dilate`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-femorphology-operator
     */
    "operator"?: "erode" | "dilate",
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-femorphology-radius
     */
    "radius"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feOffsetElement
   */
  "feOffset": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feoffset-dx
     */
    "dx"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feoffset-dy
     */
    "dy"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#fePointLightElement
   */
  "fePointLight": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fepointlight-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fepointlight-y
     */
    "y"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fepointlight-z
     */
    "z"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feSpecularLightingElement
   */
  "feSpecularLighting": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespecularlighting-kernelunitlength
     */
    "kernelUnitLength"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespecularlighting-specularconstant
     */
    "specularConstant"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespecularlighting-specularexponent
     */
    "specularExponent"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespecularlighting-surfacescale
     */
    "surfaceScale"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feSpotLightElement
   */
  "feSpotLight": {
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-limitingconeangle
     */
    "limitingConeAngle"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-pointsatx
     */
    "pointsAtX"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-pointsaty
     */
    "pointsAtY"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-pointsatz
     */
    "pointsAtZ"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-specularexponent
     */
    "specularExponent"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-y
     */
    "y"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-fespotlight-z
     */
    "z"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feTileElement
   */
  "feTile": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `SourceGraphic | SourceAlpha | BackgroundImage | BackgroundAlpha | FillPaint | StrokePaint | <filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-in
     */
    "in"?: "SourceGraphic" | "SourceAlpha" | "BackgroundImage" | "BackgroundAlpha" | "FillPaint" | "StrokePaint" | number | (string & {}),
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#feTurbulenceElement
   */
  "feTurbulence": {
    /**
     * **Type**: `<number-optional-number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feturbulence-basefrequency
     */
    "baseFrequency"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-height
     */
    "height"?: number | string,
    /**
     * **Type**: `<integer>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feturbulence-numoctaves
     */
    "numOctaves"?: number | string,
    /**
     * **Type**: `<filter-primitive-reference>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-result
     */
    "result"?: number | string,
    /**
     * **Type**: `<number>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feturbulence-seed
     */
    "seed"?: number | string,
    /**
     * **Type**: `stitch | noStitch`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feturbulence-stitchtiles
     */
    "stitchTiles"?: "stitch" | "noStitch",
    /**
     * **Type**: `fractalNoise | turbulence`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-feturbulence-type
     */
    "type"?: "fractalNoise" | "turbulence",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitive-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/filter-effects/#FilterElement
   */
  "filter": {
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-filterunits
     */
    "filterUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-height
     */
    "height"?: number | string,
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-primitiveunits
     */
    "primitiveUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/filter-effects/#element-attrdef-filter-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/embedded.html#ForeignObjectElement
   */
  "foreignObject": {
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "height"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "width"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#XProperty
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#YProperty
     */
    "y"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#GElement
   */
  "g": {
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/embedded.html#ImageElement
   */
  "image": {
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "height"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "width"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#XProperty
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#YProperty
     */
    "y"?: number | string,
    /**
     * **Type**: `[ anonymous | use-credentials ]?`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/embedded.html#ImageElementCrossoriginAttribute
     */
    "crossorigin"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/embedded.html#ImageElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/shapes.html#LineElement
   */
  "line": {
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/shapes.html#LineElementX1Attribute
     */
    "x1"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/shapes.html#LineElementX2Attribute
     */
    "x2"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/shapes.html#LineElementY1Attribute
     */
    "y1"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/shapes.html#LineElementY2Attribute
     */
    "y2"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/pservers.html#LinearGradientElement
   */
  "linearGradient": {
    /**
     * **Type**: `<transform-list>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementGradientTransformAttribute
     */
    "gradientTransform"?: number | string,
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementGradientUnitsAttribute
     */
    "gradientUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `URL [URL]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `pad | reflect | repeat`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementSpreadMethodAttribute
     */
    "spreadMethod"?: "pad" | "reflect" | "repeat",
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementX1Attribute
     */
    "x1"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementX2Attribute
     */
    "x2"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementY1Attribute
     */
    "y1"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#LinearGradientElementY2Attribute
     */
    "y2"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#MarkerElement
   */
  "marker": {
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/painting.html#MarkerHeightAttribute
     */
    "markerHeight"?: number | string,
    /**
     * **Type**: `strokeWidth | userSpaceOnUse`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/painting.html#MarkerUnitsAttribute
     */
    "markerUnits"?: "strokeWidth" | "userSpaceOnUse",
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/painting.html#MarkerWidthAttribute
     */
    "markerWidth"?: number | string,
    /**
     * **Type**: `auto | auto-start-reverse | <<angle>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/painting.html#OrientAttribute
     */
    "orient"?: "auto" | "auto-start-reverse" | number | (string & {}),
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>> | left | center | right`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/painting.html#MarkerElementRefXAttribute
     */
    "refX"?: "left" | "center" | "right" | number | (string & {}),
    /**
     * **Type**: `<<length-percentage>> | <<number>> | top | center | bottom`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/painting.html#MarkerElementRefYAttribute
     */
    "refY"?: "top" | "center" | "bottom" | number | (string & {}),
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#ViewBoxAttribute
     */
    "viewBox"?: number | string
  },
  /**
   * **Spec**: https://drafts.csswg.org/css-masking-1/#MaskElement
   */
  "mask": {
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-mask-height
     */
    "height"?: number | string,
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-mask-maskcontentunits
     */
    "maskContentUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-mask-maskunits
     */
    "maskUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-mask-width
     */
    "width"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-mask-x
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://drafts.csswg.org/css-masking-1/#element-attrdef-mask-y
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#MetadataElement
   */
  "metadata": {},
  /**
   * **Spec**: https://svgwg.org/specs/animations/#MPathElement
   */
  "mpath": {
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MPathElementHrefAttribute
     */
    "href"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/paths.html#PathElement
   */
  "path": {
    /**
     * **Type**: `none | <string>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#DProperty
     */
    "d"?: "none" | number | (string & {}),
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/pservers.html#PatternElement
   */
  "pattern": {
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementHeightAttribute
     */
    "height"?: number | string,
    /**
     * **Type**: `URL [URL]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementPatternContentUnitsAttribute
     */
    "patternContentUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `<transform-list>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementPatternTransformAttribute
     */
    "patternTransform"?: number | string,
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementPatternUnitsAttribute
     */
    "patternUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#ViewBoxAttribute
     */
    "viewBox"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementWidthAttribute
     */
    "width"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementXAttribute
     */
    "x"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#PatternElementYAttribute
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/shapes.html#PolygonElement
   */
  "polygon": {
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<<points>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/shapes.html#PolygonElementPointsAttribute
     */
    "points"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/shapes.html#PolylineElement
   */
  "polyline": {
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<<points>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/shapes.html#PolylineElementPointsAttribute
     */
    "points"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/pservers.html#RadialGradientElement
   */
  "radialGradient": {
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementCXAttribute
     */
    "cx"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementCYAttribute
     */
    "cy"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementFRAttribute
     */
    "fr"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementFXAttribute
     */
    "fx"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementFYAttribute
     */
    "fy"?: number | string,
    /**
     * **Type**: `<transform-list>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementGradientTransformAttribute
     */
    "gradientTransform"?: number | string,
    /**
     * **Type**: `userSpaceOnUse | objectBoundingBox`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementGradientUnitsAttribute
     */
    "gradientUnits"?: "userSpaceOnUse" | "objectBoundingBox",
    /**
     * **Type**: `[URL]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `<length>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementRAttribute
     */
    "r"?: number | string,
    /**
     * **Type**: `pad | reflect | repeat`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#RadialGradientElementSpreadMethodAttribute
     */
    "spreadMethod"?: "pad" | "reflect" | "repeat",
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/shapes.html#RectElement
   */
  "rect": {
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "height"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "width"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#XProperty
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#YProperty
     */
    "y"?: number | string,
    /**
     * **Type**: `<length-percentage [0,∞]> | auto`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#RxProperty
     */
    "rx"?: "auto" | number | (string & {}),
    /**
     * **Type**: `<length-percentage [0,∞]> | auto`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#RyProperty
     */
    "ry"?: "auto" | number | (string & {}),
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/paths.html#PathLengthAttribute
     */
    "pathLength"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/interact.html#ScriptElement
   */
  "script": {
    /**
     * **Type**: `[ anonymous | use-credentials ]?`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/interact.html#ScriptElementCrossoriginAttribute
     */
    "crossorigin"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/interact.html#ScriptElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/interact.html#ScriptElementTypeAttribute
     */
    "type"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/specs/animations/#SetElement
   */
  "set": {
    /**
     * **Type**: `<Name> <[EBNF]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#AttributeNameAttribute
     */
    "attributeName"?: number | string,
    /**
     * **Type**: `<begin-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#BeginAttribute
     */
    "begin"?: number | string,
    /**
     * **Type**: `<Clock-value> | media | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#DurAttribute
     */
    "dur"?: "media" | "indefinite" | number | (string & {}),
    /**
     * **Type**: `<end-value-list>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#EndAttribute
     */
    "end"?: number | string,
    /**
     * **Type**: `freeze | remove`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#FillAttribute
     */
    "fill"?: "freeze" | "remove",
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#HrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MaxAttribute
     */
    "max"?: "media" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | media`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#MinAttribute
     */
    "min"?: "media" | number | (string & {}),
    /**
     * **Type**: `<<number>> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatCountAttribute
     */
    "repeatCount"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<Clock-value> | indefinite`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RepeatDurAttribute
     */
    "repeatDur"?: "indefinite" | number | (string & {}),
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `always | whenNotActive | never`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#RestartAttribute
     */
    "restart"?: "always" | "whenNotActive" | "never",
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `<value>`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#SetElementToAttribute
     */
    "to"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/pservers.html#StopElement
   */
  "stop": {
    /**
     * **Type**: `<number> | <percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/pservers.html#StopElementOffsetAttribute
     */
    "offset"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/styling.html#StyleElement
   */
  "style": {
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/styling.html#StyleElementMediaAttribute
     */
    "media"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/styling.html#StyleElementTitleAttribute
     */
    "title"?: number | string,
    /**
     * **Type**: `(see below)`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/styling.html#StyleElementTypeAttribute
     */
    "type"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#SVGElement
   */
  "svg": {
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "height"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "width"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#XProperty
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#YProperty
     */
    "y"?: number | string,
    /**
     * **Type**: `forwardonly | all`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#SVGElementPlaybackorderAttribute
     */
    "playbackorder"?: "forwardonly" | "all",
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `loadend | loadbegin`
     *
     * **Specs**:
     * - https://svgwg.org/specs/animations/#SVGElementTimelinebeginAttribute
     */
    "timelinebegin"?: "loadend" | "loadbegin",
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#ViewBoxAttribute
     */
    "viewBox"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#SwitchElement
   */
  "switch": {
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#SymbolElement
   */
  "symbol": {
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "height"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "width"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#XProperty
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#YProperty
     */
    "y"?: number | string,
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Type**: `<<length>> | left | center | right`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SymbolElementRefXAttribute
     */
    "refX"?: "left" | "center" | "right" | number | (string & {}),
    /**
     * **Type**: `<<length>> | top | center | bottom`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SymbolElementRefYAttribute
     */
    "refY"?: "top" | "center" | "bottom" | number | (string & {}),
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#ViewBoxAttribute
     */
    "viewBox"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/text.html#TextElement
   */
  "text": {
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementDXAttribute
     */
    "dx"?: number | string,
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementDYAttribute
     */
    "dy"?: number | string,
    /**
     * **Type**: `spacing | spacingAndGlyphs`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementLengthAdjustAttribute
     */
    "lengthAdjust"?: "spacing" | "spacingAndGlyphs",
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `[ <<number>>+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementRotateAttribute
     */
    "rotate"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementTextLengthAttribute
     */
    "textLength"?: number | string,
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementXAttribute
     */
    "x"?: number | string,
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementYAttribute
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/text.html#TextPathElement
   */
  "textPath": {
    /**
     * **Type**: `URL [URL]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextPathElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `spacing | spacingAndGlyphs`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementLengthAdjustAttribute
     */
    "lengthAdjust"?: "spacing" | "spacingAndGlyphs",
    /**
     * **Type**: `align | stretch`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextPathElementMethodAttribute
     */
    "method"?: "align" | "stretch",
    /**
     * **Type**: `path data`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextPathElementPathAttribute
     */
    "path"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `left | right`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextPathElementSideAttribute
     */
    "side"?: "left" | "right",
    /**
     * **Type**: `auto | exact`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextPathElementSpacingAttribute
     */
    "spacing"?: "auto" | "exact",
    /**
     * **Type**: `<length-percentage> | <number>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextPathElementStartOffsetAttribute
     */
    "startOffset"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementTextLengthAttribute
     */
    "textLength"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#TitleElement
   */
  "title": {},
  /**
   * **Spec**: https://svgwg.org/svg2-draft/text.html#TextElement
   */
  "tspan": {
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementDXAttribute
     */
    "dx"?: number | string,
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementDYAttribute
     */
    "dy"?: number | string,
    /**
     * **Type**: `spacing | spacingAndGlyphs`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementLengthAdjustAttribute
     */
    "lengthAdjust"?: "spacing" | "spacingAndGlyphs",
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `[ <<number>>+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementRotateAttribute
     */
    "rotate"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `<<length-percentage>> | <<number>>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementTextLengthAttribute
     */
    "textLength"?: number | string,
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementXAttribute
     */
    "x"?: number | string,
    /**
     * **Type**: `[ [ <<length-percentage>> | <<number>> ]+ ]#`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/text.html#TextElementYAttribute
     */
    "y"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#UseElement
   */
  "use": {
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "height"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `auto | <box-size> | <anchor-size()>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#Sizing
     */
    "width"?: "auto" | "stretch" | "contain" | "min-content" | "max-content" | "fit-content" | number | (string & {}),
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#XProperty
     */
    "x"?: number | string,
    /**
     * **Type**: `<length-percentage>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/geometry.html#YProperty
     */
    "y"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#UseElementHrefAttribute
     */
    "href"?: number | string,
    /**
     * **Type**: `<set of space-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#RequiredExtensionsAttribute
     */
    "requiredExtensions"?: number | string,
    /**
     * **Type**: `<set of comma-separated tokens> [HTML]`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/struct.html#SystemLanguageAttribute
     */
    "systemLanguage"?: number | string,
    /**
     * **Type**: `URL <[URL]>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkHrefAttribute
     *
     * @deprecated
     */
    "xlink:href"?: number | string,
    /**
     * **Type**: `<anything>`
     *
     * **Specs**:
     * - https://svgwg.org/svg2-draft/linking.html#XLinkTitleAttribute
     *
     * @deprecated
     */
    "xlink:title"?: number | string
  },
  /**
   * **Spec**: https://svgwg.org/svg2-draft/linking.html#ViewElement
   */
  "view": {
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#PreserveAspectRatioAttribute
     */
    "preserveAspectRatio"?: number | string,
    /**
     * **Specs**:
     * - https://svgwg.org/svg2-draft/coords.html#ViewBoxAttribute
     */
    "viewBox"?: number | string
  }
}
