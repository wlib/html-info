// `boolean` is only for HTML boolean attributes, `keywords` are an enumerated attribute's (or a number's) keywords,
// and `open` means other values are valid too
export type ValueInfo = {
  description?: string,
  typeDescription?: string,
  type: string,
  keywords?: Array<string>,
  open?: true,
  boolean?: true,
  deprecated?: true
}

// Attributes defined in one place, like global ones
export type AttributesData = {
  [attribute: string]: ValueInfo & {
    specLink: string
  }
}

export type LanguageData = {
  globalAttributes: AttributesData,
  tagToAttributes: {
    [element: string]: {
      specLink: string,
      description?: string,
      specificAttributes: {
        [attribute: string]: ValueInfo & {
          specLinks: Array<string>,
          // The `<input type>` keywords the attribute applies to, if not every one
          inputTypes?: Array<string>
        }
      }
    }
  },
  // HTML's, e.g. `disabled` and `form`
  formAssociatedCustomElementAttributes?: AttributesData
}
