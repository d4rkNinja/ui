import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { isAbsolute } from "node:path"
import { fileURLToPath } from "node:url"
import { build } from "vite"

const root = fileURLToPath(new URL(".", import.meta.url))
const source = (name) => readFileSync(new URL(name, import.meta.url), "utf8")
const names = [
  ...source("spec.ts")
    .split("componentNames =")[1]
    .split("]")[0]
    .matchAll(/"([^"]+)"/g),
].map((m) => m[1].replaceAll(" ", ""))
assert.equal(new Set(names).size, 65)
const tokens = source("tokens.css")
for (const file of readdirSync(root).filter(
  (n) => n.endsWith(".css") && n !== "tokens.css"
)) {
  const css = source(file).replace(/@(container|media)[^{]+\{/g, "")
  assert.doesNotMatch(css, /#[a-f\d]{3,8}\b|\d(?:px|rem|ms)\b/i, file)
  assert.doesNotMatch(
    css,
    /transition(?:-property)?\s*:\s*all\b|will-change\s*:\s*(?!\s*auto\b)\S|cubic-bezier\(/i,
    file
  )
  for (const [, name] of css.matchAll(/var\((--[\w-]+)/g)) {
    if (
      !/^--(radix-|transform-origin$|available-|anchor-|font-|tone$)/.test(name)
    )
      assert.ok(
        tokens.includes(name + ":") || css.includes(name + ":"),
        file + " missing " + name
      )
  }
}
const result = await build({
  root,
  configFile: false,
  publicDir: false,
  // Preserve the client directive once at the bundle boundary.
  plugins: [
    {
      name: "artifact-client",
      enforce: "pre",
      transform(code, id) {
        if (id.endsWith(".tsx") || id.endsWith("index.ts"))
          return code.replace(/^"use client"/, "")
      },
    },
  ],
  build: {
    outDir: "../../build/artifact",
    emptyOutDir: true,
    lib: {
      entry: root + "index.ts",
      formats: ["es"],
      fileName: () => "artifact.mjs",
      cssFileName: "artifact",
    },
    rollupOptions: {
      external: (id) =>
        !id.startsWith(".") && !isAbsolute(id) && !id.startsWith("\0"),
      output: { banner: '"use client";' },
    },
  },
})
const entry = [result]
  .flat()
  .flatMap((b) => b.output)
  .find((o) => o.isEntry)
for (const name of names)
  assert.ok(entry.exports.includes(name), "Missing export " + name)
const usage = source("usage.ts")
const allNames = Array.from(usage.matchAll(/^  (?:"([^"]+)"|(\w+)):/gm), (m) =>
  (m[1] ?? m[2]).replaceAll(" ", "")
)
assert.equal(new Set(allNames).size, 174)
for (const name of allNames)
  assert.ok(entry.exports.includes(name), "Missing export " + name)
console.log(allNames.length, "public components and CSS tokens verified")
