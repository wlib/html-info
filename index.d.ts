import type * as HTMLTags       from "./built/types/html/tag-to-attributes.js"
import type * as HTMLGlobal     from "./built/types/html/global-attributes.js"
import type * as InputTypes     from "./built/types/html/input-types.js"
import type * as FormAssociated from "./built/types/html/form-associated-custom-element.js"
import type * as SVGTags        from "./built/types/svg/tag-to-attributes.js"
import type * as SVGGlobal      from "./built/types/svg/global-attributes.js"
import type * as MathMLTags     from "./built/types/mathml/tag-to-attributes.js"
import type * as MathMLGlobal   from "./built/types/mathml/global-attributes.js"
import type * as ARIA           from "./built/types/aria/index.js"

//#region The specs' data, to read (extend the interfaces below instead)

export type   StandardHTMLTagToAttributes =   HTMLTags.StandardHTMLTagToAttributes
export type    StandardSVGTagToAttributes =    SVGTags.StandardSVGTagToAttributes
export type StandardMathMLTagToAttributes = MathMLTags.StandardMathMLTagToAttributes

export type   StandardHTMLGlobalAttributes =   HTMLGlobal.StandardHTMLGlobalAttributes
export type    StandardSVGGlobalAttributes =    SVGGlobal.StandardSVGGlobalAttributes
export type StandardMathMLGlobalAttributes = MathMLGlobal.StandardMathMLGlobalAttributes

export type StandardAriaAttributes = ARIA.StandardAriaAttributes
export type AriaRole = ARIA.AriaRole

export type FormAssociatedCustomElementAttributes = FormAssociated.StandardFormAssociatedCustomElementAttributes

export type   StandardHTMLTag = keyof   StandardHTMLTagToAttributes
export type    StandardSVGTag = keyof    StandardSVGTagToAttributes
export type StandardMathMLTag = keyof StandardMathMLTagToAttributes

//#endregion

//#region Extensions: attributes added to the specs', replacing any of the same name

/**
 * Attributes of HTML tags, added to their standard attributes and replacing any of the same name.
 * A new tag is a custom element. See `test/extending.ts`
 *
 * ```ts
 * declare module "html-info" {
 *   interface HTMLTagToAttributes {
 *     "my-card": { side?: "front" | "back" },
 *     a: { "x-track"?: string }
 *   }
 * }
 * ```
 */
export interface HTMLTagToAttributes {}
/** Attributes of SVG tags, added to their standard attributes and replacing any of the same name */
export interface SVGTagToAttributes {}
/** Attributes of MathML tags, added to their standard attributes and replacing any of the same name */
export interface MathMLTagToAttributes {}

/** Attributes of every element in every namespace, like `id` and `class` */
export interface GlobalAttributes {}
/** Attributes of every HTML element */
export interface HTMLGlobalAttributes {}
/** Attributes of every SVG element */
export interface SVGGlobalAttributes {}
/** Attributes of every MathML element */
export interface MathMLGlobalAttributes {}
/** ARIA attributes, of every element in every namespace */
export interface GlobalAriaAttributes {}

/**
 * Attributes of `<input>` for one `type`, added to the attributes for every type and replacing any of the same name.
 * A new attribute only applies to the types that have it, and a new type is a new keyword.
 * Attributes for every type belong in `HTMLTagToAttributes["input"]`
 */
export interface InputTypeToAttributes {}

//#endregion

//#region Tags

// Merge the standard tags into TypeScript's `*ElementTagNameMap`s
type   HTMLElementTagNameMap_ = { [Name in   StandardHTMLTag]:   HTMLElement }
type    SVGElementTagNameMap_ = { [Name in    StandardSVGTag]:    SVGElement }
type MathMLElementTagNameMap_ = { [Name in StandardMathMLTag]: MathMLElement }
declare global {
  interface   HTMLElementTagNameMap extends   HTMLElementTagNameMap_ {}
  interface    SVGElementTagNameMap extends    SVGElementTagNameMap_ {}
  interface MathMLElementTagNameMap extends MathMLElementTagNameMap_ {}
}

