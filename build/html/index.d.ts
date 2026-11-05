export type ElementsTableData = {
  [element: string]: {
    specLink: string,
    description: string,
    specificAttributes: {
      [attribute: string]: {
        specLink: string
      }
    }
  }
}

export type AttributesTableData = {
  [attribute: string]: ReadonlyArray<
    import("../utils/language").ValueInfo & {
      description: string,
      typeDescription: string,
      elements: {
        global?: {
          specLink: string
        },
        "form-associated custom elements"?: {
          specLink: string
        },
        byName?: {
          [element: string]: {
            specLink: string
          }
        }
      }
    }
  >
}
