// Run with node --import tsx generate-reference.mjs from this directory.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import postcss from "postcss"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

import { catalogue } from "./catalogue.tsx"
import guidance, { accessibility } from "./guidance.mjs"
import { usage } from "./usage.ts"

const read = (file) => readFileSync(file, "utf8")
const out = "../../../../docs/system"
mkdirSync(out, { recursive: true })
const config = ts.getParsedCommandLineOfConfigFile(
  "tsconfig.artifact.json",
  {},
  ts.sys
)
const program = ts.createProgram(config.fileNames, config.options)
const checker = program.getTypeChecker()
const styles = []
for (const file of readdirSync(".").filter((n) => n.endsWith(".css"))) {
  postcss.parse(read(file)).walkRules((rule) => {
    let selector = rule.selector
    const conditions = []
    for (let p = rule.parent; p; p = p.parent) {
      if (p.type === "rule") selector = p.selector + " " + selector
      if (p.name === "media" || p.name === "container")
        conditions.push(p.params)
    }
    const body = rule.nodes
      .filter((n) => n.type === "decl")
      .map((n) => n.toString())
      .join(" ")
    if (body) styles.push({ selector, body, file, conditions })
  })
}

function describe(example) {
  const source = ts.createSourceFile(
    "example.tsx",
    example,
    ts.ScriptTarget.Latest,
    true
  )
  const result = new Map()
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement)) continue
    const name = statement.moduleSpecifier.text.split("/").pop()
    const file = program.getSourceFile(name + ".tsx")
    if (!file) continue
    const symbols = checker.getExportsOfModule(
      checker.getSymbolAtLocation(file)
    )
    for (const item of statement.importClause?.namedBindings?.elements ?? []) {
      if (!/^[A-Z]/.test(item.name.text) || item.isTypeOnly) continue
      let symbol = symbols.find(
        (s) => s.name === (item.propertyName ?? item.name).text
      )
      if (!symbol) continue
      if (symbol.flags & ts.SymbolFlags.Alias)
        symbol = checker.getAliasedSymbol(symbol)
      const node = symbol.valueDeclaration
      if (!node) continue
      const signature = checker.getTypeAtLocation(node).getCallSignatures()[0]
      if (!signature) continue
      const param = signature.getDeclaration().parameters[0]
      result.set(item.name.text, {
        file: name + ".tsx",
        api: param?.getText() ?? "No props",
        body: node.getText(),
      })
    }
  }
  return result
}
// Restrict state extraction to React's initial markup. Portals and later
// interaction states are covered separately by the CSS index and live guide.
function initialStates(markup) {
  const states = new Set()
  for (const [tag] of markup.matchAll(/<[a-z][^>]*>/g)) {
    for (const [, key] of tag.matchAll(
      / (disabled|readOnly|checked|required|multiple|selected)=""(?=\s|\/?>)/g
    ))
      states.add(key)
    for (const [, key, value] of tag.matchAll(
      / aria-(pressed|checked|expanded|invalid|disabled|busy|selected|current|haspopup|live)="([^"]+)"/g
    ))
      states.add(key + "=" + value)
  }
  return [...states].join(", ")
}

if (Object.keys(guidance).length !== catalogue.length)
  throw Error("Check guidance against the live catalogue")
