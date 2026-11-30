export const HTMLNamespace   = "http://www.w3.org/1999/xhtml"
export const SVGNamespace    = "http://www.w3.org/2000/svg"
export const MathMLNamespace = "http://www.w3.org/1998/Math/MathML"

export const HTMLTagNames   = Object.freeze(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","link","main","map","mark","menu","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","script","search","section","select","selectedcontent","slot","small","source","span","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr"])
export const SVGTagNames    = Object.freeze(["a","animate","animateMotion","animateTransform","circle","clipPath","defs","desc","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialGradient","rect","script","set","stop","style","svg","switch","symbol","text","textPath","title","tspan","use","view"])
export const MathMLTagNames = Object.freeze(["math","mtext","mi","mn","mo","mspace","ms","mrow","mfrac","msqrt","mroot","mstyle","merror","mpadded","mphantom","msub","msup","msubsup","munder","mover","munderover","mmultiscripts","mprescripts","mtable","mtr","mtd","a","maction","semantics","annotation","annotation-xml"])

// Later entries take precedence, so names shared with HTML (like `a`) resolve to HTML
const tagToNamespace = new Map([
  ...MathMLTagNames.map(name => [name, MathMLNamespace]),
  ...   SVGTagNames.map(name => [name,    SVGNamespace]),
  ...  HTMLTagNames.map(name => [name,   HTMLNamespace])
])

export const namespaceForTag = name =>
  tagToNamespace.get(name) ?? HTMLNamespace
