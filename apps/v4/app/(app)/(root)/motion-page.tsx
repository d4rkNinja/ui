"use client"

import * as React from "react"
import { toast } from "sonner"
import { ArrowDown, ArrowRight, ArrowUpRight, ArrowRightLeft, MousePointerClick, Menu, X, Moon, Sun, RotateCcw, ChevronDown } from "lucide-react"

import { ContourField, type FieldSettings } from "@/components/artifact/press"
import { ActionMenu, Overlay } from "@/components/artifact/surfaces"
import { Sheet, Sonner, notify } from "@/components/artifact/layers"
import { Button, Lever, Scale, Segments } from "@/components/artifact/controls"

import { SegmentedMeasurement } from "@/components/artifact/impressions"
import { useColorMode, useStoredTheme } from "@/components/artifact/stored-theme"
import { spacingTokens, themeCSS, variables, type Theme } from "@/components/artifact/theme"

import "@/components/pixelcn-fonts.css"
import "@/components/artifact/artifact.css"
import { InkRings } from "./ink-rings"
import "./motion.css"

const EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)"

function installReferenceReveals(root: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  const animations = new Map<Element, Animation>()
  let active = true
  const elements = [...root.querySelectorAll("[data-reveal]")]
  const finish = (element: Element) => {
    ;(element as HTMLElement).dataset.revealPlayed = "true"
    animations.get(element)?.cancel()
    animations.delete(element)
  }
  const observer =
    typeof IntersectionObserver === "function"
      ? new IntersectionObserver(
          (entries) => {
            if (!active) return
            for (const entry of entries) {
              if (!entry.isIntersecting) continue
              const element = entry.target
              observer?.unobserve(element)
              ;(element as HTMLElement).dataset.revealPlayed = "true"
              if (
                reduced.matches ||
                document.visibilityState === "hidden" ||
                entry.boundingClientRect.bottom <= 0
              )
                finish(element)
              else animations.get(element)?.play()
            }
          },
          { threshold: 0, rootMargin: "0px 0px 96px 0px" }
        )
      : undefined
  const stop = () => {
    observer?.disconnect()
    elements.forEach(finish)
  }
  const onPreference = () => {
    if (reduced.matches) stop()
  }
  reduced.addEventListener("change", onPreference)
  for (const element of elements) {
    if ((element as HTMLElement).dataset.revealPlayed === "true") continue
    const rect = element.getBoundingClientRect()
    if (
      reduced.matches ||
      !observer ||
      !element.animate ||
      rect.top < window.innerHeight ||
      document.visibilityState === "hidden"
    ) {
      finish(element)
      continue
    }
    const type = (element as HTMLElement).dataset.reveal
    const transform =
      type === "media"
        ? "scale(0.98)"
        : type === "slide"
          ? "translateX(-12px)"
          : "translateY(12px)"
    const animation = element.animate(
      [
        { opacity: 0, transform },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: EASE, fill: "backwards" }
    )
    animation.pause()
    animation.onfinish = () => finish(element)
    animations.set(element, animation)
    observer.observe(element)
  }
  return () => {
    active = false
    observer?.disconnect()
    for (const animation of animations.values()) {
      animation.onfinish = null
      animation.cancel()
    }
    animations.clear()
    reduced.removeEventListener("change", onPreference)
  }
}

function MenuDemo() {
  const [sort, setSort] = React.useState("Date added")
  return (
    <div className="am">
      <ActionMenu
        label="Sort by"
        trigger={<Button>{sort}<ChevronDown /></Button>}
        options={{
          "Date added": () => setSort("Date added"),
          "Name": () => setSort("Name"),
          "Last edited": () => setSort("Last edited"),
        }}
      />
    </div>
  )
}

function SheetDemo() {
  const [archived, setArchived] = React.useState(false)
  return (
    <div className="am">
      <Sheet title="Filters" trigger={<Button>Open filters</Button>}>
        <label><Lever checked={archived} onCheckedChange={setArchived} /> Include archived editions</label>
      </Sheet>
    </div>
  )
}

