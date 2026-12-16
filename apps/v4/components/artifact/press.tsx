"use client"

import {
  useId,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Download,
  GripVertical,
  Shuffle,
  Undo2,
} from "lucide-react"

import { Button, Entry } from "./controls"
import { useReorderMotion } from "./motion"

export type FieldSettings = {
  waves: number
  rise: number
  phase: number
  mode: "Peaks" | "Fold" | "Orbit"
}
const original: FieldSettings = {
  waves: 26,
  rise: 67,
  phase: 41,
  mode: "Peaks",
}
const variations: FieldSettings[] = [
  original,
  { waves: 19, rise: 85, phase: 70, mode: "Orbit" },
  { waves: 35, rise: 58, phase: 12, mode: "Fold" },
]
const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n))
export function ContourField({
  settings,
  label = "Contour study",
  onChange,
}: {
  settings: FieldSettings
  label?: string
  onChange?: (settings: FieldSettings) => void
}) {
  const { mode, rise, phase } = settings,
    waves = clamp(Math.round(settings.waves), 4, 56)
  function point(e: PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    onChange?.({
      ...settings,
      phase: clamp(Math.round(((e.clientX - r.left) * 100) / r.width)),
      rise: clamp(Math.round((1 - (e.clientY - r.top) / r.height) * 100)),
    })
  }
  return (
    <svg
      className="am-pr-field"
      data-editable={!!onChange}
      viewBox="0 0 600 360"
      role="img"
      aria-label={label}
      tabIndex={onChange ? 0 : undefined}
      aria-keyshortcuts={
        onChange ? "ArrowLeft ArrowRight ArrowUp ArrowDown" : undefined
      }
      onKeyDown={(event) => {
        if (!onChange || event.altKey || event.ctrlKey || event.metaKey) return
        const step = event.shiftKey ? 10 : 2
        const dx =
          event.key === "ArrowRight"
            ? step
            : event.key === "ArrowLeft"
              ? -step
              : 0
        const dy =
          event.key === "ArrowUp" ? step : event.key === "ArrowDown" ? -step : 0
        if (!dx && !dy) return
        event.preventDefault()
        onChange({
          ...settings,
          phase: clamp(phase + dx),
          rise: clamp(rise + dy),
        })
      }}
      onPointerDown={(e) => {
        if (onChange && e.isPrimary && e.button === 0) {
          e.currentTarget.setPointerCapture(e.pointerId)
          point(e)
        }
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e)
      }}
    >
      <rect width="600" height="360" fill="var(--paper)" />
      <circle
        cx={90 + phase * 4.2}
        cy={142 - rise * 0.78}
        r="47"
        fill="var(--coral)"
      />
      <g key={mode}>
        {Array.from({ length: waves }, (_, i) => {
          const v = i / (waves - 1)
          const points = Array.from({ length: 101 }, (_, j) => {
            const u = j / 100,
              x = u * 600
            const a = (u - 0.28 - phase * 0.003) * 8,
              b = (u - 0.65 + phase * 0.0015) * 9
            const y =
              mode === "Peaks"
                ? Math.exp(-a * a) * (0.82 + 0.16 * Math.sin(7 * v)) +
                  Math.exp(-b * b) * (0.59 + 0.2 * Math.cos(v * 5 + phase / 17))
                : mode === "Orbit"
                  ? Math.sin(7 * u + v * 5 + phase / 14) * 0.6 + 0.48
                  : Math.abs(Math.sin(6 * u - v * 3 + phase / 16))
            return (
              (j ? "L" : "M") +
              x +
              "," +
              (
                163 +
                175 * v -
                y * rise * 1.65 * Math.sin(Math.PI * u) * (0.95 - 0.6 * v)
              ).toFixed(2)
            )
          }).join("")
          return (
            <path
              key={i}
              d={points + "V360H0Z"}
              stroke="currentColor"
              strokeWidth={1.4 + v * 1.2}
              fill="var(--paper)"
            />
          )
        })}
      </g>
    </svg>
  )
}

