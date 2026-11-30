import { JSDOM } from "jsdom"
import { writeFile } from "node:fs/promises"

import { writeLanguage, writeJSON, makeAttributeEntries } from "../utils/language.mjs"
import { nodeToMarkdown } from "../utils/markdown.mjs"
import { getHTMLType, getKeywordsType } from "../utils/attributes.mjs"
import { makeComment, makeInterface, makeCommentedEntry } from "../utils/typescript.mjs"

const [htmlSpecIndices, htmlSpecInput] = await Promise.all([
  JSDOM.fromURL("https://html.spec.whatwg.org/multipage/indices.html"),
  JSDOM.fromURL("https://html.spec.whatwg.org/multipage/input.html")
])

/** @type { HTMLTableElement } */
const elementsTable   = htmlSpecIndices.window.document.querySelector("#elements-3 ~ table")
/** @type { HTMLTableElement } */
const attributesTable = htmlSpecIndices.window.document.querySelector("table#attributes-1")
// https://html.spec.whatwg.org/multipage/input.html#attr-input-type-keywords
/** @type { HTMLTableElement } */
const inputTypesTable = htmlSpecInput.window.document.querySelector("table#attr-input-type-keywords")
// https://html.spec.whatwg.org/multipage/input.html#concept-input-apply
/** @type { HTMLTableElement } */
const inputTypeAttributesTable = htmlSpecInput.window.document.querySelector("table#input-type-attr-summary")


/** @type { import("./index").ElementsTableData } */
const elementsTableData = Object.fromEntries(
  [...elementsTable.tBodies[0].rows]
    .flatMap(row => {
      const [
        element,
        description,
        contentCategories,
        parentContentCategories,
        childContentCategories,
        attributes,
        DOMInterface
      ] = row.cells

      const tags = [...element.querySelectorAll("code")]
        .map(code => code.textContent.trim())

      if (!tags.length) {
        console.warn(`skipping elements table row "${element.textContent.trim()}"`)
        return []
      }

      const specLink = element.querySelector("a").href

      const specificAttributes = Object.fromEntries(
        [...attributes.querySelectorAll("code")]
          .map(code => {
            const attribute = code.textContent.trim()
            const specLink = code.querySelector("a").href

            const key = attribute
            const value = {
              specLink
            }

            return [key, value]
          })
      )

      return tags
        .filter(tag => {
          if (tag === 'svg' || tag === 'math') {
            console.warn(`skipping elements table tag <${tag}>`)
            return false
          }

          return true
        })
        .map(tag => {
          const key = tag
          const value = {
            specLink,
            description: nodeToMarkdown(description),
            specificAttributes
          }

          return [key, value]
        })
    })
)

await writeJSON(new URL("../../built/data/html/elements-table.json", import.meta.url), elementsTableData)


/** @type { import("./index").AttributesTableData } */
const attributesTableData =
  [...attributesTable.tBodies[0].rows]
    .reduce((attributesTableData, row) => {
      const [
        _attribute,
        _elements,
        description,
        typeDescription
      ] = row.cells

      const attribute = _attribute.querySelector("code")?.textContent?.trim()
      if (!attribute) {
        console.warn(`skipping attributes table row "${_attribute.textContent.trim()}"`)
        return attributesTableData
      }

      const parenthesizedElements =
        [..._elements.childNodes]
          .reduce(({ depth, elements }, node) => {
            if (node instanceof htmlSpecIndices.window.Text) {
              if (node.textContent.includes("("))
                depth++
              else if (node.textContent.includes(")"))
                depth--
            }
            else if (
              depth > 0 &&
              node instanceof htmlSpecIndices.window.HTMLElement &&
              node.tagName === "CODE"
            ) {
              elements.add(node)
            }

            return { depth, elements }
          }, {
            depth: 0,
            elements: new Set()
          })
          .elements

      const elements =
        [..._elements.querySelectorAll("a")]
          .reduce((elements, a) => {
            if (a.parentElement.tagName !== "CODE") {
              if (a.textContent.trim() === "HTML elements") {
                elements.global = {
                  specLink: a.href
                }
                return elements
              }

              if (a.textContent.trim() === "form-associated custom elements") {
                elements["form-associated custom elements"] = {
                  specLink: a.href
                }
                return elements
              }

              console.log(`skipping attributes table "${attribute}" elements link "${a.textContent.trim()}"`)
              return elements
            }

            if (parenthesizedElements.has(a.parentElement)) {
              console.log(`skipping attributes table "${attribute}" parenthesized elements link "${a.textContent.trim()}"`)
              return elements
            }

            elements.byName ??= {}
            elements.byName[a.textContent.trim()] = {
              specLink: a.href
            }
            return elements
          }, {})

      attributesTableData[attribute] ??= []
      attributesTableData[attribute].push({
        description: nodeToMarkdown(description),
        // The footnote's asterisk says the rules are more complicated, which the spec link covers
        typeDescription: nodeToMarkdown(typeDescription).replace(/\*$/, ""),
        ...getHTMLType(attribute, typeDescription),
        elements
      })

      return attributesTableData
    }, {})

