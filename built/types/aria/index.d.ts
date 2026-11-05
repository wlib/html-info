/**
 * A non-abstract role from WAI-ARIA, DPUB-ARIA or Graphics-ARIA, described in `built/data/aria/roles.json`
 *
 * **Spec**: https://w3c.github.io/aria/#role_definitions
 */
export type AriaRole =
  | "alert"
  | "alertdialog"
  | "application"
  | "article"
  | "banner"
  | "blockquote"
  | "button"
  | "caption"
  | "cell"
  | "checkbox"
  | "code"
  | "columnheader"
  | "combobox"
  | "comment"
  | "complementary"
  | "contentinfo"
  | "definition"
  | "deletion"
  | "dialog"
  | "directory"
  | "document"
  | "emphasis"
  | "feed"
  | "figure"
  | "form"
  | "generic"
  | "grid"
  | "gridcell"
  | "group"
  | "heading"
  | "image"
  | "img"
  | "insertion"
  | "link"
  | "list"
  | "listbox"
  | "listitem"
  | "log"
  | "main"
  | "mark"
  | "marquee"
  | "math"
  | "menu"
  | "menubar"
  | "menuitem"
  | "menuitemcheckbox"
  | "menuitemradio"
  | "meter"
  | "navigation"
  | "none"
  | "note"
  | "option"
  | "paragraph"
  | "presentation"
  | "progressbar"
  | "radio"
  | "radiogroup"
  | "region"
  | "row"
  | "rowgroup"
  | "rowheader"
  | "scrollbar"
  | "search"
  | "searchbox"
  | "sectionfooter"
  | "sectionheader"
  | "separator"
  | "slider"
  | "spinbutton"
  | "status"
  | "strong"
  | "subscript"
  | "suggestion"
  | "superscript"
  | "switch"
  | "tab"
  | "table"
  | "tablist"
  | "tabpanel"
  | "term"
  | "textbox"
  | "time"
  | "timer"
  | "toolbar"
  | "tooltip"
  | "tree"
  | "treegrid"
  | "treeitem"
  | "doc-abstract"
  | "doc-acknowledgments"
  | "doc-afterword"
  | "doc-appendix"
  | "doc-backlink"
  | "doc-biblioentry"
  | "doc-bibliography"
  | "doc-biblioref"
  | "doc-chapter"
  | "doc-colophon"
  | "doc-conclusion"
  | "doc-cover"
  | "doc-credit"
  | "doc-credits"
  | "doc-dedication"
  | "doc-endnote"
  | "doc-endnotes"
  | "doc-epigraph"
  | "doc-epilogue"
  | "doc-errata"
  | "doc-example"
  | "doc-footnote"
  | "doc-foreword"
  | "doc-glossary"
  | "doc-glossref"
  | "doc-index"
  | "doc-introduction"
  | "doc-noteref"
  | "doc-notice"
  | "doc-pagebreak"
  | "doc-pagefooter"
  | "doc-pageheader"
  | "doc-pagelist"
  | "doc-part"
  | "doc-preface"
  | "doc-prologue"
  | "doc-pullquote"
  | "doc-qna"
  | "doc-subtitle"
  | "doc-tip"
  | "doc-toc"
  | "graphics-document"
  | "graphics-object"
  | "graphics-symbol"