export function PrintMixer({
  settings,
  onChange,
}: {
  settings: FieldSettings
  onChange: (settings: FieldSettings) => void
}) {
  return (
    <div className="am-stack am-pr-mixer">
      <div className="am-row">
        <strong>Surface</strong>
        <Button
          kind="icon"
          aria-label="Vary surface"
          onClick={() =>
            onChange({
              ...settings,
              phase: (settings.phase + 37) % 101,
              rise: 40 + ((settings.rise + 23) % 61),
            })
          }
        >
          <Shuffle />
        </Button>
      </div>
      <div className="am-pr-switch">
        {variations.map(({ mode }) => (
          <button
            type="button"
            key={mode}
            aria-pressed={settings.mode === mode}
            onClick={() => onChange({ ...settings, mode })}
          >
            {mode}
          </button>
        ))}
      </div>
      {(["waves", "rise", "phase"] as const).map((key) => (
        <label key={key}>
          <small>{key}</small>
          <input
            type="range"
            min={key === "waves" ? 4 : 0}
            max={key === "waves" ? 56 : 100}
            value={settings[key]}
            onChange={(e) => onChange({ ...settings, [key]: +e.target.value })}
          />
          <output>{settings[key]}</output>
        </label>
      ))}
    </div>
  )
}

export function CoverFlow({
  items,
  value,
  onChange,
  label = "Editions",
}: {
  items: readonly { name: string; cover: ReactNode }[]
  value: number
  onChange: (index: number) => void
  label?: string
}) {
  const start = useRef<number | null>(null)
  if (!items.length) return null
  const at = clamp(value, 0, items.length - 1)
  function move(d: number) {
    onChange((at + d + items.length) % items.length)
  }
  return (
    <section className="am-stack am-pr-covers" aria-label={label}>
      <div
        className="am-pr-rail"
        onPointerDown={(e) => {
          if (e.button === 0 && e.isPrimary) {
            start.current = e.clientX
            e.currentTarget.setPointerCapture(e.pointerId)
          }
        }}
        onPointerUp={(e) => {
          if (start.current === null) return
          const d = e.clientX - start.current
          start.current = null
          if (Math.abs(d) > 24) move(d > 0 ? -1 : 1)
          else {
            const r = e.currentTarget.getBoundingClientRect(),
              x = (e.clientX - r.left) / r.width
            if (x < 0.24 || x > 0.76) move(x < 0.24 ? -1 : 1)
          }
        }}
        onPointerCancel={() => (start.current = null)}
      >
        {items.map((item, i) => {
          const delta = (i - at + items.length) % items.length
          const slot = delta > items.length / 2 ? delta - items.length : delta
          if (Math.abs(slot) > 2) return null
          return (
            <div
              key={i}
              inert
              data-slot-index={slot}
              style={{
                zIndex: 4 - Math.abs(slot),
                transform:
                  "translateX(" +
                  slot * 74 +
                  "%) rotateY(" +
                  slot * -38 +
                  "deg) scale(" +
                  (1 - Math.abs(slot) * 0.18) +
                  ")",
              }}
            >
              {item.cover}
            </div>
          )
        })}
      </div>
      <div className="am-row">
        <Button
          kind="icon"
          aria-label="Previous cover"
          disabled={items.length < 2}
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </Button>
        <small aria-live="polite">
          {at + 1} / {items.length} · {items[at].name}
        </small>
        <Button
          kind="icon"
          aria-label="Next cover"
          disabled={items.length < 2}
          onClick={() => move(1)}
        >
          <ChevronRight />
        </Button>
      </div>
    </section>
  )
}

