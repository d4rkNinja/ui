import assert from "node:assert/strict"
import { registryItemSchema } from "shadcn/schema"
import { compile } from "tailwindcss"

import {
  defaults,
  formats,
  options,
  parseTheme,
  presets,
  ranges,
  themeCSS,
  variables,
} from "./theme.ts"

for (const t of Object.values(presets)) {
  const files = formats(t)
  assert.deepEqual(parseTheme(JSON.parse(files["Theme preset"])), t)
  const tokens = JSON.parse(files["Design tokens"])
  assert.deepEqual(parseTheme(tokens.preset), t)
  const mapped = registryItemSchema.parse(JSON.parse(files.shadcn))
  for (const dark of [true, false]) {
    const mode = dark ? "dark" : "light"
    assert.deepEqual(tokens[mode], variables(t, dark))
    assert.equal(mapped.cssVars[mode].primary, t[mode].primary)
  }
  const tw = await compile(files["Tailwind v4"] + "\n@tailwind utilities;")
  assert.match(tw.build(["bg-primary"]), /background-color: var\(--primary\)/)
}
for (const [key, list] of Object.entries({
  ...ranges,
  ...options,
  text: [false],
  reduced: [true],
})) {
  for (const value of list.slice(0, 2)) {
    const next = parseTheme({ ...defaults, [key]: value })
    if (value !== defaults[key])
      assert.notEqual(themeCSS(next), themeCSS(defaults), key)
  }
}
for (const mode of ["light", "dark"]) {
  for (const key of Object.keys(defaults[mode])) {
    const t = parseTheme({
      ...defaults,
      [mode]: { ...defaults[mode], [key]: "#623ef9" },
    })
    assert.notEqual(themeCSS(t), themeCSS(defaults), key)
  }
}
for (const invalid of [
  null,
  {},
  { ...defaults, base: -1 },
  { ...defaults, light: { ...defaults.light, ink: "red;}" } },
  { ...defaults, mono: "</style>" },
]) {
  assert.throws(() => parseTheme(invalid))
}
console.log(
  "Theme controls, preset validation, Tailwind compilation and shadcn schemas passed"
)
