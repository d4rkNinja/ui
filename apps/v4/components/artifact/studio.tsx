"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { ArrowDownToLine, Copy, Redo2, RotateCcw, Undo2 } from "lucide-react"

import { RecordsDemo } from "./advanced-data-spec"
import { catalogue, Sizing } from "./catalogue"
import { Button, Directory, Lever, Paper, Scale, Tick } from "./controls"
import { DevicePicker } from "./devices"
import { SegmentedMeasurement } from "./impressions"
import { FieldMark } from "./impressions-spec"
import { ReviewDesk } from "./interactions-spec"
import { usePreviewMotion, useSelectionMotion } from "./motion"
import { collectionNames, PreviewIndex } from "./showcase"
import { useStoredValue } from "./stored-theme"
import {
  defaults,
  formats,
  install,
  luminance,
  options,
  parseTheme,
  presets,
  ranges,
  type PaletteKey,
  type Theme,
} from "./theme"
import {
  activeTheme,
  appendTheme,
  library,
  readLibrary,
  readTheme,
  saveTheme,
  type History,
} from "./theme-storage"
import { WorkspaceDemo } from "./workspace-spec"

export function useThemeEditor() {
  const source = useStoredValue(activeTheme)
  const [edits, set] = useState<History & { source: string; error: string }>()
  // A different snapshot came from outside this editor. Its value starts
  // a fresh undo stack, even if another tab later restores the old value.
  if (edits && edits.source !== source) set(undefined)
  const saved = useMemo(() => readTheme(source), [source])
  const history = edits ?? { items: [saved], at: 0 }
  function commit(next: History) {
    if (history === next) return
    const source = JSON.stringify(next.items[next.at])
    const persisted = activeTheme.write(source)
    set({
      ...next,
      source,
      error: persisted
        ? ""
        : "Storage unavailable. Export your preset to keep changes.",
    })
  }
  return {
    theme: history.items[history.at],
    change(next: Theme) {
      commit(appendTheme(history, next))
    },
    error: edits?.error ?? "",
    undo: history.at
      ? () => commit({ ...history, at: history.at - 1 })
      : undefined,
    redo:
      history.at < history.items.length - 1
        ? () => commit({ ...history, at: history.at + 1 })
        : undefined,
  }
}
const labels = {
  primary: "Primary",
  secondary: "Secondary",
  accent: "Accent",
  paper: "Background",
  ink: "Foreground",
  fog: "Surface",
  stock: "Raised surface",
  border: "Border",
  green: "Success",
  red: "Error",
  warning: "Warning",
  focus: "Focus / info",
  thickness: "Border width",
  radius: "Corners",
  elevation: "Elevation",
  intensity: "Pattern %",
  density: "Screen dots",
  contrast: "Contrast %",
  body: "Body face",
  heading: "Headings",
  mono: "Metadata face",
  base: "Base size",
  scale: "Headings %",
  weight: "Body weight",
  bold: "Bold weight",
  tracking: "Tracking %",
  leading: "Leading %",
  metadata: "Metadata size",
  numbers: "Numerals",
  height: "Control height",
  padding: "Inline padding",
  vertical: "Block padding",
  gap: "Internal gap",
  layout: "Layout gap",
  icon: "Icon size",
  input: "Input width",
  card: "Card padding",
  nav: "Navigation",
  speed: "Speed %",
  enter: "Enter ms",
  exit: "Exit ms",
  easing: "Easing",
  text: "Text feedback",
  hover: "Hover ms",
  feedback: "Press %",
  reduced: "Reduce motion",
}
const groups = {
  Appearance: [
    "thickness",
    "radius",
    "elevation",
    "intensity",
    "density",
    "contrast",
  ],
  Typography: [
    "body",
    "heading",
    "mono",
    "base",
    "scale",
    "weight",
    "bold",
    "tracking",
    "leading",
    "metadata",
    "numbers",
  ],
  Dimensions: [
    "height",
    "padding",
    "vertical",
    "gap",
    "layout",
    "icon",
    "input",
    "card",
    "nav",
  ],
  Motion: [
    "speed",
    "enter",
    "exit",
    "easing",
    "text",
    "hover",
    "feedback",
    "reduced",
  ],
} as const
const densities = {
  Compact: Object.fromEntries(groups.Dimensions.map((k) => [k, defaults[k]])),
  Balanced: {
    height: 34,
    padding: 12,
    vertical: 4,
    gap: 8,
    layout: 16,
    icon: 16,
    input: 256,
    card: 16,
    nav: 38,
  },
  Comfortable: {
    height: 42,
    padding: 16,
    vertical: 8,
    gap: 12,
    layout: 24,
    icon: 18,
    input: 312,
    card: 24,
    nav: 48,
  },
}
function Setting({
  name,
  reset,
  children,
}: {
  name: keyof typeof labels
  reset: () => void
  children: ReactNode
}) {
  return (
    <div className="am-setting">
      <span id={"setting-" + name + "-label"}>{labels[name]}</span>
      {children}
      <button
        aria-label={"Reset " + labels[name]}
        title={"Reset " + labels[name]}
        onClick={reset}
      >
        <RotateCcw />
      </button>
    </div>
  )
}
export function Studio({
  editor,
  dark,
  initial,
}: {
  initial?: string
  editor: ReturnType<typeof useThemeEditor>
  dark: boolean
}) {
  const { theme: t, undo, redo } = editor
  const mode = dark ? "dark" : "light",
    colors = t[mode]
  const [name, rename] = useState("My edition"),
    [message, notify] = useState(""),
    [device, resize] = useState("Desktop"),
    [scene, select] = useState(initial ?? "Application"),
    [variant, choose] = useState(0),
    [format, output] =
      useState<keyof ReturnType<typeof formats>>("Theme preset")
  const [tab, open] = useState<keyof typeof groups | "Export">("Appearance")
  const tabs = useSelectionMotion(tab)
  const source = useStoredValue(library)
  const { saved, error, unreadable } = useMemo(
    () => readLibrary(source),
    [source]
  )
  const pendingImport = useRef(0)
  useEffect(
    () => () => {
      pendingImport.current++
    },
    [t]
  )
  function change(next: Theme) {
    notify("")
    editor.change(next)
  }
  function save(duplicate: boolean) {
    const { title, message } = saveTheme(name, t, duplicate)
    rename(title)
    notify(message)
  }
  const exports = tab === "Export" ? formats(t) : undefined,
    code = exports?.[format] ?? "",
    css = format.startsWith("CSS") || format.startsWith("Tailwind"),
    appUsage =
      'import "./artifact/artifact.css"\n\nexport default function App() {\n  return (\n    <div className="am" data-dark="true">\n      {/* content — omit data-dark for light */}\n    </div>\n  )\n}'
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      notify("Copied to clipboard")
    } catch {
      notify("Clipboard unavailable. Select the text to copy.")
    }
  }
  const preview = usePreviewMotion(scene + ":" + variant, device)
  const selected = catalogue.find((c) => c.name === scene)
  const [revision, restart] = useState(0)
  const [wide, widen] = useState(false)
  const kind = selected?.category
  const section =
    kind && collectionNames.some((n) => n === kind) ? kind : "Library"
  function loadScene(name: string) {
    select(name)
    choose(0)
    const item = catalogue.find((c) => c.name === name)
    const url = item
      ? "#studio/" + item.id
      : name === "Review desk"
        ? "#studio/review-desk"
        : "#studio"
    history.replaceState(null, "", url)
  }
  const ratios = [
    ["Text", colors.ink, colors.paper],
    ["Surface", colors.ink, colors.fog],
    ["Secondary", colors.ink, colors.secondary],
  ].filter(([, a, b]) => {
    const x = luminance(a),
      y = luminance(b)
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) < 4.5
  })
  return (
    <div className="am-studio" data-wide={wide}>
      <aside>
        <div className="am-row">
          <h1>Creator Studio</h1>
          <div className="am-group">
            <Button
              kind="icon"
              aria-label="Undo"
              disabled={!undo}
              onClick={() => {
                notify("")
                undo?.()
              }}
            >
              <Undo2 />
            </Button>
            <Button
              kind="icon"
              aria-label="Redo"
              disabled={!redo}
              onClick={() => {
                notify("")
                redo?.()
              }}
            >
              <Redo2 />
            </Button>
          </div>
        </div>
        <select
          aria-label="Load theme"
          value=""
          onChange={(e) => {
            const value = e.target.value
            const item = saved[Number(value)]
            if (!value) return
            if (presets[value]) {
              change(presets[value])
              rename(value.slice(5) + " edit")
            } else if (item) {
              change(item.theme)
              rename(item.name)
            } else notify("This saved theme is no longer available.")
          }}
        >
          <option value="" disabled>
            Presets & saved themes
          </option>
          <optgroup label="Editions">
            {Object.keys(presets).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </optgroup>
          {!!saved.length && (
            <optgroup label="On this device">
              {saved.map(({ name }, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        <div className="am-row">
          <input
            type="text"
            aria-label="Theme name"
            value={name}
            onChange={(e) => rename(e.target.value)}
          />
          <Button onClick={() => save(false)}>Save</Button>
          <Button
            kind="icon"
            aria-label="Duplicate theme"
            title="Duplicate theme"
            onClick={() => save(true)}
          >
            <Copy />
          </Button>
        </div>
        <div
          ref={tabs}
          className="am-tabs-studio"
          role="group"
          aria-label="Theme settings"
        >
          {([...Object.keys(groups), "Export"] as (typeof tab)[]).map((k) => (
            <button
              key={k}
              aria-pressed={k === tab}
              onClick={() => {
                open(k)
                notify("")
              }}
            >
              <span aria-hidden="true" data-selection="" />
              {k}
            </button>
          ))}
        </div>
        <div role="status">
          {editor.error && <span>{editor.error} </span>}
          {message && <span key={message}>{message}</span>}
          {!message && error && <span>{error}</span>}
          {!message && unreadable.length > 0 && (
            <span>Some saved themes could not be read.</span>
          )}
        </div>
        {tab === "Export" ? (
          <div className="am-stack">
            <Directory
              label="Export format"
              items={Object.keys(exports ?? {})}
              value={format}
              onValueChange={(v) => output(v as typeof format)}
            />
            <Paper label="Theme source" rows={10} readOnly value={code} />
            <div className="am-row">
              <Button onClick={() => copy(code)}>Copy</Button>
              <a
                download={
                  "artifact-" +
                  format.toLowerCase().replaceAll(" ", "-") +
                  (css ? ".css" : ".json")
                }
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(code)
                }
              >
                Download <ArrowDownToLine />
              </a>
            </div>
            <div className="am-install">
              <small>Install</small>
              <a href="/artifact/source">Download source (.zip) ↗</a>
              <p>
                Extract into your source directory. Install the dependencies and
                load Tailwind v4, artifact/artifact.css and your exported CSS in
                order. Wrap content in .am and set data-dark=&quot;true&quot;
                for night mode.
              </p>
              <pre aria-label="Install command">{install}</pre>
              <Button kind="quiet" onClick={() => copy(install)}>
                Copy install command
              </Button>
              <pre aria-label="Usage">{appUsage}</pre>
              <Button kind="quiet" onClick={() => copy(appUsage)}>
                Copy usage
              </Button>
            </div>
            <p>Import preset or token JSON to resume editing.</p>
          </div>
        ) : (
          <>
            {tab === "Appearance" && (
              <>
                <small>{mode} / Pigments</small>
                {ratios.length > 0 && (
                  <p role="alert">
                    Contrast below 4.5∶1 for{" "}
                    {ratios.map((r) => r[0]).join(", ")}
                  </p>
                )}
                {(Object.keys(colors) as PaletteKey[]).map((k) => {
                  function update(value: string) {
                    change({ ...t, [mode]: { ...colors, [k]: value } })
                  }
                  return (
                    <Setting
                      key={k}
                      name={k}
                      reset={() => update(defaults[mode][k])}
                    >
                      <span className="am-setting-color">
                        <input
                          type="color"
                          id={"setting-" + k}
                          aria-labelledby={"setting-" + k + "-label"}
                          value={colors[k]}
                          onChange={(e) => update(e.target.value)}
                        />
                        <code>{colors[k]}</code>
                      </span>
                    </Setting>
                  )
                })}
                <hr />
              </>
            )}
            {tab === "Dimensions" && (
              <div className="am-density-presets">
                <small id="density-presets-label">Density preset</small>
                <div
                  className="am-line"
                  role="group"
                  aria-labelledby="density-presets-label"
                >
                  {Object.entries(densities).map(([k, v]) => {
                    const active = groups.Dimensions.every(
                      (key) => t[key] === (v as Record<string, unknown>)[key]
                    )
                    return (
                      <button
                        key={k}
                        aria-pressed={active}
                        onClick={() => change({ ...t, ...v })}
                      >
                        {k}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
            {tab === "Motion" && <MotionSample />}
            {groups[tab].map((k) => {
              const id = "setting-" + k,
                value = t[k]
              function update(v: string | number | boolean) {
                change({ ...t, [k]: v })
              }
              const [min, max, step] = ranges[k as keyof typeof ranges] ?? []
              const choiceItems =
                typeof value === "string"
                  ? (options[k as keyof typeof options] as string[])
                  : []
              return (
                <Setting name={k} key={k} reset={() => update(defaults[k])}>
                  {typeof value === "boolean" ? (
                    <Lever
                      id={id}
                      checked={value}
                      aria-labelledby={id + "-label"}
                      onCheckedChange={(checked) => update(checked)}
                    />
                  ) : typeof value === "string" ? (
                    <Directory
                      label={labels[k]}
                      items={choiceItems}
                      value={value}
                      onValueChange={(next) => update(next)}
                    />
                  ) : (
                    <span className="am-setting-scale">
                      <Scale
                        label={labels[k]}
                        min={min}
                        max={max}
                        step={step}
                        unit=""
                        value={[value]}
                        onValueChange={([next]) => update(next)}
                      />
                      <output htmlFor={id}>{value}</output>
                    </span>
                  )}
                </Setting>
              )
            })}
          </>
        )}
        <hr />
        <div className="am-row">
          <label className="am-import">
            Import JSON
            <input
              type="file"
              accept=".json"
              className="am-sr"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                e.target.value = ""
                if (!file) return
                const request = ++pendingImport.current
                if (file.size > 100000) {
                  notify("Preset too large. Choose a file up to 100 KB.")
                  return
                }
                const snapshot = activeTheme.read()
                try {
                  const text = await file.text()
                  if (
                    request !== pendingImport.current ||
                    activeTheme.read() !== snapshot
                  )
                    return
                  const data = JSON.parse(text)
                  change(parseTheme(data))
                  notify("Imported preset")
                } catch {
                  if (request !== pendingImport.current) return
                  notify(
                    "Invalid preset. Choose a Pixelcn preset or token JSON."
                  )
                }
              }}
            />
          </label>
          <button
            onClick={() => {
              change(defaults)
              notify("Restored Carbon")
            }}
          >
            Reset theme
          </button>
        </div>
      </aside>
      <div className="am-workbench">
        <nav aria-label="Preview collections" className="am-px-switch">
          {[
            "Library",
            ...collectionNames.filter((k) =>
              catalogue.some((c) => c.category === k)
            ),
          ].map((k) => (
            <button
              key={k}
              aria-pressed={k === section}
              onClick={() => {
                if (k !== section)
                  loadScene(
                    k === "Library"
                      ? "Application"
                      : catalogue.find((c) => c.category === k)!.name
                  )
              }}
            >
              {k}
              {k !== "Library" && (
                <small>
                  {catalogue.filter((c) => c.category === k).length}
                </small>
              )}
            </button>
          ))}
          <button onClick={() => widen(!wide)} aria-pressed={wide}>
            {wide ? "Show editor" : "Hide editor"}
          </button>
        </nav>
        {section !== "Library" && (
          <PreviewIndex kind={section} active={scene} choose={loadScene} />
        )}
        <div className="am-row">
          <select
            aria-label="Preview scene"
            value={scene}
            onChange={(e) => {
              loadScene(e.target.value)
            }}
          >
            <optgroup label="Compositions">
              {[
                "Application",
                "Review desk",
                "Dashboard",
                "Register",
                "Controls",
                "Print desk",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </optgroup>
            {collectionNames.map((k) => (
              <optgroup label={k} key={k}>
                {catalogue
                  .filter((c) => c.category === k)
                  .map((c) => (
                    <option key={c.id}>{c.name}</option>
                  ))}
              </optgroup>
            ))}
            <optgroup label="Interactions">
              {catalogue
                .filter((c) => c.category === "Interactions")
                .map((c) => (
                  <option key={c.id}>{c.name}</option>
                ))}
            </optgroup>
            <optgroup label="Components">
              {catalogue
                .filter(
                  (c) =>
                    c.category !== "Interactions" &&
                    !collectionNames.some((k) => k === c.category)
                )
                .map((c) => c.name)
                .sort()
                .map((s) => (
                  <option key={s}>{s}</option>
                ))}
            </optgroup>
          </select>
          {selected && selected.variants.length > 1 && (
            <select
              aria-label="Preview variant"
              value={variant}
              onChange={(e) => choose(+e.target.value)}
            >
              {selected.variants.map(([label], i) => (
                <option value={i} key={label}>
                  {label}
                </option>
              ))}
            </select>
          )}
          <div className="am-px-tools">
            <DevicePicker value={device} set={resize} />
            {selected && (
              <>
                <Button
                  kind="icon"
                  aria-label="Restart preview"
                  title="Restart preview"
                  onClick={() => restart((r) => r + 1)}
                >
                  <RotateCcw />
                </Button>
                <a href={"#" + selected.id}>Usage ↗</a>
              </>
            )}
          </div>
        </div>
        <div
          ref={preview}
          data-kind={kind}
          className="am-preview"
          data-device={device}
        >
          <div className="am-row am-preview-label">
            <small>
              {scene} / {device}
            </small>
            <small>{mode} · 01</small>
          </div>
          {selected ? (
            <div
              className={"am-cell " + (selected.style ?? "")}
              key={scene + ":" + revision + ":" + variant}
            >
              {selected.variants[variant]?.[1]}
            </div>
          ) : scene === "Review desk" ? (
            <ReviewDesk />
          ) : scene === "Application" ? (
            <WorkspaceDemo />
          ) : scene === "Controls" ? (
            <Sizing />
          ) : scene === "Register" ? (
            <RecordsDemo />
          ) : scene === "Dashboard" ? (
            <div className="am-stack">
              <div className="am-studio-grid">
                {["Metric Card", "Chart", "Heatmap"].map((s) => (
                  <div key={s} className="am-cell">
                    {catalogue.find((c) => c.name === s)?.body}
                  </div>
                ))}
              </div>
              <RecordsDemo />
            </div>
          ) : (
            <div className="am-studio-grid">
              {[
                "Graphic Identity Card",
                "Technical Information Card",
                "Specimen Card",
              ].map((name) => (
                <div key={name} className="am-cell">
                  {catalogue.find((c) => c.name === name)?.body}
                </div>
              ))}
              <FieldMark />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function MotionSample() {
  const [high, set] = useState(false)
  return (
    <div className="am-motion-sample am-stack">
      <SegmentedMeasurement
        label="Test signal"
        value={high ? 90 : 20}
        unit="%"
      />
      <Button onClick={() => set(!high)}>
        {high ? "Lower signal" : "Raise signal"}
      </Button>
    </div>
  )
}