Object.assign(attributesTableData, {
  part: [
    {
      description: "Used to expose the element outside of the shadow tree to CSS with the `::part()` pseudo-element.",
      typeDescription: "[Set of space-separated tokens](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#set-of-space-separated-tokens)",
      type: "string",
      elements: {
        global: {
          specLink: "https://drafts.csswg.org/css-shadow-parts/#element-attrdef-html-global-part"
        }
      }
    }
  ],
  exportparts: [
    {
      description: "If the element is a shadow host, this is used to allow styling of parts from hosts inside the shadow tree by rules outside the shadow tree (as if they were elements in the same tree as the host, named by a part attribute).",
      typeDescription: "Comma-separated list of part mappings. Each part mapping is one of e.g. `innerIdent: outerIdent`, `ident` (shorthand), or `::fullyStyleablePseudoElement: outerIdent`",
      type: "string",
      elements: {
        global: {
          specLink: "https://drafts.csswg.org/css-shadow-parts/#element-attrdef-html-global-exportparts"
        }
      }
    }
  ]
})

await writeJSON(new URL("../../built/data/html/attributes-table.json", import.meta.url), attributesTableData)


/** @type { import("../utils/language").LanguageData } */
const mergedData = {
  globalAttributes: {},
  tagToAttributes: {}
}

Object.entries(elementsTableData).forEach(([element, elementInfo]) => {
  mergedData.tagToAttributes[element] = {
    specLink: elementInfo.specLink,
    description: elementInfo.description,
    specificAttributes: {}
  }
  Object.entries(elementInfo.specificAttributes).forEach(([attribute, attributeInfo]) => {
    // Event handlers are typed by `ElementToEventMap`
    if (attributeInfo.specLink.includes("#handler-")) return

    mergedData.tagToAttributes[element].specificAttributes[attribute] = {
      specLinks: [attributeInfo.specLink]
    }
  })
})
Object.entries(attributesTableData).forEach(([attribute, attributeInstances]) => {
  attributeInstances.forEach(({ elements, ...valueInfo }) => {
    if (elements.global) {
      mergedData.globalAttributes[attribute] = {
        ...valueInfo,
        specLink: elements.global.specLink
      }
    }

    Object.entries(elements.byName ?? {})
      .forEach(([element, elementAttributeInstance]) => {
        const previous = mergedData.tagToAttributes[element].specificAttributes[attribute]
        const specLinks = previous?.specLinks ?? []
        if (!specLinks.includes(elementAttributeInstance.specLink))
          specLinks.push(elementAttributeInstance.specLink)

        // An element can have several rows for an attribute, e.g. `<link title>`'s title and style sheet set name
        if (previous?.type && previous.type !== valueInfo.type)
          throw new Error(`attributes table rows of <${element} ${attribute}> have different types`)
        const description = [previous?.description, valueInfo.description].filter(Boolean).join("; ")

        mergedData.tagToAttributes[element].specificAttributes[attribute] = {
          specLinks,
          ...valueInfo,
          description
        }
      })
  })
})

// The elements table can give an element an attribute that the attributes table has no row for (e.g. `<form rel>`),
// which then takes the attribute's grammar from its other rows if they agree
Object.entries(mergedData.tagToAttributes).forEach(([element, elementInfo]) => {
  Object.entries(elementInfo.specificAttributes).forEach(([attribute, attributeInfo]) => {
    if (attributeInfo.type) return

    const [row, ...rows] = attributesTableData[attribute] ?? []
    if (!row || rows.some(other => other.type !== row.type || other.typeDescription !== row.typeDescription)) {
      console.warn(`typing <${element} ${attribute}> as a string, without a row in the attributes table`)
      attributeInfo.type = "string"
      return
    }

    console.warn(`typing <${element} ${attribute}> by the attributes table's other rows`)
    const { elements, ...valueInfo } = row
    Object.assign(attributeInfo, valueInfo)
  })
})