function ToastDemo() {
  const id = React.useId()
  const add = () => notify(id, "Changes saved", "success")
  const clear = () => {
    for (const item of toast.getToasts()) {
      if ("toasterId" in item && item.toasterId === id) toast.dismiss(item.id)
    }
  }
  return (
    <div className="am am-flex">
      <Button onClick={add}>Show toast</Button>
      <Button kind="quiet" onClick={clear}>Clear all</Button>
      <Sonner id={id} />
    </div>
  )
}

type Placement = "bottom" | "top" | "left" | "right" | "context"

function PlacementDemo() {
  const [placement, setPlacement] = React.useState<Placement>("bottom")
  const [cycle, setCycle] = React.useState(0)
  const options: Placement[] = ["bottom", "top", "left", "right", "context"]
  return (
    <div className="mp-placement">
      <div className="mp-placement-controls" role="group" aria-label="Menu placement">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className="mp-chip mp-press"
            aria-pressed={placement === option}
            onClick={() => {
              setPlacement(option)
              setCycle((c) => c + 1)
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <div className={`mp-placement-stage p-${placement}`}>
        <span className="mp-placement-trigger" aria-hidden="true">Trigger</span>
        <div className="mp-menu mp-placement-menu" key={`${placement}-${cycle}`} role="menu" aria-label={`${placement} menu`}>
          <span role="menuitem">Rename</span>
          <span role="menuitem">Duplicate</span>
          <span role="menuitem">Archive</span>
        </div>
      </div>
    </div>
  )
}

function Segmented({
  options,
  label,
}: {
  options: string[]
  label: string
}) {
  const [value, setValue] = React.useState(0)
  return (
    <div className="mp-seg" role="group" aria-label={label}>
      <span
        className="mp-seg-ind"
        style={{ transform: `translateX(${value * 100}%)` }}
        aria-hidden="true"
      />
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === index}
          onClick={() => setValue(index)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function MicroDemos() {
  const [presses, setPresses] = React.useState(0)
  const [expanded, setExpanded] = React.useState(false)
  const [value, setValue] = React.useState(62)
  const [switchOn, setSwitchOn] = React.useState(true)
  return (
    <div className="mp-micro-grid">
      <div className="mp-micro" data-reveal="media">
        <div className="mp-frame">
          <button
            type="button"
            className="mp-btn-primary mp-press"
            onClick={() => setPresses((p) => p + 1)}
          >
            Press me
          </button>
          <p className="mp-frame-note" aria-live="polite">{presses} {presses === 1 ? "press" : "presses"}</p>
        </div>
        <h3>Press and release</h3>
        <p>Hold the button to see it shrink by 2%. Release it to update the count.</p>
      </div>
      <div className="mp-micro" data-reveal="media">
        <div className="mp-frame">
          <Segmented options={["Day", "Week", "Month"]} label="Selection demo" />
          <div className="mp-switch-row">
            <span id="micro-switch-label">Feedback</span>
            <button
              type="button"
              role="switch"
              aria-checked={switchOn}
              aria-labelledby="micro-switch-label"
              className="mp-switch"
              onClick={() => setSwitchOn((v) => !v)}
            >
              <span className="mp-thumb" />
            </button>
          </div>
        </div>
        <h3>Selection indicators</h3>
        <p>Indicators slide to the new selection in 120 to 200ms.</p>
      </div>
      <div className="mp-micro" data-reveal="media">
        <div className="mp-frame">
          <button
            type="button"
            className="mp-btn-secondary mp-press"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            Collapsible section
          </button>
          <div className={`mp-expand${expanded ? " open" : ""}`}>
            <div className="mp-expand-inner">
              <p>The panel expands to fit its contents, even when text wraps.</p>
            </div>
          </div>
        </div>
        <h3>Expansion and collapse</h3>
        <p>Open the details and close them again halfway through.</p>
      </div>
      <div className="mp-micro" data-reveal="media">
        <div className="mp-frame">
          <label className="mp-slider-label" htmlFor="micro-slider">
            Volume <output htmlFor="micro-slider">{value}%</output>
          </label>
          <input
            id="micro-slider"
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
          <div className="mp-progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label="Progress">
            <span style={{ transform: `scaleX(${value / 100})` }} />
          </div>
        </div>
        <h3>Sliders and progress</h3>
        <p>The handle follows the pointer. The fill follows the value.</p>
      </div>
    </div>
  )
}

const FAQS: Array<[string, string]> = [
  [
    "Do I need to set up animations?",
    "Load artifact.css once. Controls and overlays read their timing from the theme.",
  ],
  [
    "What if a user prefers reduced motion?",
    "Final states arrive immediately and every control keeps an equivalent visible state. Focus, semantics, and dismissal stay unchanged.",
  ],
  [
    "Does motion change component APIs?",
    "Use the existing props. The underlying primitives manage focus, dismissal, and keyboard input.",
  ],
  [
    "Will motion slow typing or keyboard navigation?",
    "No. Motion never gates input, and high-frequency actions skip travel and scale.",
  ],
]

const modes = ["Peaks", "Fold", "Orbit"] as const
const initialField: FieldSettings = { mode: "Peaks", waves: 14, rise: 57, phase: 78 }

function ComponentShelf({ dark }: { dark: boolean }) {
  const [ink, setInk] = React.useState(64)
  const [stock, setStock] = React.useState("Matte")
  const [proof, setProof] = React.useState(true)
  const samples = [
    { name: "Slider", href: "/artifact#slider", content:
      <Scale label="Ink density" value={[ink]} onValueChange={([value]) => setInk(value)} /> },
    { name: "Toggle group", href: "/artifact#toggle-group", content:
      <Segments label="Paper finish" items={["Matte", "Gloss", "Silk"]} value={stock} onValueChange={setStock} /> },
    { name: "Switch", href: "/artifact#switch", content:
      <label className="am-row">Live proof <Lever checked={proof} onCheckedChange={setProof} /></label> },
    { name: "Segmented measurement", href: "/artifact#segmented-measurement", content:
      <SegmentedMeasurement segments={8} label={proof ? stock + " / Ink" : "Proof off"} value={proof ? ink : 0} unit="%" /> },
  ]
  return (
    <section className="am mp-shelf" data-dark={dark} aria-labelledby="shelf-title">
      <div className="am-row">
        <h2 id="shelf-title">Print controls</h2>
        <a href="/artifact#components">All components <ArrowUpRight /></a>
      </div>
      <p className="mp-shelf-intro">Change the ink density or paper finish to see the proof update.</p>
      <div className="mp-samples">
        {samples.map(({ name, href, content }) => (
          <div key={name}>
            <a className="am-caption" href={href}>{name} <ArrowUpRight /></a>
            <div className="am-cell">{content}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function PrintPreview() {
  const [settings, set] = React.useState(initialField)
  const [night, invert] = React.useState(false)
  return (
    <figure className="mp-proof" data-hero-media data-night={night}>
      <div className="mp-proof-art">
        <div className="mp-proof-title">
          <span>Contour field</span>
          <span>Fig. 0{modes.indexOf(settings.mode) + 1}</span>
        </div>
        <ContourField settings={settings} onChange={set} label="Drag to change the contours, or use the arrow keys" />
      </div>
      <figcaption>
        <div className="mp-modes" role="group" aria-label="Contour shape">
          {modes.map(mode => (
            <button key={mode} type="button" aria-pressed={mode === settings.mode}
              onClick={() => set({ ...settings, mode })}>{mode}</button>
          ))}
        </div>
        <div className="mp-proof-tools">
          <button type="button" title="Reset print" aria-label="Reset print"
            onClick={() => {set(initialField); invert(false)}}><RotateCcw /></button>
          <button type="button" title="Invert paper" aria-label="Invert paper" aria-pressed={night}
            onClick={() => invert(!night)}>{night ? <Sun /> : <Moon />}</button>
        </div>
      </figcaption>
    </figure>
  )
}

// The hero and closing panel always sit on dark artwork.
function pagePalette(theme: Theme, dark: boolean) {
  const v = variables(theme, dark)
  return {
    ...Object.fromEntries(Object.entries(spacingTokens(theme)).map(([key, value]) => ["--" + key, value])),
    "--text-label": v["text-caption"],
    "--button-time": v.press,
    "--hover-time": v["ink-time"],
    "--menu-time": v["float-time"],
    "--text-body": v["text-body"],
    "--text-small": v["text-small"],
    "--text-h3": v["text-lead"],
    "--reading-size": v["text-lead"],
    "--text-h2": v["text-title"],
    "--text-h1": v["text-large"],
    "--page-control": v["control-medium"],
    "--page-primary": v.primary,
    "--page-on-primary": v["on-primary"],
    "--color-canvas": v.paper,
    "--color-surface": v.fog,
    "--color-surface-alt": v.stock,
    "--color-text": v.ink,
    "--color-text-muted": v.gray,
    "--color-accent": v.accent,
    "--color-on-accent": v["on-accent"],
    "--color-accent-text": v.primary,
    "--color-focus-ring": v.focus,
    "--font-primary": v["font-sans"],
    "--font-display": v["font-heading"],
    "--font-secondary": v.mono,
    "--radius-1": v["control-radius"],
    "--radius-3": v["sheet-radius"],
    "--ease-brand": v.ease,
    "--ink": v.ink,
    "--paper": v.paper,
    "--coral": v.accent,
  } as React.CSSProperties
}

export default function MotionPage() {
  const theme = useStoredTheme()
  const { dark, switchTheme } = useColorMode()
  const stage = pagePalette(theme, true)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [navOpen, setNavOpen] = React.useState(false)
  const [instant, setInstant] = React.useState(false)
  const [openFaq, setOpenFaq] = React.useState(0)

  React.useEffect(() => {
    if (!rootRef.current) return
    const cleanup = installReferenceReveals(rootRef.current)
    return cleanup
  }, [])

  return (
    <div className="motion-page" ref={rootRef} data-dark={dark} style={pagePalette(theme, dark)}>
      <style>{themeCSS(theme)}</style>
      <header className="mp-header">
        <a href="/" className="mp-word">
          <svg viewBox="0 0 40 32" aria-hidden="true">
            <path d="M4 27L14 5M15 27L25 5M26 27l4-9M36 5v.1" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          </svg>
          Pixelcn
        </a>
        <button type="button" className="mp-mode" aria-label="Toggle theme" aria-pressed={dark} onClick={switchTheme}>
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="mp-download" href="/artifact/source" download>Get source <ArrowDown /></a>
        <button type="button" className="mp-nav-toggle" aria-controls="mp-links"
          aria-expanded={navOpen} aria-label="Toggle navigation" onClick={() => setNavOpen(!navOpen)}>
          {navOpen ? <X /> : <Menu />}
        </button>
        <nav id="mp-links" aria-label="Main" data-open={navOpen} onClick={() => setNavOpen(false)}>
          <a href="/artifact#components">Components</a>
          <a href="/artifact#studio">Creator Studio</a>
          <a href="#motion_foundation">Motion guide</a>
          <a href="https://github.com/d4rkNinja/ui">GitHub <ArrowUpRight /></a>
        </nav>
      </header>
      <section style={stage} className="mp-hero" id="hero_motion_stage" aria-labelledby="hero-heading">
        <InkRings />
        <div className="mp-hero-copy">
          <p className="mp-byline" data-hero-el>TypeScript and Tailwind CSS</p>
          <h1 id="hero-heading" data-hero-el>Components with<br />motion built in.</h1>
          <p className="mp-hero-intro" data-hero-el>Try the controls, adjust the theme and download the source for your React app.</p>
          <div className="mp-hero-actions" data-hero-el>
            <a className="mp-btn-primary mp-press" href="/artifact#components">Browse components <ArrowRight /></a>
            <a className="mp-btn-secondary mp-press" href="/artifact#studio">Creator Studio</a>
          </div>
        </div>
      </section>
      <ComponentShelf dark={dark} />
      <section className="mp-section" id="micro_interactions" aria-labelledby="micro-heading">
        <h2 id="micro-heading" className="mp-split-heading" data-reveal="rise">Control feedback</h2>
        <p className="mp-body" data-reveal="rise">
          Switch views, expand a section, or drag the slider. Each control responds while you interact with it.
        </p>
        <MicroDemos />
      </section>

      <section className="mp-section mp-study" aria-labelledby="study-heading">
        <div data-reveal="rise">
          <h2 id="study-heading">Contour field</h2>
          <p className="mp-body">Drag the sun to reshape the print. Use the arrow keys for finer adjustments.</p>
          <a className="mp-text-link" href="/artifact#studio/press-room">Open in Creator Studio <ArrowUpRight /></a>
        </div>
        <PrintPreview />
      </section>

      <section className="mp-section mp-rail-grid" id="motion_foundation" aria-labelledby="foundation-heading">
        <a className="mp-chapter" href="#timing_presets">01 / Foundation <ArrowDown /></a>
        <div>
          <h2 id="foundation-heading" className="mp-statement" data-reveal="rise">
            Shared motion tokens
          </h2>
          <p className="mp-body" data-reveal="rise">
            Change a timing value once to update every control that uses it. Start with these defaults or adjust them in Creator Studio.
          </p>
          <div className="mp-token-groups">
            <div data-reveal="rise">
              <h3>Durations</h3>
              <code>--press: 120ms</code>
              <code>--menu: 160ms</code>
            </div>
            <div data-reveal="rise">
              <h3>Easing and exit</h3>
              <code>--ease: cubic-bezier(0.22, 0.61, 0.36, 1)</code>
              <code>--exit-time: 150ms</code>
            </div>
            <div data-reveal="rise">
              <h3>Origins and travel</h3>
              <code>--enter-scale: 0.97</code>
              <code>--shift: 4px</code>
            </div>
          </div>
        </div>
      </section>

      <section className="mp-section mp-rail-grid" id="timing_presets" aria-labelledby="timing-heading">
        <a className="mp-chapter" href="#overlay_demos">02 / Timing <ArrowDown /></a>
        <div>
          <h2 id="timing-heading" data-reveal="slide">Timing by interaction</h2>
          <div className="mp-timing-rows">
            <div className="mp-timing-row" data-reveal="slide">
              <span className="mp-timing-num">01</span>
              <div>
                <h3>Micro-interactions, 80 to 120ms</h3>
                <p>Button press and release, checkbox marks, switch travel, focus indicators. Fast enough to never delay the click.</p>
              </div>
            </div>
            <div className="mp-timing-row" data-reveal="slide">
              <span className="mp-timing-num">02</span>
              <div>
                <h3>Compact overlays and menus, 100 to 220ms</h3>
                <p>Tooltips at 100 to 150ms, dropdowns and popovers at 120 to 180ms, dialogs and larger overlays at 160 to 220ms. Entrances decelerate; exits run shorter.</p>
              </div>
            </div>
            <div className="mp-timing-row" data-reveal="slide">
              <span className="mp-timing-num">03</span>
              <div>
                <h3>Panels and drawers, 200 to 280ms</h3>
                <p>Sheets and drawers travel from their edge while the backdrop fades on the same clock.</p>
              </div>
            </div>
          </div>
          <p className="mp-body" data-reveal="rise">Only the properties that change are animated. The library never uses transition-all.</p>
        </div>
      </section>

      <section className="mp-section" id="overlay_demos" aria-labelledby="overlays-heading">
        <p className="mp-label mp-center" data-reveal="rise">Live demos</p>
        <h2 id="overlays-heading" className="mp-center-heading" data-reveal="rise">Try the overlays</h2>
        <p className="mp-body mp-center mp-narrow" data-reveal="rise">
          Menus, popovers, and tooltips open from their triggers. Dialogs and panels settle with their backdrop. Toasts stack and dismiss without extra code.
        </p>
        <div className="mp-cards">
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-tall">
              <MenuDemo />
            </div>
            <p className="mp-pill">Menus and popovers</p>
            <h3>Sort a collection</h3>
            <p>Pick a sort order. The menu opens from the button and returns focus when it closes.</p>
            <a href="#trigger_origin_rule" className="mp-text-link">See origin rules →</a>
          </article>
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-tall">
              <SheetDemo />
            </div>
            <p className="mp-pill">Dialogs and sheets</p>
            <h3>Filter editions</h3>
            <p>Open the filter sheet and toggle archived editions. Press Escape to close it.</p>
            <a href="#lifecycle_accessibility" className="mp-text-link">Open the dialog demo →</a>
          </article>
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-tall">
              <ToastDemo />
            </div>
            <p className="mp-pill">Toasts and notifications</p>
            <h3>Stack notifications</h3>
            <p>Sonner and toast entries enter in sequence and leave without disturbing the stack.</p>
            <a href="#micro_interactions" className="mp-text-link">See micro-interactions →</a>
          </article>
        </div>
      </section>

      <section className="mp-section" id="trigger_origin_rule" aria-labelledby="origin-heading">
        <p className="mp-label mp-center" data-reveal="rise">Trigger origin</p>
        <h2 id="origin-heading" className="mp-statement mp-center" data-reveal="rise">
          Overlays grow from their trigger, not the screen center
        </h2>
        <p className="mp-body mp-center mp-narrow" data-reveal="rise">
          A bottom menu emerges downward from its trigger. A top menu rises upward. Side menus travel in their own direction, context menus open at the pointer, and submenus grow from the parent menu edge. Collision handling adjusts placement first, then the origin follows the rendered position.
        </p>
        <PlacementDemo />
        <div className="mp-origin-items">
          <div data-reveal="rise">
            <span className="mp-icon-badge"><ArrowDown aria-hidden="true" /></span>
            <div><h3>Bottom and top placements</h3><p>Travel follows the rendered side of the trigger.</p></div>
          </div>
          <div data-reveal="rise">
            <span className="mp-icon-badge"><ArrowRightLeft aria-hidden="true" /></span>
            <div><h3>Left and right placements</h3><p>Side overlays move in their own direction.</p></div>
          </div>
          <div data-reveal="rise">
            <span className="mp-icon-badge"><MousePointerClick aria-hidden="true" /></span>
            <div><h3>Context and submenus</h3><p>Menus open at the pointer or the parent edge.</p></div>
          </div>
        </div>
      </section>

      <section className="mp-section" id="lifecycle_accessibility" aria-labelledby="lifecycle-heading">
        <div className="mp-split-head">
          <h2 id="lifecycle-heading" data-reveal="slide">Reduced motion and focus</h2>
          <p data-reveal="slide">Compare the dialog with and without motion. Press Escape to close it and return focus to the trigger.</p>
        </div>
        <div className="mp-life-grid">
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-small">
              <div className="mp-switch-row">
                <span id="rm-label">Reduced motion preview</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={instant}
                  aria-labelledby="rm-label"
                  className="mp-switch"
                  onClick={() => setInstant((v) => !v)}
                >
                  <span className="mp-thumb" />
                </button>
              </div>
              <p className="mp-frame-note">{instant ? "Instant states on" : "Full motion on"}</p>
            </div>
            <p className="mp-pill">Reduced motion</p>
            <h3>Same final state, immediately</h3>
            <p>Transform and opacity carry most motion. Reduced-motion users get identical states with no travel or scale.</p>
          </article>
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-small">
              <p className="mp-token-line"><code>transform + opacity</code></p>
              <p className="mp-token-line"><code>no transition-all</code></p>
              <p className="mp-token-line"><code>no permanent will-change</code></p>
            </div>
            <p className="mp-pill">Performance</p>
            <h3>Rendering cost</h3>
            <p>Panels move with transforms. Only expanding content needs to change the surrounding layout.</p>
          </article>
          <article className="mp-life-stage" data-reveal="media">
            <div className={instant ? "rm-instant" : undefined}>
              <div className="am">
                <Overlay title="Motion preview" trigger={<Button>Open dialog</Button>}>
                  <p>{instant ? "Reduced motion is on." : "The backdrop and panel appear together."}</p>
                </Overlay>
              </div>
            </div>
            <p className="mp-stage-caption">Try opening the dialog with reduced motion on and off.</p>
          </article>
        </div>
        <p className="mp-body" data-reveal="rise">
          Keyboard focus, Escape dismissal, focus trapping and restoration, scroll locking, screen-reader semantics, and existing public APIs are preserved in every state.
        </p>
      </section>

      <section className="mp-section" id="motion_faq" aria-labelledby="faq-heading">
        <div className="mp-faq-head">
          <h2 id="faq-heading" data-reveal="slide">Common questions</h2>
          <p data-reveal="slide">Motion ships inside the components. Existing props, keyboard behavior, and focus handling stay as they are.</p>
        </div>
        <div className="mp-faq-grid">
          <div className="mp-faq-list">
            {FAQS.map(([question, answer], index) => {
              const open = openFaq === index
              return (
                <div className="mp-faq-item" key={question} data-reveal="slide">
                  <button
                    type="button"
                    className="mp-faq-btn mp-press"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className={`mp-faq-icon${open ? " open" : ""}`} aria-hidden="true" />
                  </button>
                  <div className={`mp-expand${open ? " open" : ""}`} id={`faq-panel-${index}`}>
                    <div className="mp-expand-inner">
                      <p>{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mp-faq-frame" data-reveal="media" aria-label="Sliding selection demo">
            <Segmented options={["Overview", "Timing", "Demos"]} label="FAQ demo tabs" />
            <p className="mp-frame-note">The indicator slides. Focus follows the same path.</p>
          </div>
        </div>
      </section>

      <section style={stage} className="mp-cta mp-stage-dark" id="adoption_cta" aria-labelledby="cta-heading">
        <div className="mp-cta-copy" data-reveal="media">
          <p className="mp-label mp-label-light mp-center">Pixelcn motion</p>
          <h2 id="cta-heading">Make the library yours</h2>
          <p>Download the React components, styles, and examples together. The archive includes setup instructions.</p>
          <a className="mp-btn-primary mp-press" href="/artifact/source" download>Download source</a>
        </div>
      </section>

      <footer className="mp-footer">
        <div className="mp-footer-panel-main">
          <p className="mp-footer-text">
            Pixelcn components with motion included. Shared timing, trigger-anchored overlays, clean exits, and reduced-motion states ship with every component.
          </p>
          <nav className="mp-footer-links" aria-label="Footer motion">
            <a href="#motion_foundation">Motion foundation →</a>
            <a href="#timing_presets">Timing presets →</a>
            <a href="#lifecycle_accessibility">Accessibility →</a>
          </nav>
          <nav className="mp-footer-links" aria-label="Footer resources">
            <a href="#overlay_demos">Live demos →</a>
            <a href="#motion_faq">FAQ →</a>
            <a href="#adoption_cta">Adopt the system →</a>
          </nav>
        </div>
        <p className="mp-footer-legal">© 2026 Pixelcn</p>
      </footer>
    </div>
  )
}
