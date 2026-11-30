export const indent = (text, indentation = "  ") => {
  return text
    .split("\n")
    .map(line => line ? indentation + line : indentation.trimEnd())
    .join("\n")
}

export const makeComment = text =>
`
/**
${indent(text, " * ")}
 */
`.trim()

export const makeCommaSeparatedBlock = entries =>
  entries.length
    ? `{\n${indent(entries.join(",\n"))}\n}`
    : "{}"

export const makeCommentedEntry = (comment, name, value, { optional = false } = {}) =>
`
${makeComment(comment)}
${JSON.stringify(name)}${optional ? "?" : ""}: ${value}
`.trim()

export const makeInterface = (name, entries) =>
  `export interface ${name} ${makeCommaSeparatedBlock(entries)}`

export const makeUnion = entries =>
  entries
    .map(entry => indent(`| ${entry}`))
    .join("\n")
