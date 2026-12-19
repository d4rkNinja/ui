import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { gzipSync } from "node:zlib"

import { install } from "../../../components/artifact/theme"

// Snapshot the reusable library at build time, independent of deployment paths.
export const dynamic = "force-static"

const modules = [
  "index.ts",
  "theme.ts",
  "spec.ts",
  "motion.ts",
  "metrics.ts",
  "controls.tsx",
  "devices.tsx",
  "cards.tsx",
  "graphics.tsx",
  "data.tsx",
  "records.tsx",
  "surfaces.tsx",
  "forms.tsx",
  "documents.tsx",
  "layers.tsx",
  "plates.tsx",
  "advanced-data.tsx",
  "advanced-forms.tsx",
  "workspace.tsx",
  "file-explorer.tsx",
  "filter-bar.tsx",
  "expandable-screen.tsx",
  "productivity-spec.tsx",
  "impressions.tsx",
  "press.tsx",
  "press-spec.tsx",
  "insights.tsx",
  "insights-spec.tsx",
  "editions.tsx",
  "editions-spec.tsx",
  "schedule.tsx",
  "schedule-spec.tsx",
  "dispatch.tsx",
  "dispatch-spec.tsx",
  "interactions.tsx",
  "interactions-spec.tsx",
  "advanced-data-spec.tsx",
  "advanced-forms-spec.tsx",
  "documents-spec.tsx",
  "forms-spec.tsx",
  "layers-spec.tsx",
  "plates-spec.tsx",
  "workspace-spec.tsx",
  "impressions-spec.tsx",
]
const readme = `# Artifact components

See the [Pixel UI skill](https://github.com/d4rkNinja/ui/tree/main/skills/pixel-ui) for component choices and theme tokens.

Use a React 19 project with TypeScript and Tailwind CSS v4. Install the dependencies in your app.

    ${install}

1. Copy artifact/ into your source directory. Keep the spec files for examples that import sample data.
2. Merge public/avatars/ into your project's public/avatars/ directory. The portrait examples use /avatars/shadcn.jpg. Change the URL to use your own image.
3. Load Tailwind v4 with Preflight enabled, then the component styles and any exported theme. For a global stylesheet next to artifact/, the imports are

    @import "tailwindcss";
    @import "./artifact/artifact.css";
    @import "./theme.css";

Omit the last line to use the included defaults. For a custom theme, save the CSS variables or Tailwind v4 output from Creator Studio as theme.css. The default theme uses Geist and Geist Mono. To match the live site, install @fontsource/geist and @fontsource/geist-mono, then import @fontsource/geist/400.css, @fontsource/geist/500.css, @fontsource/geist/600.css and @fontsource/geist-mono/400.css in your entry file.

Paste a documentation example in a TSX file beside artifact/. If you already imported artifact.css globally, remove its duplicate import from the example. Or start with

    "use client"
    import { Button, Input } from "./artifact"

    export default function Example() {
      return (
        <div className="am" data-dark="false">
          <div className="am-line">
            <Input label="Title" defaultValue="Tidewatch" />
            <Button onClick={() => window.print()}>Print</Button>
          </div>
        </div>
      )
    }

Set data-dark="true" on the .am wrapper for night mode. Use data-size="small", "medium" or "large" to size a group together.
`

// Classic ZIP for this small, fixed set of ASCII paths. The default gzip stream
// carries the same raw DEFLATE payload and CRC-32 needed by a ZIP file record.
function archive(files: Map<string, Buffer>) {
  const contents: Buffer[] = []
  const directory: Buffer[] = []
  let offset = 0
  for (const [path, data] of files) {
    const name = Buffer.from(path)
    const gzip = gzipSync(data)
    const payload = gzip.subarray(10, -8)
    const header = Buffer.alloc(30)
    header.writeUInt32LE(0x04034b50, 0)
    header.writeUInt16LE(20, 4)
    header.writeUInt16LE(8, 8)
    header.writeUInt16LE(33, 12) // DOS epoch, 1980-01-01
    header.writeUInt32LE(gzip.readUInt32LE(gzip.length - 8), 14)
    header.writeUInt32LE(payload.length, 18)
    header.writeUInt32LE(data.length, 22)
    header.writeUInt16LE(name.length, 26)
    contents.push(header, name, payload)

    const record = Buffer.alloc(46)
    record.writeUInt32LE(0x02014b50, 0)
    record.writeUInt16LE(20, 4)
    header.copy(record, 6, 4)
    record.writeUInt32LE(offset, 42)
    directory.push(record, name)
    offset += header.length + name.length + payload.length
  }
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50, 0)
  end.writeUInt16LE(files.size, 8)
  end.writeUInt16LE(files.size, 10)
  end.writeUInt32LE(
    directory.reduce((size, b) => size + b.length, 0),
    12
  )
  end.writeUInt32LE(offset, 16)
  return Buffer.concat([...contents, ...directory, end])
}

export async function GET() {
  const root = join(process.cwd(), "components/artifact")
  const css = await readFile(join(root, "artifact.css"))
  const styles = Array.from(
    css.toString().matchAll(/@import\s+["']\.\/([\w-]+\.css)["']/g),
    (m) => m[1]
  )
  const files = new Map<string, Buffer>([
    ["README.md", Buffer.from(readme)],
    ["LICENSE.md", await readFile(join(process.cwd(), "../../LICENSE.md"))],
    [
      "public/avatars/shadcn.jpg",
      await readFile(join(process.cwd(), "public/avatars/shadcn.jpg")),
    ],
    ["artifact/artifact.css", css],
  ])
  const sources = await Promise.all(
    [...modules, ...styles].map(
      async (name) =>
        ["artifact/" + name, await readFile(join(root, name))] as const
    )
  )
  for (const [name, source] of sources) files.set(name, source)
  return new Response(new Uint8Array(archive(files)), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="artifact-source.zip"',
    },
  })
}
