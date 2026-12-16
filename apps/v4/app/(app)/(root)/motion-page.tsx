"use client"

import * as React from "react"
import { ArrowDown, ArrowRightLeft, MousePointerClick } from "lucide-react"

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
        ? "scale(1.025)"
        : type === "slide"
          ? "translateX(-12px)"
          : "translateY(12px)"
    const animation = element.animate(
      [
        { opacity: 0, transform },
        { opacity: 1, transform: "none" },
      ],
      { duration: 600, easing: EASE, fill: "backwards" }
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

function MenuDemo({ id, label }: { id: string; label: string }) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="mp-menu-demo">
      <button
        type="button"
        className="mp-btn-secondary mp-press"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
      </button>
      {open ? (
        <div className="mp-menu" id={id} role="menu">
          <button type="button" role="menuitem">Rename</button>
          <button type="button" role="menuitem">Duplicate</button>
          <button type="button" role="menuitem" className="mp-menu-danger">Delete</button>
        </div>
      ) : null}
    </div>
  )
}

function DialogDemo({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = React.useState(false)
  const firstRef = React.useRef<HTMLButtonElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])
  const close = () => {
    setOpen(false)
    firstRef.current?.focus()
  }
  return (
    <div className={`mp-dialog-demo${dark ? " mp-stage-dark" : ""}`}>
      <button
        ref={firstRef}
        type="button"
        className="mp-btn-secondary mp-press"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Open dialog
      </button>
      {open ? (
        <div className="mp-dialog-wrap">
          <button
            type="button"
            className="mp-dialog-backdrop"
            aria-label="Close dialog"
            onClick={close}
          />
          <div
            className="mp-dialog-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={dark ? "rapid-dialog-title" : "hero-dialog-title"}
            onKeyDown={(e) => {
              if (e.key === "Escape") close()
            }}
          >
            <h3 id={dark ? "rapid-dialog-title" : "hero-dialog-title"}>Motion is on</h3>
            <p>The panel and backdrop settle together, then leave faster than they arrived.</p>
            <button ref={closeRef} type="button" className="mp-btn-primary mp-press" onClick={close}>
              Done
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function SheetDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="mp-sheet-demo">
      <button
        type="button"
        className="mp-btn-secondary mp-press"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Open sheet
      </button>
      <div className={`mp-sheet${open ? " open" : ""}`} aria-hidden={!open}>
        <p>Filters</p>
        <span>Region, all</span>
        <span>Status, open</span>
        <button type="button" className="mp-btn-primary mp-press" onClick={() => setOpen(false)}>
          Apply
        </button>
      </div>
    </div>
  )
}

function ToastDemo() {
  const [toasts, setToasts] = React.useState<number[]>([])
  const next = React.useRef(1)
  const add = () => {
    const id = next.current++
    setToasts((t) => [...t.slice(-2), id])
  }
  return (
    <div className="mp-toast-demo">
      <button type="button" className="mp-btn-secondary mp-press" onClick={add}>
        Show toast
      </button>
      <button type="button" className="mp-btn-secondary mp-press" onClick={() => setToasts([])}>
        Clear all
      </button>
      <div className="mp-toast-stack" aria-live="polite">
        {toasts.map((id) => (
          <div className="mp-toast" key={id}>
            <span>Saved changes</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToasts((t) => t.filter((x) => x !== id))}
            >
              ×
            </button>
          </div>
        ))}
      </div>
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
          <span role="menuitem">One</span>
          <span role="menuitem">Two</span>
          <span role="menuitem">Three</span>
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
    <div className="mp-seg" role="tablist" aria-label={label}>
      <span
        className="mp-seg-ind"
        style={{ transform: `translateX(${value * 100}%)` }}
        aria-hidden="true"
      />
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={value === index}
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
        <p className="mp-index">001/</p>
        <div className="mp-frame">
          <button
            type="button"
            className="mp-btn-primary mp-press"
            onClick={() => setPresses((p) => p + 1)}
          >
            Press me
          </button>
          <p className="mp-frame-note" aria-live="polite">{presses} presses</p>
        </div>
        <h3>Press and release</h3>
        <p>Scale floor 0.97 in 80 to 120ms. The click still lands instantly.</p>
      </div>
      <div className="mp-micro" data-reveal="media">
        <p className="mp-index">002/</p>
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
        <p className="mp-index">003/</p>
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
              <p>Content expands with a measured height over 160 to 250ms. Nothing else on the page moves.</p>
            </div>
          </div>
        </div>
        <h3>Expansion and collapse</h3>
        <p>Measured height only where the content really grows.</p>
      </div>
      <div className="mp-micro" data-reveal="media">
        <p className="mp-index">004/</p>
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
            <span style={{ width: `${value}%` }} />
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
    "Do I configure animation per use?",
    "No. Overlays and controls animate automatically when they become visible. Consumers write no animation code.",
  ],
  [
    "What if a user prefers reduced motion?",
    "Final states arrive immediately and every control keeps an equivalent visible state. Focus, semantics, and dismissal stay unchanged.",
  ],
  [
    "Does motion change component APIs?",
    "No. Public APIs, Escape dismissal, and outside-click behavior are preserved exactly as they are.",
  ],
  [
    "Will motion slow typing or keyboard navigation?",
    "No. Motion never gates input, and high-frequency actions skip travel and scale.",
  ],
]

