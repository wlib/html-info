export interface StandardSVGGlobalAttributes {
  /**
   * **Type**: `<paint>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#FillProperty
   */
  "fill"?: "none" | "child" | number | (string & {}),
  /**
   * **Type**: `none | <transform-list>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/coords.html#TransformProperty
   */
  "transform"?: "none" | number | (string & {}),
  /**
   * **Type**: `baseline | <baseline-metric>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#AlignmentBaselineProperty
   */
  "alignment-baseline"?: "baseline" | "text-bottom" | "alphabetic" | "ideographic" | "middle" | "central" | "mathematical" | "hanging" | "text-top" | (string & {}),
  /**
   * **Type**: `<length-percentage> | sub | super | top | center | bottom`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#BaselineShiftProperty
   */
  "baseline-shift"?: "sub" | "super" | "top" | "center" | "bottom" | number | (string & {}),
  /**
   * **Type**: `<clip-source> | [ <basic-shape> || <geometry-box> ] | none`
   *
   * **Spec**: https://drafts.csswg.org/css-masking-1/#the-clip-path
   */
  "clip-path"?: "none" | number | (string & {}),
  /**
   * **Type**: `nonzero | evenodd`
   *
   * **Spec**: https://drafts.csswg.org/css-masking-1/#the-clip-rule
   */
  "clip-rule"?: "nonzero" | "evenodd" | (string & {}),
  /**
   * **Type**: `<color>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#ColorProperty
   */
  "color"?: "transparent" | "currentColor" | number | (string & {}),
  /**
   * **Type**: `auto | sRGB | linearRGB | <color-interpolation-method>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#ColorInterpolationProperty
   */
  "color-interpolation"?: "auto" | "sRGB" | "linearRGB" | number | (string & {}),
  /**
   * **Type**: `auto | sRGB | linearRGB`
   *
   * **Spec**: https://drafts.csswg.org/filter-effects/#ColorInterpolationFiltersProperty
   */
  "color-interpolation-filters"?: "auto" | "sRGB" | "linearRGB" | (string & {}),
  /**
   * **Type**: `[<cursor-image>,]* <cursor-predefined>`
   *
   * **Spec**: https://www.w3.org/TR/css-ui-3/#cursor
   */
  "cursor"?: number | string,
  /**
   * **Type**: `ltr | rtl`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#DirectionProperty
   */
  "direction"?: "ltr" | "rtl" | (string & {}),
  /**
   * **Type**: `[ <display-outside> || <display-inside> ] | <display-listitem> | <display-internal> | <display-box> | <display-legacy> | grid-lanes | inline-grid-lanes | <display-outside> || [ <display-inside> | math ]`
   *
   * **Spec**: https://svgwg.org/svg2-draft/render.html#VisibilityControl
   */
  "display"?: "table-row-group" | "table-header-group" | "table-footer-group" | "table-row" | "table-cell" | "table-column-group" | "table-column" | "table-caption" | "ruby-base" | "ruby-text" | "ruby-base-container" | "ruby-text-container" | "contents" | "none" | "inline-block" | "inline-table" | "inline-flex" | "inline-grid" | "grid-lanes" | "inline-grid-lanes" | number | (string & {}),
  /**
   * **Type**: `auto | <baseline-metric>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#DominantBaselineProperty
   */
  "dominant-baseline"?: "auto" | "text-bottom" | "alphabetic" | "ideographic" | "middle" | "central" | "mathematical" | "hanging" | "text-top" | (string & {}),
  /**
   * **Type**: `<'opacity'>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#FillOpacityProperty
   */
  "fill-opacity"?: number | string,
  /**
   * **Type**: `nonzero | evenodd`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#FillRuleProperty
   */
  "fill-rule"?: "nonzero" | "evenodd" | (string & {}),
  /**
   * **Type**: `none | <filter-value-list>`
   *
   * **Spec**: https://drafts.csswg.org/filter-effects/#FilterProperty
   */
  "filter"?: "none" | number | (string & {}),
  /**
   * **Type**: `<color>`
   *
   * **Spec**: https://drafts.csswg.org/filter-effects/#FloodColorProperty
   */
  "flood-color"?: "transparent" | "currentColor" | number | (string & {}),
  /**
   * **Type**: `<'opacity'>`
   *
   * **Spec**: https://drafts.csswg.org/filter-effects/#FloodOpacityProperty
   */
  "flood-opacity"?: number | string,
  /**
   * **Type**: `[ <font-family-name> | <generic-font-family> ]#`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#font-family-prop
   */
  "font-family"?: number | string,
  /**
   * **Type**: `<absolute-size> | <relative-size> | <length-percentage [0,∞]> | math`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#font-size-prop
   */
  "font-size"?: "xx-small" | "x-small" | "small" | "medium" | "large" | "x-large" | "xx-large" | "xxx-large" | "larger" | "smaller" | "math" | number | (string & {}),
  /**
   * **Type**: `none | [ ex-height | cap-height | ch-width | ic-width | ic-height ]? [ from-font | <number [0,∞]> ]`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#font-size-adjust-prop
   */
  "font-size-adjust"?: "none" | number | (string & {}),
  /**
   * **Type**: `normal | <percentage [0,∞]> | ultra-condensed | extra-condensed | condensed | semi-condensed | semi-expanded | expanded | extra-expanded | ultra-expanded`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#font-stretch-prop
   */
  "font-stretch"?: "normal" | "ultra-condensed" | "extra-condensed" | "condensed" | "semi-condensed" | "semi-expanded" | "expanded" | "extra-expanded" | "ultra-expanded" | number | (string & {}),
  /**
   * **Type**: `normal | italic | left | right | oblique <angle [-90deg,90deg]>?`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#font-style-prop
   */
  "font-style"?: "normal" | "italic" | "left" | "right" | number | (string & {}),
  /**
   * **Type**: `normal | none | [ [ <common-lig-values> || <discretionary-lig-values> || <historical-lig-values> || <contextual-alt-values> ] || [ small-caps | all-small-caps | petite-caps | all-petite-caps | unicase | titling-caps ] || [ stylistic(<font-feature-value-name>) || historical-forms || styleset(<font-feature-value-name>#) || character-variant(<font-feature-value-name>#) || swash(<font-feature-value-name>) || ornaments(<font-feature-value-name>) || annotation(<font-feature-value-name>) ] || [ <numeric-figure-values> || <numeric-spacing-values> || <numeric-fraction-values> || ordinal || slashed-zero ] || [ <east-asian-variant-values> || <east-asian-width-values> || ruby ] || [ sub | super ] || [ text | emoji | unicode ] ]`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#propdef-font-variant
   */
  "font-variant"?: "normal" | "none" | number | (string & {}),
  /**
   * **Type**: `<font-weight-absolute> | bolder | lighter`
   *
   * **Spec**: https://www.w3.org/TR/css-fonts-3/#font-weight-prop
   */
  "font-weight"?: "normal" | "bold" | "bolder" | "lighter" | number | (string & {}),
  /**
   * **Type**: `auto | 0deg | 90deg | 0 | 90`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#GlyphOrientationVerticalProperty
   */
  "glyph-orientation-vertical"?: "auto" | number | (string & {}),
  /**
   * **Type**: `auto | smooth | high-quality | pixelated | crisp-edges`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#ImageRenderingProperty
   */
  "image-rendering"?: "auto" | "smooth" | "high-quality" | "pixelated" | "crisp-edges" | (string & {}),
  /**
   * **Type**: `normal | <length-percentage>`
   *
   * **Spec**: https://www.w3.org/TR/css-text-3/#letter-spacing-property
   */
  "letter-spacing"?: "normal" | number | (string & {}),
  /**
   * **Type**: `<color>`
   *
   * **Spec**: https://drafts.csswg.org/filter-effects/#LightingColorProperty
   */
  "lighting-color"?: "transparent" | "currentColor" | number | (string & {}),
  /**
   * **Type**: `none | <marker-ref>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#MarkerEndProperty
   */
  "marker-end"?: "none" | number | (string & {}),
  /**
   * **Type**: `none | <marker-ref>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#MarkerMidProperty
   */
  "marker-mid"?: "none" | number | (string & {}),
  /**
   * **Type**: `none | <marker-ref>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#MarkerStartProperty
   */
  "marker-start"?: "none" | number | (string & {}),
  /**
   * **Type**: `<mask-layer>#`
   *
   * **Spec**: https://drafts.csswg.org/css-masking-1/#propdef-mask
   */
  "mask"?: number | string,
  /**
   * **Type**: `luminance | alpha`
   *
   * **Spec**: https://drafts.csswg.org/css-masking-1/#propdef-mask-type
   */
  "mask-type"?: "luminance" | "alpha" | (string & {}),
  /**
   * **Type**: `<opacity-value>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/render.html#ObjectAndGroupOpacityProperties
   */
  "opacity"?: number | string,
  /**
   * **Type**: `<'overflow-block'>{1,2}`
   *
   * **Spec**: https://svgwg.org/svg2-draft/render.html#OverflowAndClipProperties
   */
  "overflow"?: number | string,
  /**
   * **Type**: `normal | [ fill || stroke || markers ]`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#PaintOrderProperty
   */
  "paint-order"?: "normal" | number | (string & {}),
  /**
   * **Type**: `auto | bounding-box | visiblePainted | visibleFill | visibleStroke | visible | painted | fill | stroke | all | none`
   *
   * **Spec**: https://svgwg.org/svg2-draft/interact.html#PointerEventsProperty
   */
  "pointer-events"?: "auto" | "bounding-box" | "visiblePainted" | "visibleFill" | "visibleStroke" | "visible" | "painted" | "fill" | "stroke" | "all" | "none" | (string & {}),
  /**
   * **Type**: `auto | optimizeSpeed | crispEdges | geometricPrecision`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#ShapeRenderingProperty
   */
  "shape-rendering"?: "auto" | "optimizeSpeed" | "crispEdges" | "geometricPrecision" | (string & {}),
  /**
   * **Type**: `<'color'>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/pservers.html#StopColorProperty
   */
  "stop-color"?: "transparent" | "currentColor" | number | (string & {}),
  /**
   * **Type**: `<'opacity'>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/pservers.html#StopOpacityProperty
   */
  "stop-opacity"?: number | string,
  /**
   * **Type**: `<paint>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeProperty
   */
  "stroke"?: "none" | "child" | number | (string & {}),
  /**
   * **Type**: `none | [<length-percentage> | <number>]+#`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeDasharrayProperty
   */
  "stroke-dasharray"?: "none" | number | (string & {}),
  /**
   * **Type**: `<length-percentage> | <number>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeDashoffsetProperty
   */
  "stroke-dashoffset"?: number | string,
  /**
   * **Type**: `butt | round | square`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeLinecapProperty
   */
  "stroke-linecap"?: "butt" | "round" | "square" | (string & {}),
  /**
   * **Type**: `[ crop | arcs | miter ] || [ bevel | round | fallback ]`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeLinejoinProperty
   */
  "stroke-linejoin"?: "crop" | "arcs" | "round" | "fallback" | number | (string & {}),
  /**
   * **Type**: `<number>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeMiterlimitProperty
   */
  "stroke-miterlimit"?: number | string,
  /**
   * **Type**: `<'opacity'>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeOpacityProperty
   */
  "stroke-opacity"?: number | string,
  /**
   * **Type**: `[ <length-percentage> | <line-width> | <number> ]#`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#StrokeWidthProperty
   */
  "stroke-width"?: number | string,
  /**
   * **Type**: `start | middle | end`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#TextAnchorProperty
   */
  "text-anchor"?: "start" | "middle" | "end" | (string & {}),
  /**
   * **Type**: `<'text-decoration-line'> || <'text-decoration-thickness'> || <'text-decoration-style'> || <'text-decoration-color'>`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#TextDecorationProperties
   */
  "text-decoration"?: number | string,
  /**
   * **Type**: `[ clip | ellipsis | <string> | fade | <fade()> ]{1,2}`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#TextOverflowProperty
   */
  "text-overflow"?: number | string,
  /**
   * **Type**: `auto | optimizeSpeed | optimizeLegibility | geometricPrecision`
   *
   * **Spec**: https://svgwg.org/svg2-draft/painting.html#TextRenderingProperty
   */
  "text-rendering"?: "auto" | "optimizeSpeed" | "optimizeLegibility" | "geometricPrecision" | (string & {}),
  /**
   * **Type**: `[ left | center | right | top | bottom | <length-percentage> ] | [ left | center | right | <length-percentage> ] [ top | center | bottom | <length-percentage> ] <length>? | [ [ center | left | right ] && [ center | top | bottom ] ] <length>?`
   *
   * **Spec**: https://drafts.csswg.org/css-transforms/#transform-origin-property
   */
  "transform-origin"?: number | string,
  /**
   * **Type**: `normal | embed | isolate | bidi-override | isolate-override | plaintext`
   *
   * **Spec**: https://www.w3.org/TR/css-writing-modes-3/#unicode-bidi
   */
  "unicode-bidi"?: "normal" | "embed" | "isolate" | "bidi-override" | "isolate-override" | "plaintext" | (string & {}),
  /**
   * **Type**: `none | non-scaling-stroke | non-scaling-size | non-rotation | fixed-position`
   *
   * **Spec**: https://svgwg.org/svg2-draft/coords.html#VectorEffectProperty
   */
  "vector-effect"?: "none" | "non-scaling-stroke" | "non-scaling-size" | "non-rotation" | "fixed-position" | (string & {}),
  /**
   * **Type**: `visible | hidden | force-hidden | collapse`
   *
   * **Spec**: https://svgwg.org/svg2-draft/render.html#VisibilityControl
   */
  "visibility"?: "visible" | "hidden" | "force-hidden" | "collapse" | (string & {}),
  /**
   * **Type**: `normal | pre | pre-wrap | pre-line | <'white-space-collapse'> || <'text-wrap-mode'> || <'white-space-trim'>`
   *
   * **Spec**: https://www.w3.org/TR/css-text-3/#white-space-property
   */
  "white-space"?: "normal" | "pre" | "pre-wrap" | "pre-line" | number | (string & {}),
  /**
   * **Type**: `normal | <length-percentage>`
   *
   * **Spec**: https://www.w3.org/TR/css-text-3/#word-spacing-property
   */
  "word-spacing"?: "normal" | number | (string & {}),
  /**
   * **Type**: `horizontal-tb | vertical-rl | vertical-lr | sideways-rl | sideways-lr`
   *
   * **Spec**: https://svgwg.org/svg2-draft/text.html#WritingModeProperty
   */
  "writing-mode"?: "horizontal-tb" | "vertical-rl" | "vertical-lr" | "sideways-rl" | "sideways-lr" | (string & {}),
  /**
   * Automatically focus the element when the page is loaded
   *
   * **Type**: [Boolean attribute](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attribute)
   *
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#SVGElementAutofocusAttribute
   */
  "autofocus"?: boolean | "" | "autofocus",
  /**
   * Classes to which the element belongs
   *
   * **Type**: [Set of space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#set-of-space-separated-tokens)
   *
   * **Spec**: https://svgwg.org/svg2-draft/styling.html#ClassAttribute
   */
  "class"?: string,
  /**
   * The element's [ID](https://dom.spec.whatwg.org/#concept-id)
   *
   * **Type**: [Text](https://html.spec.whatwg.org/multipage/dom.html#attribute-text)
   *
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#IDAttribute
   */
  "id"?: string,
  /**
   * [Language](https://html.spec.whatwg.org/multipage/dom.html#language) of the element
   *
   * **Type**: Valid BCP 47 language tag or the empty string
   *
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#LangAttribute
   */
  "lang"?: string,
  /**
   * Presentational and formatting instructions
   *
   * **Type**: CSS declarations
   *
   * **Spec**: https://svgwg.org/svg2-draft/styling.html#StyleAttribute
   */
  "style"?: string,
  /**
   * Whether the element is [focusable](https://html.spec.whatwg.org/multipage/interaction.html#focusable) and [sequentially focusable](https://html.spec.whatwg.org/multipage/interaction.html#sequentially-focusable), and the relative order of the element for the purposes of [sequential focus navigation](https://html.spec.whatwg.org/multipage/interaction.html#sequential-focus-navigation)
   *
   * **Type**: [Valid integer](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-integer)
   *
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#SVGElementTabindexAttribute
   */
  "tabindex"?: number | `${number}`,
  /**
   * **Type**: `(see below)`
   *
   * **Spec**: https://svgwg.org/svg2-draft/struct.html#XMLSpaceAttribute
   *
   * @deprecated
   */
  "xml:space"?: number | string
}
