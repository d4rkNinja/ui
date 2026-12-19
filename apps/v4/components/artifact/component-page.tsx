"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  ChevronsLeft,
  Copy,
  Moon,
  MousePointerClick,
  PanelLeft,
  Search,
  Settings2,
  SquareCode,
  Sun,
  X,
} from "lucide-react"

import { catalogue, observeExample } from "./catalogue"
import { Button, Directory, Entry, type ControlSize } from "./controls"
import { DevicePicker } from "./devices"
import guidance, { accessibility } from "./guidance.mjs"
import { Sidebar } from "./surfaces"
import { install } from "./theme"
import { usage } from "./usage"

type Entry = (typeof catalogue)[number]

const byId = new Map(catalogue.map((c) => [c.id, c]))

function groupEntries(): { label: string; items: Entry[] }[] {
  const map = new Map<string, Entry[]>()
  for (const c of catalogue) {
    const list = map.get(c.category) ?? []
    list.push(c)
    map.set(c.category, list)
  }
  return [...map.entries()].map(([label, items]) => ({ label, items }))
}

const GROUPS = groupEntries()

const SECTIONS = [
  ["preview", "Preview"],
  ["when", "When to use"],
  ["when-not", "When not to use"],
  ["installation", "Installation"],
  ["usage", "Usage"],
  ["api", "API reference"],
  ["keyboard", "Keyboard"],
  ["accessibility", "Accessibility"],
  ["motion", "Motion"],
  ["responsive", "Responsive behavior"],
  ["performance", "Performance"],
  ["notes", "Notes for AI"],
  ["related", "Related"],
] as const

const DEFAULT_ID = "button"

function readHash(): string {
  if (typeof window === "undefined") return DEFAULT_ID
  const raw = window.location.hash.replace(/^#\/?/, "")
  const id = raw.split("/")[0]
  return byId.has(id) ? id : DEFAULT_ID
}

function sectionId(anchor: string) {
  return "cp-sec-" + anchor
}

function CopyButton({
  value,
  label,
  kind = "quiet",
}: {
  value: string
  label: string
  kind?: "quiet" | "solid" | "icon"
}) {
  const [done, setDone] = useState(false)
  return (
    <Button
      kind={kind}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          setDone(true)
          setTimeout(() => setDone(false), 1600)
        } catch {
          setDone(false)
        }
      }}
    >
      {done ? <Check /> : <Copy />}
      {kind !== "icon" ? label : null}
    </Button>
  )
}

/* Preview emptiness is measured, not guessed: a variant whose body has
   no visible box (portal-only trigger, collapsed demo) gets its cell
   flagged once in the browser so it can be presented properly. */
const BLANK_VARIANTS: Record<string, string[]> = {
  dialog: ["Preview"],
  popover: ["Icon"],
  sheet: ["Plate", "Index"],
  "hover-card": ["Research"],
  "expandable-screen": ["Expanded", "Compact"],
}
const SAVED_KEY = "pixelcn-components-saved"

/* Our Sidebar speaks plain item strings; the page maps names to ids. */
const idByName = new Map(catalogue.map((c) => [c.name, c.id]))
const variantCounts = Object.fromEntries(
  catalogue.map((c) => [c.name, c.variants.length])
)