function Rail({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="mp-rail" aria-label="Pixelcn">
      <p className="mp-word">pixelcn</p>
      {!compact ? (
        <>
          <p className="mp-rail-intro">
            A component library where motion is already handled, from the first hover to the final exit.
          </p>
          <nav className="mp-rail-nav" aria-label="Page">
            <p>Motion</p>
            <a href="#motion_foundation">Foundation</a>
            <a href="#timing_presets">Timing</a>
            <a href="#overlay_demos">Live demos</a>
            <a href="#lifecycle_accessibility">Accessibility</a>
          </nav>
          <nav className="mp-rail-nav" aria-label="Resources">
            <p>Resources</p>
            <a href="#motion_faq">FAQ</a>
            <a href="#adoption_cta">Adopt</a>
          </nav>
        </>
      ) : null}
    </aside>
  )
}

export default function MotionPage() {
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
    <div className="motion-page" ref={rootRef}>
      <section className="mp-hero" id="hero_motion_stage" aria-labelledby="hero-heading">
        <div className="mp-hero-mobilebar">
          <p className="mp-word">pixelcn</p>
          <button
            type="button"
            className="mp-nav-toggle"
            aria-expanded={navOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setNavOpen((v) => !v)}
          >
            <span aria-hidden="true">≡</span>
          </button>
        </div>
        <div className={`mp-mobile-nav${navOpen ? " open" : ""}`}>
          <a href="#motion_foundation" onClick={() => setNavOpen(false)}>Foundation</a>
          <a href="#timing_presets" onClick={() => setNavOpen(false)}>Timing</a>
          <a href="#overlay_demos" onClick={() => setNavOpen(false)}>Live demos</a>
          <a href="#lifecycle_accessibility" onClick={() => setNavOpen(false)}>Accessibility</a>
          <a href="#motion_faq" onClick={() => setNavOpen(false)}>FAQ</a>
        </div>
        <div className="mp-hero-grid">
          <div className="mp-hero-rail">
            <p className="mp-word" data-hero-el>pixelcn</p>
            <h1 id="hero-heading" data-hero-el>Motion, built into every component</h1>
            <p className="mp-lead" data-hero-el>
              Open a menu, dialog, or toast. The entrance, exit, and press feedback are already handled.
            </p>
            <p className="mp-lead-sub" data-hero-el>No per-use animation setup. No duplicated timing.</p>
            <nav className="mp-rail-nav" aria-label="Motion" data-hero-el>
              <p>Motion</p>
              <a href="#motion_foundation">Foundation</a>
              <a href="#timing_presets">Timing</a>
              <a href="#overlay_demos">Live demos</a>
              <a href="#lifecycle_accessibility">Accessibility</a>
            </nav>
            <nav className="mp-rail-nav" aria-label="Resources" data-hero-el>
              <p>Resources</p>
              <a href="#motion_faq">FAQ</a>
              <a href="#adoption_cta">Adopt</a>
            </nav>
            <div className="mp-hero-actions" data-hero-el>
              <a className="mp-btn-primary mp-press" href="#overlay_demos">Try the live demos</a>
              <a className="mp-btn-secondary mp-press" href="#timing_presets">Read the timing rules</a>
            </div>
          </div>
          <div className="mp-hero-media">
            <div className="mp-stage" data-hero-media>
              <MenuDemo id="hero-menu" label="Open menu" />
              <p className="mp-stage-note">Dropdown, from its trigger</p>
            </div>
            <div className="mp-stage" data-hero-media>
              <DialogDemo />
              <p className="mp-stage-note">Dialog, with its backdrop</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mp-section mp-rail-grid" id="motion_foundation" aria-labelledby="foundation-heading">
        <Rail compact />
        <div>
          <h2 id="foundation-heading" className="mp-statement" data-reveal="rise">
            Duration, easing, origin, and exit behavior live in shared tokens and presets, not inside individual components.
          </h2>
          <p className="mp-body" data-reveal="rise">
            Overlays, menus, dialogs, drawers, tooltips, collapsible regions, selection indicators, notifications, and controls all consume the same presets. Fix a timing problem once and every component inherits the correction.
          </p>
          <div className="mp-token-groups">
            <div data-reveal="rise">
              <h3>Durations</h3>
              <code>--press: 120ms</code>
              <code>--menu: 160ms</code>
            </div>
            <div data-reveal="rise">
              <h3>Easing and springs</h3>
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
        <Rail compact />
        <div>
          <h2 id="timing-heading" data-reveal="slide">Timing by interaction class</h2>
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
        <h2 id="overlays-heading" className="mp-center-heading" data-reveal="rise">Every overlay arrives and leaves on its own</h2>
        <p className="mp-body mp-center mp-narrow" data-reveal="rise">
          Menus, popovers, and tooltips open from their triggers. Dialogs and panels settle with their backdrop. Toasts stack and dismiss without extra code.
        </p>
        <div className="mp-cards">
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-tall">
              <MenuDemo id="card-menu" label="Actions" />
            </div>
            <p className="mp-pill">Menus and popovers</p>
            <h3>Menus grow from the button that opened them</h3>
            <p>Dropdown, context, navigation, menubar, select, combobox, popover, hover card, and tooltip presets included.</p>
            <a href="#trigger_origin_rule" className="mp-text-link">See origin rules →</a>
          </article>
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-tall">
              <SheetDemo />
            </div>
            <p className="mp-pill">Dialogs and sheets</p>
            <h3>Panels settle with their backdrop</h3>
            <p>Dialog, alert dialog, drawer, sheet, command palette, and calendar overlays arrive as one unit.</p>
            <a href="#lifecycle_accessibility" className="mp-text-link">Open the dialog demo →</a>
          </article>
          <article className="mp-card" data-reveal="media">
            <div className="mp-frame mp-frame-tall">
              <ToastDemo />
            </div>
            <p className="mp-pill">Toasts and notifications</p>
            <h3>Notifications stack and dismiss cleanly</h3>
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

      <section className="mp-section" id="micro_interactions" aria-labelledby="micro-heading">
        <h2 id="micro-heading" className="mp-split-heading" data-reveal="rise">Small feedback, right where the hand already is</h2>
        <p className="mp-body" data-reveal="rise">
          Press any control below. Marks draw in, indicators slide, handles follow the pointer, and value changes confirm instantly. Typing, arrow-key navigation, and repeated data updates never wait for an animation to finish.
        </p>
        <MicroDemos />
      </section>

      <section className="mp-section" id="lifecycle_accessibility" aria-labelledby="lifecycle-heading">
        <div className="mp-split-head">
          <h2 id="lifecycle-heading" data-reveal="slide">Exits finish cleanly, even mid-gesture</h2>
          <p data-reveal="slide">Toggle as fast as you like. Motion reverses or settles without flicker, and nothing invisible remains to block the page.</p>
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
            <h3>Built to hold frame rate</h3>
            <p>Measured height is reserved for real expansion. Motion targets smooth playback under CPU throttling.</p>
          </article>
          <article className="mp-life-stage" data-reveal="media">
            <div className={instant ? "rm-instant" : undefined}>
              <DialogDemo dark />
            </div>
            <p className="mp-stage-caption">Rapid toggle test. Interruption reverses from the current position.</p>
          </article>
        </div>
        <p className="mp-body" data-reveal="rise">
          Keyboard focus, Escape dismissal, focus trapping and restoration, scroll locking, screen-reader semantics, and existing public APIs are preserved in every state.
        </p>
      </section>

      <section className="mp-section" id="motion_faq" aria-labelledby="faq-heading">
        <div className="mp-faq-head">
          <h2 id="faq-heading" data-reveal="slide">Questions before you adopt it</h2>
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
          <div className="mp-faq-frame" data-reveal="media" aria-label="Sliding tab indicator demo">
            <Segmented options={["Overview", "Timing", "Demos"]} label="FAQ demo tabs" />
            <p className="mp-frame-note">The indicator slides. Focus follows the same path.</p>
          </div>
        </div>
      </section>

      <section className="mp-cta mp-stage-dark" id="adoption_cta" aria-labelledby="cta-heading">
        <div className="mp-cta-bg" aria-hidden="true">
          <span className="mp-cta-trigger">Actions</span>
          <span className="mp-cta-menu"><span>One</span><span>Two</span><span>Three</span></span>
        </div>
        <div className="mp-cta-copy" data-reveal="media">
          <p className="mp-label mp-label-light mp-center">Pixelcn motion</p>
          <h2 id="cta-heading">Use the component. Motion comes with it.</h2>
          <p>Open any demo above, press, toggle, and dismiss. Then ship the same components in your product and keep the behavior.</p>
          <a className="mp-btn-primary mp-press" href="#overlay_demos">Browse the motion demos</a>
        </div>
      </section>

      <footer className="mp-footer">
        <div className="mp-footer-strip" aria-hidden="true">
          <div className="mp-footer-mini">
            <span className="mp-footer-trigger">Open menu</span>
            <span className="mp-footer-menu"><span>One</span><span>Two</span></span>
          </div>
          <div className="mp-footer-mini">
            <span className="mp-footer-trigger">Open dialog</span>
            <span className="mp-footer-panel">Panel settles with its backdrop</span>
          </div>
        </div>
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
        <p className="mp-footer-word" aria-hidden="true">PIXELCN</p>
      </footer>
    </div>
  )
}
