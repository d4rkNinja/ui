import { copyFile, mkdir, writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { build } from "vite"

import { GET } from "../app/artifact/source/route.ts"

const root = fileURLToPath(new URL(".", import.meta.url))
const app = resolve(root, "..")
const output = resolve(app, "build/pages")
const base = "/ui/"
process.chdir(app)

// Only adapt URLs in the site itself. The ZIP and copyable snippets must
// keep their original application-relative paths for consumers.
function pagesLink(path) {
  if (path === "/") return base
  if (path === "/artifact/source") return base + "artifact-source.zip"
  if (path.startsWith("/artifact#")) return base + "artifact/" + path.slice(9)
  if (path === "/components-page") return base + "components-page/"
  if (path.startsWith("/components-page#"))
    return base + "components-page/" + path.slice(16)
  if (path === "/classic") return "https://ui.shadcn.com/"
  if (path === "/docs/installation")
    return "https://ui.shadcn.com/docs/installation"
  throw new Error("Unmapped site link: " + path)
}

await build({
  root,
  base,
  configFile: false,
  publicDir: resolve(app, "public"),
  css: { postcss: { plugins: [] } },
  esbuild: { jsx: "automatic" },
  resolve: {
    alias: { "@": app },
    // Prefer the generated usage.ts over its Node generator usage.mjs.
    extensions: [".ts", ".tsx", ".mjs", ".js", ".mts", ".jsx", ".json"],
  },
  plugins: [
    {
      name: "pixelcn-pages",
      enforce: "pre",
      transform(source, id) {
        if (id.includes("node_modules")) return
        const isTs = id.endsWith(".ts") || id.endsWith(".tsx")
        if (!isTs) return
        // Only adapt URLs in the site itself. The ZIP and copyable snippets
        // must keep their original application-relative paths.
        let out = source
        if (source.startsWith('"use client"'))
          out = out.replace(/^"use client"/, "")
        if (id.endsWith(".tsx")) {
          out = out
            .replace(
              /href="(\/[^"]*)"/g,
              (_, path) => `href="${pagesLink(path)}"`
            )
            .replace(
              /href: "(\/artifact#[^"]*)"/g,
              (_, path) => `href: "${pagesLink(path)}"`
            )
        } else {
          // usage.ts strings are copyable examples for consumers: leave
          // application paths untouched, but still route real site links.
          out = out.replace(
            /href="(?:\/components-page(?:#[^"]*)?|\/artifact-source\.zip)"/g,
            () => `href="${base}components-page/"`
          )
        }
        return out.replaceAll(
          '"/avatars/shadcn.jpg"',
          `"${base}avatars/shadcn.jpg"`
        )
      },
    },
  ],
  build: {
    outDir: output,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: {
      input: [
        resolve(root, "index.html"),
        resolve(root, "artifact/index.html"),
        resolve(root, "components-page/index.html"),
      ],
      onwarn(warning, warn) {
        if (warning.code !== "MODULE_LEVEL_DIRECTIVE") warn(warning)
      },
    },
  },
})

for (const file of [
  "avatars/shadcn.jpg",
  "pixelcn-rings.webp",
  "pixelcn-rings-mobile.webp",
  "fonts/geist-400.ttf",
  "fonts/geist-500.ttf",
  "fonts/geist-600.ttf",
  "fonts/geist-mono-400.ttf",
]) {
  const dest = resolve(output, file)
  await mkdir(resolve(dest, ".."), { recursive: true })
  await copyFile(resolve(app, "public", file), dest)
}

const archive = await GET()
await writeFile(
  resolve(output, "artifact-source.zip"),
  new Uint8Array(await archive.arrayBuffer())
)