function Detail({
  entry,
  dark,
  switchTheme,
  saved,
  onToggleSaved,
}: {
  entry: Entry
  dark: boolean
  switchTheme: () => void
  saved: boolean
  onToggleSaved: () => void
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview")
  const [cause, setCause] = useState<"when" | "when-not">("when")
  const [device, setDevice] = useState("Desktop")
  const [size, setSize] = useState<ControlSize>("medium")
  const [watch, setWatch] = useState(true)
  const stageRef = useRef<HTMLDivElement>(null)

  /* Follow-preview toggle: when on, scrolling the page back to the top
     also recenters the live stage. When off, the stage stays put. */
  useEffect(() => {
    if (!watch || tab !== "preview") return
    const stage = stageRef.current
    const main = stage?.closest(".cp-main") as HTMLElement | null
    if (!stage || !main) return
    const onScroll = () => {
      if (main.scrollTop < 8)
        stage.scrollIntoView({ block: "nearest", behavior: "smooth" })
    }
    main.addEventListener("scroll", onScroll, { passive: true })
    return () => main.removeEventListener("scroll", onScroll)
  }, [watch, tab, entry.id])

  const tips: string[] = guidance[entry.name] ?? []
  const when =
    tips[0] ??
    `Reach for ${entry.name} when the task matches its summary: ${entry.summary}`
  const whenNot =
    tips[1] ??
    `Avoid ${entry.name} when a plain element or a simpler pattern already covers the job.`
  const a11y =
    accessibility(entry.name, entry.category) ??
    "Give the control an accessible name, keep focus visible, and test keyboard-only operation."
  const code = usage[entry.name] ?? ""
  const installCmd = `npx shadcn@latest add @pixelcn/${entry.id}`

  return (
    <div className="cp-detail" key={entry.id}>
      <nav className="cp-crumb" aria-label="Breadcrumb">
        <span>Components</span>
        <ChevronRight aria-hidden />
        <span>{entry.category}</span>
        <ChevronRight aria-hidden />
        <span aria-current="page">{entry.name}</span>
      </nav>

      <header className="cp-head">
        <div>
          <h1>{entry.name}</h1>
          <p>{entry.summary}</p>
        </div>
        <div className="cp-head-actions">
          <span className="cp-install-chip">
            <code>$ {installCmd}</code>
            <CopyButton
              value={installCmd}
              label="Copy install command"
              kind="icon"
            />
          </span>
          <Button kind="quiet" aria-pressed={saved} onClick={onToggleSaved}>
            <Bookmark
              aria-hidden={saved ? undefined : true}
              fill={saved ? "currentColor" : "none"}
            />
            {saved ? "Saved" : "Save"}
          </Button>
          <a className="am-btn quiet" href={"/artifact#studio/" + entry.id}>
            Open in Studio <ArrowUpRight />
          </a>
        </div>
      </header>

      <section
        id={sectionId("preview")}
        className="cp-section"
        aria-label="Preview"
      >
        <div className="cp-stage-bar">
          <div className="cp-tabs" role="tablist" aria-label="Preview or code">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "preview"}
              onClick={() => setTab("preview")}
            >
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "code"}
              onClick={() => setTab("code")}
            >
              <SquareCode aria-hidden /> Code
            </button>
          </div>
          <div className="cp-stage-tools">
            <span className="cp-live">Live · keyboard ready</span>
            <DevicePicker value={device} set={setDevice} />
            <Directory
              label="Control size"
              items={["small controls", "medium controls", "large controls"]}
              value={size + " controls"}
              onValueChange={(v) =>
                setSize(v.replace(" controls", "") as ControlSize)
              }
            />
            <Button
              kind="icon"
              aria-label="Toggle theme"
              aria-pressed={dark}
              onClick={switchTheme}
            >
              {dark ? <Sun /> : <Moon />}
            </Button>
            <Button
              kind="icon"
              aria-pressed={watch}
              aria-label="Follow preview on scroll"
              title="Follow preview on scroll"
              onClick={() => setWatch((v) => !v)}
            >
              <Settings2 aria-hidden />
            </Button>
          </div>
        </div>

        {tab === "preview" ? (
          <div
            ref={stageRef}
            className="cp-stage am-proof"
            data-device={device}
            data-size={size}
          >
            {entry.category === "Overlays" ? (
              <p className="cp-preview-note">
                <MousePointerClick aria-hidden /> Click a trigger to open the
                surface — overlays render in a portal above this page, so the
                cell shows the trigger only.
              </p>
            ) : null}
            <div className="cp-grid">
              {entry.variants.map(([label, body]) => (
                <section
                  key={label}
                  data-kind={entry.category}
                  data-component={entry.id}
                  data-variant={label}
                >
                  <div
                    ref={observeExample}
                    className={"am-cell " + (entry.style ?? "")}
                    data-variant-body={label}
                    data-blank={
                      (BLANK_VARIANTS[entry.id] ?? []).includes(label)
                        ? "true"
                        : undefined
                    }
                  >
                    {body}
                    {(BLANK_VARIANTS[entry.id] ?? []).includes(label) ? (
                      <span className="cp-cell-note">
                        <MousePointerClick aria-hidden /> Opens above this
                        preview — press the trigger.
                      </span>
                    ) : null}
                  </div>
                  <div className="am-caption">{label}</div>
                </section>
              ))}
            </div>
          </div>
        ) : (
          <div className="cp-codepane">
            <div className="cp-codebar">
              <span>{entry.name.toLowerCase().replaceAll(" ", "-")}.tsx</span>
              <CopyButton value={code} label="Copy code" />
            </div>
            <pre tabIndex={0}>
              <code>
                {code ||
                  "// Example source is generated from the live variants."}
              </code>
            </pre>
          </div>
        )}
      </section>

      <section
        id={sectionId("when")}
        className="cp-section cp-copy"
        aria-label="When to use"
      >
        <h2>When to use</h2>
        <div
          className="cp-causes"
          role="tablist"
          aria-label="When to use or not use"
        >
          <button
            type="button"
            role="tab"
            aria-selected={cause === "when"}
            onClick={() => setCause("when")}
          >
            When to use
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={cause === "when-not"}
            onClick={() => setCause("when-not")}
          >
            When not to use
          </button>
        </div>
        <p>{cause === "when" ? when : whenNot}</p>
        {tips.length > 2 ? (
          <ul>
            {tips.slice(2).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : null}
        <p className="cp-muted">
          Category: {entry.category} · {entry.variants.length}{" "}
          {entry.variants.length === 1 ? "variant" : "variants"} · No.{" "}
          {String(entry.number).padStart(2, "0")}
        </p>
      </section>

      <section id={sectionId("when-not")} aria-hidden="true" hidden />

      <section
        id={sectionId("installation")}
        className="cp-section cp-copy"
        aria-label="Installation"
      >
        <h2>Installation</h2>
        <p>
          Add the component to a React 19 project with Tailwind v4, or copy the
          full Artifact source and place the folder beside your example.
        </p>
        <div className="cp-command">
          <code>{installCmd}</code>
          <CopyButton value={installCmd} label="Copy install command" />
        </div>
        <pre>
          <code>{install}</code>
        </pre>
        <p>
          <a href="/artifact/source">Download the Pixelcn source ↗</a> —
          extract the artifact folder and copy the bundled assets into public.
        </p>
      </section>

      <section
        id={sectionId("usage")}
        className="cp-section cp-copy"
        aria-label="Usage"
      >
        <h2>Usage</h2>
        <p>
          The snippet below is generated from the first live variant above, so
          what you copy is exactly what you see running.
        </p>
        <div className="cp-codepane">
          <div className="cp-codebar">
            <span>Example</span>
            <CopyButton value={code} label="Copy example" />
          </div>
          <pre tabIndex={0}>
            <code>{code}</code>
          </pre>
        </div>
      </section>

      <section
        id={sectionId("api")}
        className="cp-section cp-copy"
        aria-label="API reference"
      >
        <h2>API reference</h2>
        <p>
          <code>{entry.name}</code> accepts the props of its underlying
          primitive plus the Artifact control props (<code>kind</code>,{" "}
          <code>size</code>, <code>busy</code>). Keep labels on the component
          and let the primitive own focus, dismissal and keyboard handling.
        </p>
        <ul>
          <li>
            <code>kind</code> — visual treatment for actions (<code>solid</code>
            , <code>quiet</code>, <code>danger</code>, <code>icon</code>,{" "}
            <code>text</code>).
          </li>
          <li>
            <code>size</code> — <code>small</code>, <code>medium</code>{" "}
            (default) or <code>large</code>, inherited through{" "}
            <code>data-size</code>.
          </li>
          <li>
            <code>summary</code> — {entry.summary}
          </li>
        </ul>
      </section>

      <section
        id={sectionId("keyboard")}
        className="cp-section cp-copy"
        aria-label="Keyboard"
      >
        <h2>Keyboard</h2>
        <ul>
          <li>
            <kbd>Tab</kbd> moves through every interactive element in reading
            order; the focus ring is never removed.
          </li>
          <li>
            <kbd>Enter</kbd> / <kbd>Space</kbd> activates buttons, switches and
            tabs. Arrow keys move inside radio groups, sliders and menus.
          </li>
          <li>
            <kbd>Escape</kbd> closes overlays and returns focus to the trigger.
          </li>
          <li>
            <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> opens the component search.
          </li>
        </ul>
      </section>

      <section
        id={sectionId("accessibility")}
        className="cp-section cp-copy"
        aria-label="Accessibility"
      >
        <h2>Accessibility</h2>
        <p>{a11y}</p>
        <p>
          Reduced motion is respected from the OS setting and the{" "}
          <code>data-reduced-motion</code> theme toggle: travel and scale are
          removed while state changes stay instant.
        </p>
      </section>

      <section
        id={sectionId("motion")}
        className="cp-section cp-copy"
        aria-label="Motion"
      >
        <h2>Motion</h2>
        <p>
          Press feedback, panel travel and overlay morphs share one timing
          system (--motion, --ease). Motion never gates input: reversing midway
          continues from the current position, and high-frequency actions skip
          travel entirely.
        </p>
      </section>

      <section
        id={sectionId("responsive")}
        className="cp-section cp-copy"
        aria-label="Responsive behavior"
      >
        <h2>Responsive behavior</h2>
        <p>
          Use the device picker above to proof the component at phone, tablet
          and desktop widths. The rail collapses to icons, then to a sheet on
          small screens, without losing the active selection.
        </p>
      </section>

      <section
        id={sectionId("performance")}
        className="cp-section cp-copy"
        aria-label="Performance"
      >
        <h2>Performance</h2>
        <p>
          Only the selected component's variants render on this page, so proxy
          scrolling and off-screen variants never cost frames. Animations run on
          composited properties (transform, opacity) only.
        </p>
      </section>

      <section
        id={sectionId("notes")}
        className="cp-section cp-copy"
        aria-label="Notes for AI"
      >
        <h2>Notes for AI</h2>
        <p>
          For agents: render <code>{entry.name}</code> exactly as in the live
          preview. Do not wrap it in extra cards, do not rename its props, and
          keep its accessible name. The copyable example in Usage is the source
          of truth.
        </p>
        {tips.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </section>

      <section
        id={sectionId("related")}
        className="cp-section cp-copy"
        aria-label="Related"
      >
        <h2>Related</h2>
        <div className="cp-related">
          {catalogue
            .filter((c) => c.category === entry.category && c.id !== entry.id)
            .slice(0, 6)
            .map((c) => (
              <a key={c.id} href={"#" + c.id}>
                {c.name} <ArrowUpRight aria-hidden />
              </a>
            ))}
        </div>
        <p>
          <a href="/artifact#components">Browse all components ↗</a>
        </p>
      </section>
    </div>
  )
}

export function ComponentPage({
  dark,
  switchTheme,
  children,
}: {
  dark: boolean
  switchTheme: () => void
  children?: ReactNode
}) {
  /* Start on the default so SSR and the first client paint agree; the
     hash deep-link is applied in an effect below (no hydration mismatch). */
  const [id, setId] = useState<string>(DEFAULT_ID)
  const [query, setQuery] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)
  const [onThisPage, setOnThisPage] = useState("preview")
  const [compact, setCompact] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [savedIds, setSavedIds] = useState<string[]>([])
  const mainRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  /* Saved components persist locally; restore after first paint so server
     and client markup agree. */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_KEY)
      if (raw) {
        const parsed: unknown = JSON.parse(raw)
        if (Array.isArray(parsed))
          setSavedIds(parsed.filter((x): x is string => typeof x === "string"))
      }
    } catch {
      /* storage unavailable (private mode): saving stays in-memory */
    }
  }, [])

  const toggleSaved = useCallback((target: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(target)
        ? prev.filter((x) => x !== target)
        : [...prev, target]
      try {
        window.localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      } catch {
        /* ignore: the toggle still works for this session */
      }
      return next
    })
  }, [])

  /* ⌘K / Ctrl+K focuses the rail search from anywhere on the page. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        const input = searchRef.current
        if (!input) return
        e.preventDefault()
        if (window.innerWidth <= 760) setMobileOpen(true)
        input.focus()
        input.select()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const entry = byId.get(id) ?? catalogue[0]

  const pick = useCallback((next: string) => {
    if (!byId.has(next)) return
    setId(next)
    setMobileOpen(false)
    setOnThisPage("preview")
    if (window.location.hash !== "#" + next)
      history.replaceState(null, "", "#" + next)
    mainRef.current?.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    setId(readHash())
    const onHash = () => {
      const next = readHash()
      setId((cur) => (cur === next ? cur : next))
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  /* Keep the active rail item visible when the selection changes by
     hash, keyboard or search. */
  useEffect(() => {
    const btn = document.querySelector(
      '[data-sidebar-item="' + entry.name + '"]'
    ) as HTMLElement | null
    btn?.scrollIntoView({ block: "nearest" })
  }, [entry.id, entry.name, query])

  /* Scroll-spy for the "On this page" rail. */
  useEffect(() => {
    const root = mainRef.current
    if (!root) return
    const targets = SECTIONS.map(([anchor]) =>
      document.getElementById(sectionId(anchor))
    ).filter((el): el is HTMLElement => !!el)
    if (!targets.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const anchor = e.target.id.replace(/^cp-sec-/, "")
            setOnThisPage(anchor)
          }
        }
      },
      { root, rootMargin: "-20% 0px -70% 0px" }
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [entry.id])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const saved = new Set(savedIds)
    return GROUPS.map((g) => ({
      label: g.label,
      items: g.items.filter(
        (c) =>
          (!showSaved || saved.has(c.id)) &&
          (!q ||
            c.name.toLowerCase().includes(q) ||
            c.summary.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q))
      ),
    })).filter((g) => g.items.length)
  }, [query, showSaved, savedIds])

  const savedCount = savedIds.length
  const railBody = (
    <>
      <div
        className="am-entry"
        data-type="search"
        hidden={compact || undefined}
        ref={(el) => {
          searchRef.current = el?.querySelector("input") ?? null
        }}
      >
        <label htmlFor="cp-search">
          <small>Search components</small>
        </label>
        <span>
          <Search aria-hidden />
          <input
            id="cp-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or use case"
          />
          <kbd>⌘K</kbd>
        </span>
      </div>
      <div className="cp-rail-tools" aria-label="Saved">
        <button
          type="button"
          aria-label="Saved components"
          aria-pressed={showSaved}
          data-active={showSaved || undefined}
          title={
            showSaved
              ? "Show all components"
              : savedCount
                ? `Show ${savedCount} saved`
                : "No saved components yet — use Save on a component"
          }
          onClick={() => setShowSaved((v) => !v)}
        >
          <Bookmark aria-hidden /> <span>Saved</span>
          <small className="am-stamp id">{savedCount}</small>
        </button>
        <button
          type="button"
          aria-label="Toggle compact rail"
          aria-pressed={compact}
          title={compact ? "Expand rail" : "Collapse rail to icons"}
          onClick={() => setCompact((v) => !v)}
        >
          <Settings2 aria-hidden />
        </button>
      </div>
      {filtered.length ? (
        <Sidebar
          label="Components"
          // Grouped when expanded; flat when collapsed so the icon rail
          // stays visible and clickable (grouped disclosures collapse away).
          groups={
            compact
              ? undefined
              : filtered.map((g) => ({
                  label: g.label,
                  items: g.items.map((c) => c.name),
                }))
          }
          items={
            compact
              ? filtered.flatMap((g) => g.items.map((c) => c.name))
              : undefined
          }
          value={entry.name}
          counts={variantCounts}
          compact={compact}
          onCompactChange={setCompact}
          onChange={(name) => {
            const next = idByName.get(name)
            if (next) pick(next)
          }}
        />
      ) : (
        <p className="cp-empty">
          {showSaved && !query
            ? "Nothing saved yet — hit Save on a component and it lands here."
            : `No components match “${query}”.`}
          {(query || showSaved) && (
            <>
              {" "}
              <button
                type="button"
                className="cp-empty-clear"
                onClick={() => {
                  setQuery("")
                  setShowSaved(false)
                }}
              >
                Clear
              </button>
            </>
          )}
        </p>
      )}
    </>
  )

  return (
    <div className="cp" data-dark={dark || undefined}>
      <div className="cp-topbar">
        <Button
          kind="icon"
          aria-label="Open component navigation"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <PanelLeft aria-hidden />
        </Button>
        <span className="cp-brand">
          <svg viewBox="0 0 40 32" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="7" strokeLinecap="round">
              <path d="M4 27L14 5M15 27L25 5M26 27l4-9M36 5v.1" />
            </g>
          </svg>
          Pixelcn
        </span>
        <nav aria-label="Primary">
          <a href="/components-page" aria-current="page">
            Components
          </a>
          <a href="/artifact#components">Library</a>
          <a href="/artifact#studio">Creator Studio</a>
          <a href="/docs/installation">Docs</a>
        </nav>
        <span className="cp-topbar-spacer" />
        <Button kind="quiet" onClick={() => switchTheme()}>
          {dark ? <Sun /> : <Moon />} Appearance
        </Button>
        <a className="am-btn solid" href="/artifact/source">
          Get source
        </a>
      </div>

      <div className="cp-shell">
        <aside
          className="cp-rail"
          data-open={mobileOpen || undefined}
          data-compact={compact || undefined}
        >
          <div className="cp-rail-head">
            <span className="cp-rail-title">Components</span>
            <span className="cp-count">{catalogue.length}</span>
            <Button
              kind="icon"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
            >
              <X aria-hidden />
            </Button>
          </div>
          {railBody}
          {children ? <div className="cp-rail-foot">{children}</div> : null}
        </aside>
        {mobileOpen ? (
          <button
            type="button"
            className="cp-scrim"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
        ) : null}

        <div className="cp-main" ref={mainRef}>
          <Detail
            entry={entry}
            dark={dark}
            switchTheme={switchTheme}
            saved={savedIds.includes(entry.id)}
            onToggleSaved={() => toggleSaved(entry.id)}
          />
        </div>

        <aside className="cp-aside" aria-label="On this page">
          <h2>On this page</h2>
          <nav>
            {SECTIONS.map(([anchor, label]) => (
              <a
                key={anchor}
                href={"#" + entry.id}
                data-active={onThisPage === anchor || undefined}
                onClick={(e) => {
                  e.preventDefault()
                  setOnThisPage(anchor)
                  document
                    .getElementById(sectionId(anchor))
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="cp-aside-foot">
            <a href="/artifact/source">Download source ↗</a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                mainRef.current?.scrollTo({ top: 0, behavior: "smooth" })
              }}
            >
              Back to top ↑
            </a>
          </div>
          <div className="cp-rail-demo" aria-label="Workspace rail demo">
            <small>Our Sidebar</small>
            <p>
              This navigator is our Sidebar component — hit Components at the
              top to collapse labels into the icon rail.
            </p>
          </div>
        </aside>
      </div>

      <footer className="cp-footer">
        <span>Pixelcn</span>
        <a href="/artifact/source">Source ↗</a>
        <a href="/docs/installation">Docs ↗</a>
        <span className="cp-footer-spacer" />
        <ChevronsLeft aria-hidden />
        <span>
          {entry.name} · {entry.category} · {catalogue.length} components
        </span>
      </footer>
    </div>
  )
}