// https://html.spec.whatwg.org/multipage/custom-elements.html#form-associated-custom-element
mergedData.formAssociatedCustomElementAttributes = Object.fromEntries(
  Object.entries(attributesTableData).flatMap(([attribute, attributeInstances]) =>
    attributeInstances
      .filter(({ elements }) => elements["form-associated custom elements"])
      .map(({ elements, ...valueInfo }) => [attribute, {
        ...valueInfo,
        specLink: elements["form-associated custom elements"].specLink
      }])
  )
)


// e.g. "Radio Button" → { keyword: "radio", specLink: ".../input.html#radio-button-state-(type=radio)" }
const inputStates = new Map(
  [...inputTypesTable.tBodies[0].rows].map(({ cells: [keyword, state] }) => [
    state.textContent.trim(),
    {
      keyword: keyword.textContent.trim(),
      specLink: state.querySelector("a").href
    }
  ])
)

const inputAttributes = mergedData.tagToAttributes.input.specificAttributes
Object.assign(inputAttributes.type, getKeywordsType([...inputStates.values()].map(({ keyword }) => keyword)))

// Each column is a group of states, e.g. "Checkbox, Radio Button"
const inputTypeColumns = [...inputTypeAttributesTable.tHead.rows[0].cells].slice(1)
  .map(th => [...th.querySelectorAll("a")].map(a => {
    const state = inputStates.get(a.textContent.trim())
    if (!state) throw new Error(`unknown input state "${a.textContent.trim()}"`)
    return state.keyword
  }))

const inputContentAttributeRows = [...inputTypeAttributesTable.tBodies]
  .find(tbody => tbody.rows[0].textContent.trim() === "Content attributes")
  .rows

// Attributes missing from the table (e.g. `name` and `value`) apply to every type
;[...inputContentAttributeRows].slice(1).forEach(({ cells: [name, ...states] }) => {
  const attribute = name.textContent.trim()
  if (!inputAttributes[attribute]) {
    console.warn(`skipping input type attribute "${attribute}"`)
    return
  }

  const inputTypes = states.flatMap((cell, i) =>
    cell.classList.contains("yes") ? inputTypeColumns[i] : []
  )
  // Otherwise it would apply to every type
  if (!inputTypes.length)
    throw new Error(`input type attribute "${attribute}" applies to no type`)

  inputAttributes[attribute].inputTypes = inputTypes
})

await writeLanguage("html", "HTML", mergedData)

const FormAssociatedCustomElementAttributes = makeInterface("StandardFormAssociatedCustomElementAttributes",
  makeAttributeEntries(mergedData.formAssociatedCustomElementAttributes)
)

await writeFile(
  new URL("../../built/types/html/form-associated-custom-element.d.ts", import.meta.url),
  makeComment(
    "The attributes of [form-associated custom elements](https://html.spec.whatwg.org/multipage/custom-elements.html#form-associated-custom-element), beside the global ones"
  ) + "\n" + FormAssociatedCustomElementAttributes + "\n"
)

const InputTypeToAttributeNames = makeInterface("StandardInputTypeToAttributeNames",
  [...inputStates].map(([state, { keyword, specLink }]) => {
    const attributes = Object.entries(inputAttributes)
      .filter(([, attributeInfo]) => attributeInfo.inputTypes?.includes(keyword))
      .map(([attribute]) => JSON.stringify(attribute))

    return makeCommentedEntry(`${state} state\n\n**Spec**: ${specLink}`, keyword, attributes.join(" | ") || "never")
  })
)

await writeFile(
  new URL("../../built/types/html/input-types.d.ts", import.meta.url),
  makeComment(
    "The `<input>` content attributes that apply to each `type`, out of those that apply to only some types\n\n" +
    "**Spec**: https://html.spec.whatwg.org/multipage/input.html#concept-input-apply"
  ) + "\n" + InputTypeToAttributeNames + "\n"
)