export function ReorderableList({
  items,
  onChange,
  label = "Print order",
}: {
  items: readonly { id: string; title: string }[]
  onChange: (ids: string[]) => void
  label?: string
}) {
  const root = useRef<HTMLOListElement>(null),
    capture = useReorderMotion(root, ":scope > li")
  const [active, set] = useState<string>(),
    [message, say] = useState("")
  function move(from: number, to: number, animate = true) {
    if (from < 0 || from === to || to < 0 || to >= items.length) return
    if (animate) capture()
    const ids = items.map((i) => i.id)
    ids.splice(to, 0, ...ids.splice(from, 1))
    onChange(ids)
    say(items[from].title + " moved to position " + (to + 1))
  }
  return (
    <>
      <ol className="am-pr-order" ref={root} aria-label={label}>
        {items.map(({ id, title }, i) => (
          <li
            key={id}
            data-motion-id={id}
            data-drag={active === id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", id)
              set(id)
            }}
            onDragOver={(e) => {
              if (active !== undefined) e.preventDefault()
            }}
            onDrop={(e) => {
              e.preventDefault()
              move(
                items.findIndex((it) => it.id === active),
                i
              )
              set(undefined)
            }}
            onDragEnd={() => set(undefined)}
          >
            <GripVertical />
            <small>{String(i + 1).padStart(2, "0")}</small>
            <span>{title}</span>
            <Button
              kind="icon"
              size="small"
              disabled={!i}
              aria-label={"Move " + title + " up"}
              onClick={(e) => move(i, i - 1, !!e.detail)}
            >
              <ArrowUp />
            </Button>
            <Button
              kind="icon"
              size="small"
              disabled={i === items.length - 1}
              aria-label={"Move " + title + " down"}
              onClick={(e) => move(i, i + 1, !!e.detail)}
            >
              <ArrowDown />
            </Button>
          </li>
        ))}
      </ol>
      <span className="am-sr" role="status">
        {message}
      </span>
    </>
  )
}

export type Mark = { strokes: string[]; initials: string }
function Ink({ mark }: { mark: Mark }) {
  return (
    <g
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
    >
      {mark.strokes.filter(Boolean).map((d, i) => (
        <path key={i} d={d} />
      ))}
      <text
        x="12"
        y="68"
        fill="currentColor"
        stroke="none"
        fontSize="42"
        fontFamily="serif"
        fontStyle="italic"
      >
        {mark.initials}
      </text>
    </g>
  )
}
export function SignaturePad({
  value,
  onChange,
}: {
  value: Mark
  onChange: (mark: Mark) => void
}) {
  const id = useId(),
    [path, draw] = useState("")
  function pos(e: PointerEvent<SVGSVGElement>) {
    const matrix = e.currentTarget.getScreenCTM()
    if (!matrix) return "0 0"
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      matrix.inverse()
    )
    return point.x.toFixed(1) + " " + point.y.toFixed(1)
  }
  return (
    <div className="am-stack am-pr-sign">
      <div className="am-row">
        <label htmlFor={id}>Draw or type initials</label>
        <Button
          kind="icon"
          aria-label="Undo stroke"
          disabled={!value.strokes.length}
          onClick={() =>
            onChange({ ...value, strokes: value.strokes.slice(0, -1) })
          }
        >
          <Undo2 />
        </Button>
      </div>
      <svg
        viewBox="0 0 320 100"
        role="img"
        aria-label="Signature pad"
        onPointerDown={(e) => {
          if (e.isPrimary && !e.button) {
            e.currentTarget.setPointerCapture(e.pointerId)
            draw("M" + pos(e) + "l0 .1")
          }
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            const p = pos(e)
            draw((d) => d + "L" + p)
          }
        }}
        onPointerUp={(e) => {
          if (path && e.currentTarget.hasPointerCapture(e.pointerId)) {
            onChange({ ...value, strokes: [...value.strokes, path] })
            draw("")
          }
        }}
        onPointerCancel={() => draw("")}
      >
        <path d="M10 78H310" stroke="var(--line)" strokeDasharray="4 4" />
        <Ink mark={{ ...value, strokes: [...value.strokes, path] }} />
      </svg>
      <div className="am-row">
        <input
          id={id}
          placeholder="Initials"
          maxLength={10}
          value={value.initials}
          onChange={(e) => onChange({ ...value, initials: e.target.value })}
        />
        <Button
          kind="quiet"
          onClick={() => onChange({ strokes: [], initials: "" })}
        >
          Clear
        </Button>
      </div>
    </div>
  )
}

export function EditionProof({
  title,
  settings,
  mark,
  onChange,
}: {
  title: string
  settings: FieldSettings
  mark: Mark
  onChange?: (s: FieldSettings) => void
}) {
  return (
    <div className="am-pr-proof">
      <div className="am-row">
        <b>{title || "Untitled"}</b>
        <small>FORM / {settings.mode}</small>
      </div>
      <ContourField settings={settings} onChange={onChange} />
      <div className="am-row">
        <small>
          PX — {settings.waves} / {settings.phase} / {settings.rise}
        </small>
        <svg viewBox="0 0 320 100" aria-label="Artist mark">
          <Ink mark={mark} />
        </svg>
      </div>
    </div>
  )
}