export interface StandardAriaAttributes {
  /**
   * The element's role, then any fallback roles for user agents that don't support it
   *
   * **Spec**: https://w3c.github.io/aria/#host_general_role
   */
  "role"?: AriaRole | (string & {}),
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the currently active element when DOM focus is on a [`composite`](https://w3c.github.io/aria/#composite) widget, [`combobox`](https://w3c.github.io/aria/#combobox), [`textbox`](https://w3c.github.io/aria/#textbox), [`group`](https://w3c.github.io/aria/#group), or [`application`](https://w3c.github.io/aria/#application).
   *
   * **Type**: [ID reference](https://w3c.github.io/aria/#valuetype_idref)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-activedescendant
   */
  "aria-activedescendant"?: string,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) whether [assistive technologies](https://w3c.github.io/aria/#assistive-technology) will present all, or only parts of, the changed region based on the change notifications defined by the [`aria-relevant`](https://w3c.github.io/aria/#aria-relevant) attribute.
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-atomic
   */
  "aria-atomic"?: "false" | "true",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) whether inputting text could trigger display of one or more predictions of the user's intended value for a [`combobox`](https://w3c.github.io/aria/#combobox), [`searchbox`](https://w3c.github.io/aria/#searchbox), or [`textbox`](https://w3c.github.io/aria/#textbox) and specifies how predictions would be presented if they were made.
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-autocomplete
   */
  "aria-autocomplete"?: "inline" | "list" | "both" | "none",
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a string value that labels the current element, which is intended to be converted into Braille. See related [`aria-label`](https://w3c.github.io/aria/#aria-label).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-braillelabel
   */
  "aria-braillelabel"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a human-readable, author-localized abbreviated description for the [role](https://w3c.github.io/aria/#dfn-role) of an [element](https://dom.spec.whatwg.org/#concept-element), which is intended to be converted into Braille. See related [`aria-roledescription`](https://w3c.github.io/aria/#aria-roledescription).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-brailleroledescription
   */
  "aria-brailleroledescription"?: string,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) an element is being modified and that assistive technologies could wait until the modifications are complete before exposing them to the user.
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-busy
   */
  "aria-busy"?: "false" | "true",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) the current "checked" [state](https://w3c.github.io/aria/#dfn-state) of checkboxes, radio buttons, and other [widgets](https://w3c.github.io/aria/#dfn-widget). See related [`aria-pressed`](https://w3c.github.io/aria/#aria-pressed) and [`aria-selected`](https://w3c.github.io/aria/#aria-selected).
   *
   * **Type**: [tristate](https://w3c.github.io/aria/#valuetype_tristate)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-checked
   */
  "aria-checked"?: "false" | "mixed" | "true" | "undefined",
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the total number of columns in a [`table`](https://w3c.github.io/aria/#table), [`grid`](https://w3c.github.io/aria/#grid), or [`treegrid`](https://w3c.github.io/aria/#treegrid). See related [`aria-colindex`](https://w3c.github.io/aria/#aria-colindex).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-colcount
   */
  "aria-colcount"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) an [element's](https://dom.spec.whatwg.org/#concept-element) column index or position with respect to the total number of columns within a [`table`](https://w3c.github.io/aria/#table), [`grid`](https://w3c.github.io/aria/#grid), or [`treegrid`](https://w3c.github.io/aria/#treegrid). See related [`aria-colindextext`](https://w3c.github.io/aria/#aria-colindextext), [`aria-colcount`](https://w3c.github.io/aria/#aria-colcount), and [`aria-colspan`](https://w3c.github.io/aria/#aria-colspan).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-colindex
   */
  "aria-colindex"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a human readable text alternative of [`aria-colindex`](https://w3c.github.io/aria/#aria-colindex). See related [`aria-rowindextext`](https://w3c.github.io/aria/#aria-rowindextext).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-colindextext
   */
  "aria-colindextext"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the number of columns spanned by a cell or gridcell within a [`table`](https://w3c.github.io/aria/#table), [`grid`](https://w3c.github.io/aria/#grid), or [`treegrid`](https://w3c.github.io/aria/#treegrid). See related [`aria-colindex`](https://w3c.github.io/aria/#aria-colindex) and [`aria-rowspan`](https://w3c.github.io/aria/#aria-rowspan).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-colspan
   */
  "aria-colspan"?: number | `${number}`,
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the [element](https://dom.spec.whatwg.org/#concept-element) (or elements) whose contents or presence are controlled by the focused element or composite widget. See related [`aria-details`](https://w3c.github.io/aria/#aria-details) and [`aria-owns`](https://w3c.github.io/aria/#aria-owns).
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-controls
   */
  "aria-controls"?: string,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) the [element](https://dom.spec.whatwg.org/#concept-element) that represents the current item within a container or set of related elements.
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-current
   */
  "aria-current"?: "page" | "step" | "location" | "date" | "time" | "true" | "false",
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the [element](https://dom.spec.whatwg.org/#concept-element) (or elements) that describes the [object](https://w3c.github.io/aria/#dfn-object). See related [`aria-labelledby`](https://w3c.github.io/aria/#aria-labelledby) and [`aria-description`](https://w3c.github.io/aria/#aria-description).
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-describedby
   */
  "aria-describedby"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a string value that describes or annotates the current element. See related [`aria-describedby`](https://w3c.github.io/aria/#aria-describedby).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-description
   */
  "aria-description"?: string,
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the [element](https://dom.spec.whatwg.org/#concept-element) (or elements) that provide additional information related to the [object](https://w3c.github.io/aria/#dfn-object). See related [`aria-describedby`](https://w3c.github.io/aria/#aria-describedby).
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-details
   */
  "aria-details"?: string,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) that the [element](https://dom.spec.whatwg.org/#concept-element) is [perceivable](https://w3c.github.io/aria/#dfn-perceivable) but disabled, so it is not editable or otherwise [operable](https://w3c.github.io/aria/#dfn-operable). See related [`aria-hidden`](https://w3c.github.io/aria/#aria-hidden) and [`aria-readonly`](https://w3c.github.io/aria/#aria-readonly).
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-disabled
   */
  "aria-disabled"?: "false" | "true",
  /**
   * [Deprecated in ARIA 1.1] Indicates what functions can be performed when a dragged object is released on the drop target.
   *
   * **Type**: [token list](https://w3c.github.io/aria/#valuetype_token_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-dropeffect
   *
   * @deprecated
   */
  "aria-dropeffect"?: "copy" | "execute" | "link" | "move" | "none" | "popup" | (string & {}),
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the [element](https://dom.spec.whatwg.org/#concept-element) (or elements) that provides an error message for an [object](https://w3c.github.io/aria/#dfn-object). See related [`aria-invalid`](https://w3c.github.io/aria/#aria-invalid) and [`aria-describedby`](https://w3c.github.io/aria/#aria-describedby).
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-errormessage
   */
  "aria-errormessage"?: string,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) whether a related element is expanded (shown) or collapsed (hidden).
   *
   * **Type**: [true/false/undefined](https://w3c.github.io/aria/#valuetype_true-false-undefined)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-expanded
   */
  "aria-expanded"?: "false" | "true" | "undefined",
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the next [element](https://dom.spec.whatwg.org/#concept-element) (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order.
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-flowto
   */
  "aria-flowto"?: string,
  /**
   * [Deprecated in ARIA 1.1] Indicates an element's "grabbed" [state](https://w3c.github.io/aria/#dfn-state) in a drag-and-drop operation.
   *
   * **Type**: [true/false/undefined](https://w3c.github.io/aria/#valuetype_true-false-undefined)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-grabbed
   *
   * @deprecated
   */
  "aria-grabbed"?: "false" | "true" | "undefined",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an [element](https://dom.spec.whatwg.org/#concept-element).
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-haspopup
   */
  "aria-haspopup"?: "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates), when set to `true`, that an [element](https://dom.spec.whatwg.org/#concept-element) and its entire subtree are hidden from assistive technology, regardless of whether it is visibly rendered.
   *
   * **Type**: [true/false/undefined](https://w3c.github.io/aria/#valuetype_true-false-undefined)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-hidden
   */
  "aria-hidden"?: "false" | "true" | "undefined",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) the entered value does not conform to the format expected by the application. See related [`aria-errormessage`](https://w3c.github.io/aria/#aria-errormessage).
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-invalid
   */
  "aria-invalid"?: "grammar" | "false" | "spelling" | "true",
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) keyboard shortcuts that an author has implemented to activate or give focus to an element.
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-keyshortcuts
   */
  "aria-keyshortcuts"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a string value that labels the current element. See related [`aria-labelledby`](https://w3c.github.io/aria/#aria-labelledby).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-label
   */
  "aria-label"?: string,
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) the [element](https://dom.spec.whatwg.org/#concept-element) (or elements) that labels the current element. See related [`aria-label`](https://w3c.github.io/aria/#aria-label) and [`aria-describedby`](https://w3c.github.io/aria/#aria-describedby).
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-labelledby
   */
  "aria-labelledby"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the hierarchical level of an [element](https://dom.spec.whatwg.org/#concept-element) within a structure.
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-level
   */
  "aria-level"?: number | `${number}`,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) that an [element](https://dom.spec.whatwg.org/#concept-element) will be updated or modified, and defines the priority of updates the [user agents](https://infra.spec.whatwg.org/#user-agent), [assistive technologies](https://w3c.github.io/aria/#assistive-technology), and user can expect from the [live region](https://w3c.github.io/aria/#dfn-live-region).
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-live
   */
  "aria-live"?: "assertive" | "off" | "polite",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) whether an [element](https://dom.spec.whatwg.org/#concept-element) is modal when displayed.
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-modal
   */
  "aria-modal"?: "false" | "true",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) whether a text box accepts multiple lines of input or only a single line.
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-multiline
   */
  "aria-multiline"?: "false" | "true",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) that the user can select more than one item from the current selectable descendants.
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-multiselectable
   */
  "aria-multiselectable"?: "false" | "true",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) whether the element's orientation is horizontal, vertical, or unknown/ambiguous.
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-orientation
   */
  "aria-orientation"?: "horizontal" | "undefined" | "vertical",
  /**
   * [Identifies](https://w3c.github.io/aria/#dfn-identifies) an [element](https://dom.spec.whatwg.org/#concept-element) (or elements) in order to define a visual, functional, or contextual parent/child [relationship](https://w3c.github.io/aria/#dfn-relationship) between DOM elements where the DOM hierarchy cannot be used to represent the relationship. See related [`aria-controls`](https://w3c.github.io/aria/#aria-controls).
   *
   * **Type**: [ID reference list](https://w3c.github.io/aria/#valuetype_idref_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-owns
   */
  "aria-owns"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format.
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-placeholder
   */
  "aria-placeholder"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) an [element](https://dom.spec.whatwg.org/#concept-element)'s number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. See related [`aria-setsize`](https://w3c.github.io/aria/#aria-setsize).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-posinset
   */
  "aria-posinset"?: number | `${number}`,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) the current "pressed" [state](https://w3c.github.io/aria/#dfn-state) of toggle buttons. See related [`aria-checked`](https://w3c.github.io/aria/#aria-checked) and [`aria-selected`](https://w3c.github.io/aria/#aria-selected).
   *
   * **Type**: [tristate](https://w3c.github.io/aria/#valuetype_tristate)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-pressed
   */
  "aria-pressed"?: "false" | "mixed" | "true" | "undefined",
  /**
   * Indicates that the [element](https://dom.spec.whatwg.org/#concept-element) is not editable, but is otherwise [operable](https://w3c.github.io/aria/#dfn-operable). See related [`aria-disabled`](https://w3c.github.io/aria/#aria-disabled).
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-readonly
   */
  "aria-readonly"?: "false" | "true",
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) what notifications the user agent will trigger when the [accessibility tree](https://w3c.github.io/aria/#dfn-accessibility-tree) within a live region is modified. See related [`aria-atomic`](https://w3c.github.io/aria/#aria-atomic).
   *
   * **Type**: [token list](https://w3c.github.io/aria/#valuetype_token_list)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-relevant
   */
  "aria-relevant"?: "additions" | "additions text" | "all" | "removals" | "text" | (string & {}),
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) that user input is required on the [element](https://dom.spec.whatwg.org/#concept-element) before a form can be submitted.
   *
   * **Type**: [true/false](https://w3c.github.io/aria/#valuetype_true-false)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-required
   */
  "aria-required"?: "false" | "true",
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a human-readable, author-localized description for the [role](https://w3c.github.io/aria/#dfn-role) of an [element](https://dom.spec.whatwg.org/#concept-element).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-roledescription
   */
  "aria-roledescription"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the total number of rows in a [`table`](https://w3c.github.io/aria/#table), [`grid`](https://w3c.github.io/aria/#grid), or [`treegrid`](https://w3c.github.io/aria/#treegrid). See related [`aria-rowindex`](https://w3c.github.io/aria/#aria-rowindex).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-rowcount
   */
  "aria-rowcount"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) an [element's](https://dom.spec.whatwg.org/#concept-element) row index or position with respect to the total number of rows within a [`table`](https://w3c.github.io/aria/#table), [`grid`](https://w3c.github.io/aria/#grid), or [`treegrid`](https://w3c.github.io/aria/#treegrid). See related [`aria-rowindextext`](https://w3c.github.io/aria/#aria-rowindextext), [`aria-rowcount`](https://w3c.github.io/aria/#aria-rowcount), and [`aria-rowspan`](https://w3c.github.io/aria/#aria-rowspan).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-rowindex
   */
  "aria-rowindex"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) a human readable text alternative of [`aria-rowindex`](https://w3c.github.io/aria/#aria-rowindex). See related [`aria-colindextext`](https://w3c.github.io/aria/#aria-colindextext).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-rowindextext
   */
  "aria-rowindextext"?: string,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the number of rows spanned by a cell or gridcell within a [`table`](https://w3c.github.io/aria/#table), [`grid`](https://w3c.github.io/aria/#grid), or [`treegrid`](https://w3c.github.io/aria/#treegrid). See related [`aria-rowindex`](https://w3c.github.io/aria/#aria-rowindex) and [`aria-colspan`](https://w3c.github.io/aria/#aria-colspan).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-rowspan
   */
  "aria-rowspan"?: number | `${number}`,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) the current "selected" [state](https://w3c.github.io/aria/#dfn-state) of various [widgets](https://w3c.github.io/aria/#dfn-widget). See related [`aria-checked`](https://w3c.github.io/aria/#aria-checked) and [`aria-pressed`](https://w3c.github.io/aria/#aria-pressed).
   *
   * **Type**: [true/false/undefined](https://w3c.github.io/aria/#valuetype_true-false-undefined)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-selected
   */
  "aria-selected"?: "false" | "true" | "undefined",
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. See related [`aria-posinset`](https://w3c.github.io/aria/#aria-posinset).
   *
   * **Type**: [integer](https://w3c.github.io/aria/#valuetype_integer)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-setsize
   */
  "aria-setsize"?: number | `${number}`,
  /**
   * [Indicates](https://w3c.github.io/aria/#dfn-indicates) if items in a table or grid are sorted in ascending or descending order.
   *
   * **Type**: [token](https://w3c.github.io/aria/#valuetype_token)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-sort
   */
  "aria-sort"?: "ascending" | "descending" | "none" | "other",
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the maximum allowed value for a range [widget](https://w3c.github.io/aria/#dfn-widget).
   *
   * **Type**: [number](https://w3c.github.io/aria/#valuetype_number)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-valuemax
   */
  "aria-valuemax"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the minimum allowed value for a range [widget](https://w3c.github.io/aria/#dfn-widget).
   *
   * **Type**: [number](https://w3c.github.io/aria/#valuetype_number)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-valuemin
   */
  "aria-valuemin"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the current value for a range [widget](https://w3c.github.io/aria/#dfn-widget). See related [`aria-valuetext`](https://w3c.github.io/aria/#aria-valuetext).
   *
   * **Type**: [number](https://w3c.github.io/aria/#valuetype_number)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-valuenow
   */
  "aria-valuenow"?: number | `${number}`,
  /**
   * [Defines](https://w3c.github.io/aria/#dfn-defines) the human readable text alternative of [`aria-valuenow`](https://w3c.github.io/aria/#aria-valuenow) for a range [widget](https://w3c.github.io/aria/#dfn-widget).
   *
   * **Type**: [string](https://w3c.github.io/aria/#valuetype_string)
   *
   * **Spec**: https://w3c.github.io/aria/#aria-valuetext
   */
  "aria-valuetext"?: string
}
