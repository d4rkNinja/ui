import assert from "node:assert/strict"
import { registryItemSchema } from "shadcn/schema"
import { compile } from "tailwindcss"

import {
  defaults,
  formats,
  luminance,
  options,
  parseTheme,
  presets,
  ranges,
  spacingTokens,
  themeCSS,
  variables,
} from "./theme.ts"

// Check text against the actual default surfaces exported by Creator Studio.
for (const dark of [false, true]) {
  const colors = variables(defaults, dark)
  const contrast = (a, b) => {
    const x = luminance(colors[a]) + 0.05
    const y = luminance(colors[b]) + 0.05
    return Math.max(x, y) / Math.min(x, y)
  }
  for (const background of ["paper", "fog", "stock"]) {
    for (const text of ["ink", "red", "green", "warning", "focus"]) {
      assert.ok(
        contrast(text, background) >= 4.5,
        [dark ? "dark" : "light", text, background].join(" ")
      )
    }
  }
  for (const fill of ["accent", "primary"]) {
    assert.ok(contrast("on-" + fill, fill) >= 4.5, fill)
  }
}

for (const gap of [4, 8, 12]) {
  for (const layout of [12, 16, 20, 24, 28]) {
    const spacing = spacingTokens({ ...defaults, gap, layout })
    for (const [name, value] of Object.entries(spacing)) {
      assert.equal(parseFloat(value) % 4, 0, name)
    }
    const size = (name) => parseFloat(spacing[name])
    assert.ok(size("gap-label") <= size("gap-related"))
    assert.ok(size("gap-related") < size("gap-fields"))
    assert.ok(size("gap-fields") < size("gap-group"))
    assert.ok(size("gap-group") < size("gap-section"))
    assert.ok(size("inset-nested") < size("card-pad"))
    assert.equal(size("tree-indent"), size("gap-fields"))
  }
}
const legacy = parseTheme({
  ...defaults,
  gap: 6,
  padding: 11,
  vertical: 2,
  card: 18,
})
assert.deepEqual(
  [legacy.gap, legacy.padding, legacy.vertical, legacy.card],
  [8, 12, 4, 20]
)

// Zero must reach the standalone library and every Studio export. Odd
// values preserve half-pixel control corners without rounding up.
for (const radius of [0, 1, defaults.radius, 21, ranges.radius[1]]) {
  const theme = parseTheme({ ...defaults, radius })
  const files = formats(theme)
  const tokens = JSON.parse(files["Design tokens"])
  const shadcn = JSON.parse(files.shadcn)
  const sheet = radius + "px"
  const control = radius / 2 + "px"
  for (const mode of ["light", "dark"]) {
    assert.equal(tokens[mode]["sheet-radius"], sheet)
    assert.equal(tokens[mode]["control-radius"], control)
    assert.equal(shadcn.cssVars[mode].radius, control)
  }
  for (const css of [files["CSS variables"], files["Tailwind v4"]]) {
    const declarations = css.replaceAll(/\s/g, "")
    assert.ok(declarations.includes("--sheet-radius:" + sheet))
    assert.ok(declarations.includes("--control-radius:" + control))
  }
}

for (const t of Object.values(presets)) {
  const files = formats(t)
  assert.deepEqual(parseTheme(JSON.parse(files["Theme preset"])), t)
  const tokens = JSON.parse(files["Design tokens"])
  assert.deepEqual(parseTheme(tokens.preset), t)
  assert.deepEqual(parseTheme(tokens), t)
  for (const mode of ["light", "dark"]) {
    for (const [name, value] of Object.entries(tokens[mode])) {
      assert.doesNotMatch(value, /NaN|undefined/, name)
      for (const [, ref] of value.matchAll(/var\(--([\w-]+)/g)) {
        assert.ok(Object.hasOwn(tokens[mode], ref), name + " references " + ref)
      }
    }
  }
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