/** Standard tags, tags in TypeScript's `*ElementTagNameMap` (like custom elements), and tags given attributes */
export type   HTMLTag = keyof   HTMLElementTagNameMap | keyof   HTMLTagToAttributes
export type    SVGTag = keyof    SVGElementTagNameMap | keyof    SVGTagToAttributes
export type MathMLTag = keyof MathMLElementTagNameMap | keyof MathMLTagToAttributes

export const   HTMLTagNames: ReadonlyArray<  StandardHTMLTag>
export const    SVGTagNames: ReadonlyArray<   StandardSVGTag>
export const MathMLTagNames: ReadonlyArray<StandardMathMLTag>

//#endregion

//#region Namespaces

/** @see https://infra.spec.whatwg.org/#namespaces */
export type Namespace
  = HTMLNamespace
  | SVGNamespace
  | MathMLNamespace
  | "http://www.w3.org/1999/xlink"
  | "http://www.w3.org/XML/1998/namespace"
  | "http://www.w3.org/2000/xmlns/"
  | (string & {})

/** @see https://infra.spec.whatwg.org/#html-namespace */
export type   HTMLNamespace = "http://www.w3.org/1999/xhtml"
/** @see https://infra.spec.whatwg.org/#svg-namespace */
export type    SVGNamespace = "http://www.w3.org/2000/svg"
/** @see https://infra.spec.whatwg.org/#mathml-namespace */
export type MathMLNamespace = "http://www.w3.org/1998/Math/MathML"

export const   HTMLNamespace:   HTMLNamespace
export const    SVGNamespace:    SVGNamespace
export const MathMLNamespace: MathMLNamespace

/**
 * The namespace of an element named `Name` without context, like a JSX intrinsic element.
 *
 * Names shared with HTML (`a`, `script`, `style`, `title`) and unknown names (custom elements) are HTML,
 * then SVG wins over MathML.
 */
export type NamespaceForTag<Name extends string>
  = string extends Name
    ? HTMLNamespace | SVGNamespace | MathMLNamespace
  : Name extends StandardHTMLTag
    ? HTMLNamespace
  : Name extends StandardSVGTag
    ? SVGNamespace
  : Name extends StandardMathMLTag
    ? MathMLNamespace
  : HTMLNamespace

/**
 * The namespace of an element named `name` without context, like a JSX intrinsic element.
 *
 * Names shared with HTML (`a`, `script`, `style`, `title`) and unknown names (custom elements) are HTML,
 * then SVG wins over MathML.
 *
 * ```ts
 * namespaceForTag("div")     // "http://www.w3.org/1999/xhtml"
 * namespaceForTag("path")    // "http://www.w3.org/2000/svg"
 * namespaceForTag("mfrac")   // "http://www.w3.org/1998/Math/MathML"
 * namespaceForTag("a")       // "http://www.w3.org/1999/xhtml"
 * namespaceForTag("my-elem") // "http://www.w3.org/1999/xhtml"
 * ```
 */
export function namespaceForTag<Name extends string>(name: Name): NamespaceForTag<Name>

//#endregion

//#region Elements and events

/**
 * The element for `document.createElement()` / `document.createElementNS()`,
 * from TypeScript's `HTMLElementTagNameMap` / `SVGElementTagNameMap` / `MathMLElementTagNameMap`
 */
export type ElementType<
  Name extends string,
  NS   extends Namespace = HTMLNamespace
>
  = NS extends HTMLNamespace
    ?
      Name extends keyof HTMLElementTagNameMap
        ? HTMLElementTagNameMap[Name]
        : HTMLElement
  : NS extends SVGNamespace
    ?
      Name extends keyof SVGElementTagNameMap
        ? SVGElementTagNameMap[Name]
        : SVGElement
  : NS extends MathMLNamespace
    ?
      Name extends keyof MathMLElementTagNameMap
        ? MathMLElementTagNameMap[Name]
        : MathMLElement
  : Element