const entries = catalogue.map(({ name, id, category, variants, summary }) => {
  const example = usage[name]
  if (!example) throw new Error("Missing example for " + name)
  const imports = describe(example)
  const bodies = Array.from(imports.values(), (v) => v.body).join(" ")
  const rendered = variants.map(([key, view]) => [
    key,
    renderToStaticMarkup(view),
  ])
  const classes = new Set(bodies.match(/am-[\w-]+/g))
  for (const [, html] of rendered) {
    for (const [, value] of html.matchAll(/ class="([^"]+)"/g)) {
      for (const cls of value.split(" "))
        if (cls.startsWith("am-")) classes.add(cls)
    }
  }
  for (const layout of ["am-stack", "am-line", "am-row", "am-wrap", "am-sr"])
    classes.delete(layout)
  const rules = styles.filter((r) =>
    r.selector.match(/am-[\w-]+/g)?.some((c) => classes.has(c))
  )
  const css = rules.map((r) => r.body).join(" ")
  const tokens = [...new Set(css.match(/--[\w-]+/g))].sort()
  const media = [...new Set(rules.flatMap((r) => r.conditions))].filter((q) =>
    /width|inline-size|pointer/.test(q)
  )
  const states = [
    ...new Set(
      rules
        .filter((r) => !r.selector.includes(","))
        .flatMap(
          (r) =>
            r.selector.match(
              /:(?:hover|focus-visible|focus-within|focus|active|disabled|checked|read-only)|\[(?:aria|data)-[\w-]+(?:=[^\]]+)?\]/g
            ) ?? []
        )
    ),
  ]
  const [use, avoid] = guidance[name]
  if (!use || !avoid || !accessibility(name, category))
    throw Error("Missing advice for " + name)
  const initial = rendered
    .map(([key, html]) => [key, initialStates(html)])
    .filter(([, states]) => states)
  const effects = [
    ...new Set(
      rules.flatMap(({ body }) =>
        [
          ...body.matchAll(/(?:animation|transition)(?:-[a-z-]+)?:\s*([^;]+)/g),
        ].flatMap(([, text]) => text.match(/--[\w-]+/g) ?? [])
      )
    ),
  ].sort()
  const api = [...imports]
    .map(
      ([key, v]) =>
        "**" +
        key +
        "** · [" +
        v.file +
        "](../../apps/v4/components/artifact/" +
        v.file +
        ")\n\n~~~tsx\n" +
        v.api +
        "\n~~~"
    )
    .join("\n\n")
  return `# ${name}

## Description

${summary}

## Examples

[Live example](http://localhost:4000/artifact#${id})

~~~tsx
${example.trim()}
~~~

### Example files

See [usage.ts](../../apps/v4/components/artifact/usage.ts) under “${name}” and the [catalogue](../../apps/v4/components/artifact/catalogue.tsx).

## Variants

${variants.map(([key]) => key).join(" · ")}

## States

${initial.length ? "Initial attributes by example, including nested controls\n\n" + initial.map(([key, attrs]) => "- **" + key + "** · " + attrs).join("\n") + "\n" : ""}
${states.length ? "Related selectors include " + states.map((s) => "`" + s + "`").join(", ") + "." : "See the live variants above for behavior."}

## Props

${api || "Local composition. See the example for its configuration."}

## Usage

### When to use

${use}

### When not to use

${avoid}

### Rules

${category} · Use the public configuration above and keep callbacks in the owning view.

### Content

Adapt the example labels and values to the task.

### Anti-slop

Use the shared theme and density. Avoid per-instance decorative borders.

### Limits

${media.length ? "Related conditions include " + media.map((m) => "`" + m + "`").join(", ") + "." : "Check wrapping at 320px and the containing panel width."} See [responsive rules](../../apps/v4/components/artifact/responsive.css).

## Accessibility

${accessibility(name, category)}

## Tokens

${tokens.join(", ") || "Inherited theme. No direct class tokens detected."}

Motion · ${effects.length ? "Related transition and animation variables include " + effects.join(", ") + "." : "No direct timing variables indexed. Check nested controls and script-driven feedback."} See [reduced motion and timing](../../apps/v4/components/artifact/MOTION.md).

## Related

Style sources · ${[...new Set(rules.map((r) => r.file))].join(", ") || "artifact.css"}
`
})
writeFileSync(
  out + "/catalogue.md",
  `# Pixelcn component reference

Generated from client examples, server-rendered initial markup, public TypeScript signatures, CSS and [usage guidance](../../apps/v4/components/artifact/guidance.mjs). Variants are live example names. Props include supporting components imported by the example. Selectors and tokens are a class-based index, including related rules and excluding dynamically assembled classes. Confirm behavior in the linked examples. Accessibility notes are usage guidance.

${catalogue.map((c) => "- [" + c.name + "](#" + c.id + ")").join("\n")}

${entries.join("\n")}`
)
console.log(entries.length, "entries")
