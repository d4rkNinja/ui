// Exercise real catalogue examples in Node, including the markup shipped before hydration.
import assert from "node:assert/strict"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { catalogue, MotionExamples, Proofs, Sizing } from "./catalogue.tsx"
import { Showcase } from "./showcase.tsx"
import { Studio, useThemeEditor } from "./studio.tsx"
import { usage } from "./usage.ts"

function Preview({ name, dark }) {
  const editor = useThemeEditor()
  return createElement(Studio, { editor, initial: name, dark })
}

function render(component, props) {
  return renderToStaticMarkup(createElement(component, props))
}

const ids = new Set()
const samples = new Map()
for (const { name, id, category, variants } of catalogue) {
  assert.ok(id && !ids.has(id), "Duplicate or missing route for " + name)
  ids.add(id)
  const detail = render(Proofs, { id })
  assert.ok(
    detail.includes('href="#studio/' + id + '"'),
    "Missing Studio link for " + name
  )
  assert.match(detail, /Copy example/)
  assert.ok(detail.includes("Using " + name), name)
  if (category === "Blocks" || category === "Screens") {
    const showcase = render(Showcase, {
      kind: category,
      route: category.toLowerCase() + "/" + id,
    })
    assert.ok(showcase.includes('href="#studio/' + id + '"'), name)
    assert.match(showcase, /aria-current="true"/)
  }
  assert.ok(usage[name]?.includes("export default function Example"), name)
  assert.ok(variants.length, "No variant for " + name)
  for (const [label, view] of variants) {
    const key = name + "/" + label
    const html = renderToStaticMarkup(view)
    assert.ok(html.trim(), "Empty render for " + key)
    assert.doesNotMatch(
      html,
      /(?:width|height|aria-valuenow)="(?:NaN|Infinity)"/,
      key
    )
    assert.ok(!samples.has(key), "Duplicate example " + key)
    samples.set(key, html)
  }
}
assert.equal(Object.keys(usage).length, ids.size, "Stale component examples")

const compositions = [
  "Application",
  "Review desk",
  "Dashboard",
  "Register",
  "Controls",
  "Print desk",
]
const scenes = [...catalogue.map((c) => c.name), ...compositions]
for (const dark of [false, true]) {
  for (const name of scenes) {
    const preview = render(Preview, { name, dark }).split(
      'class="am-preview"'
    )[1]
    assert.ok(preview?.includes(name + " / Desktop"), name)
    assert.ok(preview.includes(dark ? "dark · 01" : "light · 01"), name)
    if (name === "Print desk") {
      for (const label of ["Tidewatch", "PILA", "P / 01"])
        assert.ok(preview.includes(label), label)
    }
  }
}
assert.ok(render(MotionExamples).includes("Switch"))
assert.ok(render(Sizing).includes("Search"))
console.log(
  "Rendered",
  scenes.length,
  "Studio scenes in both modes and checked live reference links."
)

const busy = samples
  .get("Button/Busy")
  .match(/<button [^>]*aria-busy="true"[^>]*>/)?.[0]
assert.match(busy, / disabled=""/)
assert.match(samples.get("Button/Disabled"), /<button [^>]* disabled=""/)
for (const size of ["small", "medium", "large"]) {
  assert.ok(samples.get("Button/Sizes").includes('data-size="' + size + '"'))
}
const invalid = samples.get("Input/Error")
assert.match(invalid, /aria-invalid="true"/)
const description = invalid.match(/aria-describedby="([^"]+)"/)?.[1]
assert.ok(description && invalid.includes('id="' + description + '"'))
assert.match(invalid, /role="alert"/)
const locked = samples.get("Input/Locked")
assert.match(locked, /<input [^>]*readOnly=""/)
assert.match(locked, /<input [^>]*disabled=""/)
const contact = samples.get("Input/Contact")
assert.match(contact, /aria-label="Show password"/)
for (const [, id] of contact.matchAll(/<input [^>]*id="([^"]+)"/g)) {
  assert.ok(contact.includes('for="' + id + '"'), "Input must have a label")
}
for (const type of ["Label", "Icon"]) {
  const trigger = samples.get("Dropdown Menu/" + type)
  assert.match(trigger, /aria-haspopup="menu"/)
  assert.match(trigger, /aria-expanded="false"/)
  if (type === "Icon") assert.match(trigger, /aria-label="More options"/)
}
console.log(
  "Rendered",
  samples.size,
  "variants across",
  ids.size,
  "catalogue routes. Control markup checks passed."
)