// SVG Animations' events, which TypeScript's DOM types lack
// https://svgwg.org/specs/animations/#InterfaceTimeEvent
interface SVGAnimationElementEventMap extends SVGElementEventMap {
  beginEvent: Event
  endEvent: Event
  repeatEvent: Event
}

// An element's event map from TypeScript's DOM types
type ElementEventMap_<E extends Element>
  = E extends HTMLElement
    ?
      E extends HTMLBodyElement
        ? HTMLBodyElementEventMap
        : E extends HTMLMediaElement
          ?
            E extends HTMLVideoElement
              ? HTMLVideoElementEventMap
              : HTMLMediaElementEventMap
          : HTMLElementEventMap
  : E extends SVGElement
    ?
      E extends SVGSVGElement
        ? SVGSVGElementEventMap
        : E extends SVGAnimationElement
          ? SVGAnimationElementEventMap
          : SVGElementEventMap
  : E extends MathMLElement
    ? MathMLElementEventMap
  : ElementEventMap & GlobalEventHandlersEventMap

/**
 * Events of HTML tags, added to their elements' events and replacing any of the same name, e.g. for a custom element:
 *
 * ```ts
 * declare module "html-info" {
 *   interface HTMLTagToEventMap {
 *     "my-card": { flip: CustomEvent<{ side: "front" | "back" }> }
 *   }
 * }
 * ```
 *
 * Events of every element belong in TypeScript's `ElementEventMap`.
 */
export interface   HTMLTagToEventMap {}
/** Events of SVG tags, added to their elements' events and replacing any of the same name */
export interface    SVGTagToEventMap {}
/** Events of MathML tags, added to their elements' events and replacing any of the same name */
export interface MathMLTagToEventMap {}

type TagEventMap<Name extends string, NS extends Namespace, Extensions>
  = Override<ElementEventMap_<ElementType<Name, NS>>, ExtensionOf<Extensions, Name>>

export type ElementToEventMap<
  Name extends string,
  NS   extends Namespace = HTMLNamespace
>
  = NS extends   HTMLNamespace ? TagEventMap<Name, NS,   HTMLTagToEventMap>
  : NS extends    SVGNamespace ? TagEventMap<Name, NS,    SVGTagToEventMap>
  : NS extends MathMLNamespace ? TagEventMap<Name, NS, MathMLTagToEventMap>
  : ElementEventMap & GlobalEventHandlersEventMap

//#endregion

//#region Attributes

// `Base` without `Names`, if it has any of them
type Without<Base, Names extends PropertyKey>
  = [Extract<Names, keyof Base>] extends [never]
    ? Base
    : Omit<Base, Names>

// `With`'s members are added to `Base`'s, replacing any of the same name
type Override<Base, With>
  = [keyof With] extends [never]
    ? Base
    : Without<Base, keyof With> & With

// `Name`'s entry in `Extensions`, if any
type ExtensionOf<Extensions, Name> = Name extends keyof Extensions ? Extensions[Name] : {}

type DataAttributes = { [dataAttribute: `data-${string}`]: string }

// https://dom.spec.whatwg.org/#:~:text=id%2C%20class%2C%20and%20slot%20are%20effectively%20superglobal,.
type Superglobals = Override<Pick<StandardHTMLGlobalAttributes, "id" | "class" | "slot" | "part" | "exportparts">, GlobalAttributes>
type Aria = Override<StandardAriaAttributes, GlobalAriaAttributes>

type Globals<Standard, Extensions>
  = Override<Superglobals & Aria & DataAttributes & Without<Standard, keyof Superglobals>, Extensions>

type   HTMLGlobals = Globals<  StandardHTMLGlobalAttributes,   HTMLGlobalAttributes>
type    SVGGlobals = Globals<   StandardSVGGlobalAttributes,    SVGGlobalAttributes>
type MathMLGlobals = Globals<StandardMathMLGlobalAttributes, MathMLGlobalAttributes>

