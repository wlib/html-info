await Promise.all([
  import("./aria/index.mjs"),
  import("./html/index.mjs")
])
// These read HTML's data, for the attributes they share with it
await Promise.all([
  import("./svg/index.mjs"),
  import("./mathml/index.mjs")
])
// Reads the data written above
await import("./runtime.mjs")