function escapeText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}
export function PressRoom() {
  const [settings, change] = useState(original),
    [title, name] = useState("Soundings"),
    [mark, sign] = useState<Mark>({ initials: "", strokes: [] }),
    [panel, open] = useState("Compose"),
    [saved, save] = useState<
      { title: string; settings: FieldSettings; mark: Mark }[]
    >([]),
    [status, say] = useState("")
  const root = useRef<HTMLDivElement>(null)
  function download() {
    const art = root.current!.querySelector<SVGSVGElement>(
      ".am-pr-proof .am-pr-field"
    )!
    const copy = art.cloneNode(true) as SVGSVGElement
    const style = getComputedStyle(art)
    copy.removeAttribute("class")
    const graphic = copy.innerHTML
      .replaceAll("var(--paper)", style.getPropertyValue("--paper").trim())
      .replaceAll("var(--coral)", style.getPropertyValue("--coral").trim())
    const ink = root.current!.querySelector(
      ".am-pr-proof .am-row:last-child svg"
    )!.innerHTML
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="960" viewBox="0 0 600 480" color="' +
      style.color +
      '"><rect width="600" height="480" fill="' +
      style.getPropertyValue("--paper").trim() +
      '"/><g font-family="sans-serif" fill="currentColor"><text x="16" y="43" font-size="27">' +
      escapeText(title || "Untitled") +
      '</text><text x="584" y="40" text-anchor="end">FORM / ' +
      settings.mode +
      '</text><text x="16" y="455">PX — ' +
      settings.waves +
      " / " +
      settings.phase +
      " / " +
      settings.rise +
      '</text></g><g transform="translate(0 60)">' +
      graphic +
      '</g><g transform="translate(433 423) scale(.48)">' +
      ink +
      "</g></svg>"
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
    a.download = "edition.svg"
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
    say("SVG exported")
  }
  return (
    <div className="am-pr-screen" ref={root}>
      <div className="am-row am-pr-top">
        <div className="am-flex">
          <i />
          <strong>Press room</strong>
        </div>
        <div className="am-flex">
          <Button
            size="small"
            kind="quiet"
            onClick={() => {
              save([{ title, settings, mark }, ...saved])
              say("Proof saved in this session")
            }}
          >
            Save proof
          </Button>
          <Button size="small" onClick={download}>
            <Download />
            SVG
          </Button>
        </div>
      </div>
      <div className="am-pr-split">
        <div className="am-pr-stage">
          <EditionProof
            settings={settings}
            title={title}
            mark={mark}
            onChange={change}
          />
          <small>Drag the field to change phase and rise</small>
        </div>
        <div className="am-stack">
          <div className="am-pr-switch">
            {["Compose", "Sign", "Saved"].map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={p === panel}
                onClick={() => {
                  open(p)
                  say("")
                }}
              >
                {p}
                {p === "Saved" ? " " + saved.length : ""}
              </button>
            ))}
          </div>
          <div key={panel} className="am-stack am-pr-tab">
            {panel === "Compose" ? (
              <>
                <Entry
                  label="Edition title"
                  maxLength={23}
                  value={title}
                  onChange={(e) => name(e.target.value)}
                />
                <PrintMixer settings={settings} onChange={change} />
              </>
            ) : panel === "Sign" ? (
              <SignaturePad value={mark} onChange={sign} />
            ) : saved.length ? (
              saved.map((proof, i) => (
                <button
                  className="am-row am-pr-thumb"
                  type="button"
                  key={i}
                  onClick={() => {
                    name(proof.title)
                    change(proof.settings)
                    sign(proof.mark)
                    open("Compose")
                    say("Restored saved proof")
                  }}
                >
                  <ContourField settings={proof.settings} />
                  {proof.title || "Untitled"}
                  <small>{i + 1}</small>
                </button>
              ))
            ) : (
              <p>Save a proof to compare editions during this session.</p>
            )}
          </div>
          <small role="status">{status}</small>
        </div>
      </div>
    </div>
  )
}