type StandardTagAttributes<Name, Globals, Standard>
  = Name extends keyof Standard ? Globals & Standard[Name] : Globals

// Distributes over `Name`, so a generic `Name`'s constraint is the global attributes, rather than every tag's attributes
// with every extension, which took tens of milliseconds to check a generic mapped type over `ElementToAttributes`
type TagAttributes<Name extends string, Globals, Standard, Extensions>
  = Name extends keyof Extensions
    ? Override<StandardTagAttributes<Name, Globals, Standard>, Extensions[Name]>
    : StandardTagAttributes<Name, Globals, Standard>

/**
 * The attributes of an element named `Name` in `NS`: the global ones and its own, with any extensions.
 * `<input>`'s are `InputAttributes`, by `type`
 */
export type ElementToAttributes<
  Name extends string,
  NS   extends Namespace = HTMLNamespace
>
  = NS extends HTMLNamespace
    ? Name extends "input"
      ? InputAttributes
      : TagAttributes<Name, HTMLGlobals, StandardHTMLTagToAttributes, HTMLTagToAttributes>
  : NS extends SVGNamespace
    ? TagAttributes<Name, SVGGlobals, StandardSVGTagToAttributes, SVGTagToAttributes>
  : NS extends MathMLNamespace
    ? TagAttributes<Name, MathMLGlobals, StandardMathMLTagToAttributes, MathMLTagToAttributes>
  : Superglobals

//#endregion

//#region `<input type>`

type StandardInputType = keyof InputTypes.StandardInputTypeToAttributeNames

/** The `<input type>` keywords, e.g. `"checkbox"` */
export type InputType = StandardInputType | keyof InputTypeToAttributes

// `<input>`'s attributes besides the global ones, for every type
type InputAttributeMap = Override<StandardHTMLTagToAttributes["input"], ExtensionOf<HTMLTagToAttributes, "input">>

// The global attributes, without the ones `HTMLTagToAttributes["input"]` replaces
type InputGlobals = Without<HTMLGlobals, keyof ExtensionOf<HTMLTagToAttributes, "input">>

// e.g. `checked`, and attributes added to only some types
type TypeSpecificAttribute
  = InputTypes.StandardInputTypeToAttributeNames[StandardInputType]
  | Exclude<{ [Type in keyof InputTypeToAttributes]: keyof InputTypeToAttributes[Type] }[keyof InputTypeToAttributes], keyof InputAttributeMap>

// The type-specific attributes that don't apply to `Type`
type AttributesNotFor<Type>
  = Exclude<
    TypeSpecificAttribute,
    | (Type extends StandardInputType ? InputTypes.StandardInputTypeToAttributeNames[Type] : never)
    | keyof ExtensionOf<InputTypeToAttributes, Type>
  >

// Every type has every attribute, as `never` where it doesn't apply, so `keyof` is the same for all of them
type InputTypeAttributes<Type extends InputType> = Override<
  & Omit<InputAttributeMap, "type" | AttributesNotFor<Type>>
  & { [Attribute in AttributesNotFor<Type>]?: never }
  & { type: Type },
  ExtensionOf<InputTypeToAttributes, Type>
>

/**
 * Input attributes, discriminated by `type`. Also returned by `ElementToAttributes<"input">`:
 *
 * ```ts
 * const checkbox: InputAttributes = { type: "checkbox", checked: true }
 * // @ts-expect-error `maxlength` doesn't apply to checkboxes
 * const invalid: InputAttributes = { type: "checkbox", maxlength: 10 }
 * ```
 *
 * Without `type`, every attribute for every type is allowed.
 * Every member has every attribute, as `never` where it doesn't apply, so `keyof InputAttributes` has them all.
 */
export type InputAttributes = InputGlobals & (
  | { [Type in InputType]: InputTypeAttributes<Type> }[InputType]
  | Omit<InputAttributeMap, "type"> & { type?: never }
)

//#endregion
