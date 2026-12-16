"use client"

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Info,
  LayoutGrid,
  Mail,
  Moon,
  Rows2,
  Search,
  Sun,
  Undo2,
} from "lucide-react"
import { Toggle } from "radix-ui"
import type { DateRange } from "react-day-picker"

import {
  Blank,
  Collection,
  Editorial,
  Feature,
  Identity,
  Signal,
  Stamp,
} from "./cards"
import {
  catalogue,
  MotionExamples,
  observeExample,
  Proofs,
  Sizing,
} from "./catalogue"
import {
  ActionText,
  Button,
  Directory,
  Entry,
  Finder,
  Hint,
  Lever,
  Meter,
  Paper,
  Passcode,
  Radios,
  Scale,
  Segments,
  Spinner,
  Tick,
} from "./controls"
import { Analytics, Calendar, DatePicker, Ledger } from "./data"
import { Print } from "./graphics"
import { swatches } from "./metrics"
import { arriveCollection } from "./motion"
import {
  CodeBlock,
  Comparison,
  Information,
  Navigation,
  Questionnaire,
  Thread,
  Trace,
} from "./records"
import { library, Showcase } from "./showcase"
import { groups, slug } from "./spec"
import { Studio, useThemeEditor } from "./studio"
import {
  Annotation,
  Chapters,
  Confirm,
  IndexTabs,
  Menus,
  Notice,
  Notifications,
  Overlay,
  Palette,
  Portrait,
  Profile,
  Scroll,
  Sidebar,
  Slides,
  Split,
  Tray,
} from "./surfaces"
import { themeCSS } from "./theme"

const inks = Object.keys(swatches)
const rows = inks.map((name, i) => ({
  name,
  amount: [82, 67, 32, 41, 98, 15][i],
  detail: "Ink no. 0" + (i + 1),
}))
function Dates() {
  const [range, set] = useState<DateRange | undefined>({
    from: new Date(2026, 5, 9),
    to: new Date(2026, 5, 14),
  })
  return <Calendar range={range} setRange={set} />
}
function Form({ saved }: { saved: () => void }) {
  const [mail, set] = useState(""),
    [invalid, flag] = useState(false)
  return (
    <form
      className="am-stack"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const valid = e.currentTarget.checkValidity()
        flag(!valid)
        if (valid) saved()
      }}
    >
      <h3>Contributor details</h3>
      <Entry
        label="Email address"
        placeholder="name@studio.design"
        required
        type="email"
        value={mail}
        onChange={(e) => {
          set(e.target.value)
          flag(false)
        }}
        leading={<Mail />}
        error={invalid ? "Enter a valid email address." : undefined}
      />
      <Paper
        label="Notes"
        placeholder="Add a short biography…"
        maxLength={120}
      />
      <Button type="submit">Save details</Button>
    </form>
  )
}
function Loading() {
  const [value, set] = useState(68)
  useEffect(() => {
    if (value === 100) return
    const t = setTimeout(() => set(value + 1), 180)
    return () => clearTimeout(t)
  }, [value])
  return (
    <div className="am-stack">
      <Meter value={value} />
      <div className="am-flex">
        {value === 100 ? <Check /> : <Spinner />}
        {value === 100 ? "Complete" : "Rendering plates"}
      </div>
      <div className="am-skeleton" role="img" aria-label="Skeleton preview" />
      <Button kind="quiet" onClick={() => set(0)}>
        Restart
      </Button>
    </div>
  )
}
function Actions({ done }: { done: (message: string) => void }) {
  const [history, record] = useState([1])
  const count = history.at(-1)!
  function change(amount: number) {
    record([...history, amount])
    done(amount ? amount + " items in demo project" : "Demo project deleted")
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        "Alpine Studies · " + count + " items"
      )
      done("Project summary copied")
    } catch {
      done("Clipboard unavailable")
    }
  }
  function download() {
    const link = document.createElement("a")
    link.download = "alpine-studies.json"
    link.href =
      "data:application/json;charset=utf-8," +
      encodeURIComponent(
        JSON.stringify({ title: "Alpine Studies", items: count })
      )
    link.click()
  }
  function undo() {
    if (history.length === 1) {
      done("Nothing to undo")
      return
    }
    record(history.slice(0, -1))
    done("Last edit undone")
  }
  const [busy, set] = useState(false)
  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => {
      set(false)
      record((prev) => [...prev, 1])
      done("Demo project created")
    }, 1300)
    return () => clearTimeout(t)
  }, [busy, done])
  return (
    <div className="am-stack am-actions">
      <div className="am-flex">
        <Button busy={busy} onClick={() => set(true)}>
          {busy ? "Creating…" : "Create project"}
        </Button>
        <Button
          kind="quiet"
          onClick={() => {
            set(false)
            done("Cancelled")
          }}
        >
          Cancel
        </Button>
      </div>
      <div className="am-flex">
        <Button kind="quiet" onClick={() => change(count + 1)}>
          Add item
        </Button>
        <Overlay
          title="Project summary"
          trigger={<Button kind="text">Continue</Button>}
        >
          <p>Alpine Studies · {count} items</p>
          <Button onClick={download}>Export JSON</Button>
        </Overlay>
      </div>
      <hr />
      <div className="am-row">
        <Confirm
          title="Delete project?"
          onConfirm={() => change(0)}
          trigger={<Button kind="danger">Delete</Button>}
        >
          This removes the current project from this demo.
        </Confirm>
        <div className="am-group" role="group" aria-label="Tools">
          {[Copy, Download, Undo2].map((Icon, i) => (
            <Hint key={i} label={["Copy", "Download", "Undo"][i]}>
              <Button
                kind="quiet"
                aria-label={["Copy", "Download", "Undo"][i]}
                onClick={[copy, download, undo][i]}
              >
                <Icon />
              </Button>
            </Hint>
          ))}
        </div>
      </div>
    </div>
  )
}
function Elements() {
  const [v, set] = useState("Weekly"),
    [grid, toggle] = useState(false)
  return (
    <div className="am-stack">
      <IndexTabs
        items={{
          Report: (
            <p className={grid ? "am-report-grid" : ""}>
              {v} activity · {v === "Daily" ? 21 : v === "Weekly" ? 147 : 630}{" "}
              views
            </p>
          ),
          Details: <p>Counts include returning readers.</p>,
        }}
      />
      <Segments
        label="Interval"
        items={["Daily", "Weekly", "Monthly"]}
        value={v}
        onValueChange={set}
      />
      <Toggle.Root
        pressed={grid}
        onPressedChange={toggle}
        className="am-btn quiet"
      >
        <ActionText>Overlay grid</ActionText>
      </Toggle.Root>
    </div>
  )
}
function ProgressCard() {
  const [live, toggle] = useState(true)
  const [done, advance] = useState(27)
  useEffect(() => {
    if (!live || done === 84) return
    const timer = setTimeout(() => advance((n) => n + 1), 2400)
    return () => clearTimeout(timer)
  }, [done, live])
  return (
    <article className="am-status">
      <div className="am-row">
        <Stamp type="status">
          {done === 84 ? "Complete" : live ? "Online" : "Paused"}
        </Stamp>
        <small>Node 03</small>
      </div>
      <div className="am-row">
        <h3>Print queue</h3>
        <output>{done}/84</output>
      </div>
      <div
        className="am-matrix"
        role="progressbar"
        aria-label="Plates printed"
        aria-valuemin={0}
        aria-valuenow={done}
        aria-valuemax={84}
      >
        {Array.from({ length: 84 }, (_, i) => (
          <i key={i} data-printed={i < done} />
        ))}
      </div>
      <Button
        kind="quiet"
        onClick={() => {
          if (done === 84) {
            advance(0)
            toggle(true)
          } else toggle(!live)
        }}
      >
        {done === 84 ? "Restart" : live ? "Pause" : "Resume"}
      </Button>
    </article>
  )
}
function Draft() {
  const [unsaved, set] = useState(true)
  return (
    <div className="am-draft">
      <div className="am-row">
        <small>Working file / 03</small>
        <small>{unsaved ? "Unsaved" : "Original"}</small>
      </div>
      <h3>Optical studies</h3>
      <div className="am-row">
        <span className="am-perforation" aria-hidden />
        {unsaved ? (
          <Confirm
            title="Discard edits?"
            trigger={<Button kind="danger">Discard edits</Button>}
            onConfirm={() => set(false)}
          >
            This will restore the original plate and remove the unsaved changes.
          </Confirm>
        ) : (
          <Button kind="text" onClick={() => set(true)}>
            Restore edits
          </Button>
        )}
      </div>
    </div>
  )
}
function Foundations() {
  return (
    <section className="am-grid">
      <div className="am-cell">
        <h3>01 / Pigments</h3>
        {["ink", "coral", "orange", "green", "acid"].map((x) => (
          <div className="am-row" key={x}>
            <i
              style={{
                background: "var(--" + x + ")",
              }}
            />
            <small>{x}</small>
          </div>
        ))}
      </div>
      <div className="am-cell">
        <small>02 / Typography</small>
        <h2>Geist Sans</h2>
        <p>Editorial headings and interface text.</p>
        <kbd>Geist Mono · 0123456789</kbd>
      </div>
      <div className="am-cell">
        <small>03 / Halftone</small>
        <Print scene={1} />
      </div>
    </section>
  )
}
function subscribeTheme(refresh: () => void) {
  window.addEventListener("storage", refresh)
  window.addEventListener("artifact-theme", refresh)
  return () => {
    window.removeEventListener("storage", refresh)
    window.removeEventListener("artifact-theme", refresh)
  }
}
function example(
  name: string,
  category: (typeof groups)[number],
  body: ReactNode,
  style?: "full"
) {
  return { name, category, body, style }
}
// Measure actual grid rows once before letting Chrome skip offscreen examples.
// Modal scroll locks otherwise invalidate styles across the whole catalogue.
function deferOffscreen(grid: HTMLDivElement | null) {
  if (!grid || !CSS.supports("content-visibility", "auto")) return
  const cards = Array.from(
    grid.querySelectorAll<HTMLElement>(":scope > section")
  )
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const card = entry.target as HTMLElement
      observer.unobserve(card)
      card.style.containIntrinsicBlockSize =
        "auto " + entry.borderBoxSize[0].blockSize + "px"
      card.style.contentVisibility = "auto"
    }
  })
  function reset() {
    for (const card of cards) {
      card.style.contentVisibility = ""
      card.style.containIntrinsicBlockSize = ""
    }
  }
  function measure() {
    reset()
    cards.forEach((card) => observer.observe(card))
  }
  measure()
  window.addEventListener("resize", measure)
  return () => {
    window.removeEventListener("resize", measure)
    observer.disconnect()
    reset()
  }
}

export function Gallery() {
  const editor = useThemeEditor()
  const dark = useSyncExternalStore(
    subscribeTheme,
    () => localStorage.getItem("artifact-theme") === "dark",
    () => false
  )
  const [list, layout] = useState(false),
    [group, filter] = useState(0),
    [open, palette] = useState(false)
  const [shortcut, setShortcut] = useState(false)
  const [route, navigate] = useState("components")
  useEffect(() => {
    const update = () => {
      const path = location.hash.slice(1) || "components"
      navigate(path)
      filter(
        Math.max(
          0,
          groups.findIndex((g) => "category/" + slug(g) === path)
        )
      )
      window.scrollTo(0, 0)
    }
    update()
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
  }, [])
  const area = route.split("/")[0]
  const showcase = area === "blocks" || area === "screens"
  const studio = route === "studio" || route.startsWith("studio/"),
    guide = route === "foundations",
    composed = route === "compositions",
    detail = catalogue.find((c) => c.id === route),
    proofs = !!detail || route === "proofs"
  const bindCollection = useCallback(
    (grid: HTMLDivElement | null) => {
      if (!grid) return
      const release =
        composed || group || list ? undefined : deferOffscreen(grid)
      const cancel = arriveCollection(grid)
      return () => {
        cancel?.()
        release?.()
      }
    },
    [composed, group, list]
  )
  const [message, notify] = useState({ text: "", id: 0 })
  const say = useCallback(
    (text: string) => notify((m) => ({ text, id: m.id + 1 })),
    []
  )
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setShortcut(true)
        palette((v) => !v)
      }
    }
    document.addEventListener("keydown", keys)
    return () => document.removeEventListener("keydown", keys)
  }, [])
  function switchTheme() {
    localStorage.setItem("artifact-theme", dark ? "light" : "dark")
    window.dispatchEvent(new Event("artifact-theme"))
  }
  const compositions = [
    example("Slider & switch", "Forms", <Signal />),
    example(
      "Collection card",
      "Data display",
      <Collection name="Alpine Studies" caption="24 specimens · Vol. 01">
        <Slides titles={["North face", "Interference", "Orbit"]} />
      </Collection>,
      "full"
    ),
    example("Area chart", "Data display", <Analytics />),
    example("Buttons & button group", "Actions", <Actions done={say} />),
    example(
      "Input & textarea",
      "Forms",
      <div className="am-stack">
        <Entry
          label="Email address"
          type="email"
          leading={<Mail />}
          placeholder="name@studio.design"
        />
        <Paper
          label="Description"
          placeholder="Write a description…"
          maxLength={200}
        />
      </div>
    ),
    example("Range calendar", "Forms", <Dates />),
    example(
      "Select & combobox",
      "Forms",
      <div className="am-stack am-inks">
        <div className="am-row">
          <h3>Ink directory</h3>
          <small>{String(inks.length).padStart(2, "0")} inks</small>
        </div>
        <Directory
          label="Primary ink"
          items={inks}
          swatches={swatches}
          defaultValue={inks[0]}
        />
        <Finder label="Search pigments" items={inks} swatches={swatches} />
        <label>
          <small>Finish</small>
          <select className="am-directory">
            <option>Matte</option>
            <option>Gloss</option>
          </select>
        </label>
      </div>
    ),
    example(
      "Checkbox & radio group",
      "Forms",
      <div className="am-stack">
        <div className="am-row">
          <h3>Output</h3>
          <small>Print / 03</small>
        </div>
        <label className="am-row">
          Auto balance <Lever />
        </label>
        <label>
          <Tick defaultChecked />
          Crop marks
        </label>
        <label>
          <Tick />
          Include bleed
        </label>
        <label>
          <Tick disabled />
          Spot varnish
        </label>
        <hr />
        <Radios
          label="Resolution"
          items={["1×", "2×", "3×"]}
          defaultValue="2×"
        />
      </div>
    ),
    example(
      "Date picker & range slider",
      "Forms",
      <div className="am-stack">
        <DatePicker />
        <Scale
          label="Exposure"
          defaultValue={[18, 72]}
          minStepsBetweenThumbs={1}
        />
      </div>
    ),
    example("Tabs & toggle group", "Navigation", <Elements />),
    example("Data table & pagination", "Data display", <Ledger rows={rows} />),
    example(
      "Identity card",
      "Data display",
      <Identity name="Noa Ellis" role="Visual research" code="AX–0431" />,
      "full"
    ),
    example(
      "Dialog, sheet & drawer",
      "Overlays",
      <div className="am-stack am-proofs">
        <header className="am-row">
          <small>Plate / 03</small>
          <small>Proof</small>
        </header>
        <Print scene={2} />
        <Overlay title="Plate preview" trigger={<Button>Open dialog</Button>}>
          <Print scene={2} />
        </Overlay>
        <Overlay
          sheet
          title="Specifications"
          trigger={<Button kind="quiet">Open sheet</Button>}
        >
          <Print />
          <p>Alpine Studies · 300 dpi</p>
          <hr />
          <Stamp type="category">Ultramarine</Stamp>
        </Overlay>
        <Tray
          title="Export settings"
          trigger={<Button kind="quiet">Open drawer</Button>}
        >
          <Radios
            label="Format"
            items={["PDF", "SVG", "PNG"]}
            defaultValue="PDF"
          />
        </Tray>
      </div>
    ),
    example(
      "Alerts & toast",
      "Feedback",
      <div className="am-stack">
        <Notice tone="success">All changes saved</Notice>
        <Notice tone="info">A new edition is available</Notice>
        <Notice tone="warning">Low ink level</Notice>
        <Notice tone="error">Missing source file</Notice>
        <Button kind="quiet" onClick={() => say("Preview ready")}>
          Show toast
        </Button>
      </div>
    ),
    example("Progress, spinner & skeleton", "Feedback", <Loading />),
    example(
      "Command palette",
      "Overlays",
      <div className="am-stack am-command-index">
        <div className="am-row">
          <small>Directory</small>
          <kbd>⌘ K</kbd>
        </div>
        <h3>
          Command
          <br />
          index
        </h3>
        <Button
          kind="quiet"
          onClick={() => {
            setShortcut(false)
            palette(true)
          }}
        >
          <Search /> Find a component
        </Button>
      </div>
    ),
    example(
      "Dropdown, menubar & context menu",
      "Overlays",
      <Menus
        options={{
          "New edition": () => say("New edition preview"),
          "Toggle theme": switchTheme,
          Search: () => {
            setShortcut(false)
            palette(true)
          },
          "Change layout": () => layout(!list),
        }}
      />
    ),
    example(
      "Popover, tooltip & hover card",
      "Overlays",
      <div className="am-stack am-contributor">
        <small>Contributor / 04</small>
        <Profile name="Noa Ellis" role="Visual research" seed={3} />
        <hr />
        <div className="am-flex">
          <Annotation
            title="About this print"
            trigger={<Button kind="quiet">Specifications</Button>}
          >
            <p>Two inks on uncoated paper</p>
          </Annotation>
          <Hint label="Edition 01 · 2026">
            <Button kind="icon" aria-label="Edition">
              <Info />
            </Button>
          </Hint>
        </div>
      </div>
    ),
    example(
      "Form & validation",
      "Forms",
      <Form saved={() => say("Valid details · Demo only")} />
    ),
    example(
      "Input OTP",
      "Forms",
      <div className="am-stack">
        <h3>Verification code</h3>
        <p>Enter six digits to preview confirmation.</p>
        <Passcode onComplete={() => say("Code entered")} />
      </div>
    ),
    example(
      "Badges, tags & avatars",
      "Data display",
      <div className="am-stack">
        <div className="am-flex">
          <Stamp type="category">Design</Stamp>
          <Stamp type="version">v1.2</Stamp>
          <Stamp type="id">PX–09</Stamp>
        </div>
        <div className="am-flex">
          <Stamp type="status">Published</Stamp>
          <Stamp type="count">8</Stamp>
        </div>
        <hr />
        <small>Contributors / 04</small>
        <div className="am-avatars">
          {["Mira Chen", "Ali Soto", "Teo Reed", "Noa Ellis"].map((x, i) => (
            <Portrait name={x} seed={i} key={x} />
          ))}
        </div>
      </div>
    ),
    example(
      "Accordion",
      "Navigation",
      <Chapters
        items={{
          Materials: "Uncoated stock with visible grain.",
          Process: "Printed in two passes.",
          Edition: "Twenty-four numbered copies.",
        }}
      />
    ),
    example(
      "Sidebar & collapsible",
      "Navigation",
      <Sidebar
        items={["Overview", "Collections", "Objects", "Notes"]}
        onChange={(x) => say(x + " selected")}
      />
    ),
    example(
      "Breadcrumbs & navigation",
      "Navigation",
      <nav className="am-flex am-crumbs">
        <button onClick={() => filter(0)}>
          <ActionText>Library</ActionText>
        </button>
        <ChevronRight />
        <button onClick={() => filter(4)}>
          <ActionText>Navigation</ActionText>
        </button>
        <ChevronRight />
        <b aria-current="page">Index</b>
      </nav>
    ),
    example(
      "Carousel & aspect ratio",
      "Data display",
      <Slides titles={["Summit", "Phase", "Orbit"]} />
    ),
    example(
      "Resizable panels & scroll area",
      "Data display",
      <Split
        first={<Print scene={1} />}
        second={
          <Scroll>
            {inks.concat(inks).map((x, i) => (
              <p key={i}>
                {i + 1} / {x}
              </p>
            ))}
          </Scroll>
        }
      />
    ),
    example("Status card", "Feedback", <ProgressCard />),
    example(
      "Feature card",
      "Data display",
      <Feature title="Optical forms">
        <p>Studies in density and repetition.</p>
      </Feature>,
      "full"
    ),
    example(
      "Editorial card",
      "Data display",
      <Editorial title="The shape of sound">
        <p>Notes on the hidden structure of field recordings.</p>
      </Editorial>,
      "full"
    ),
    example(
      "Empty state",
      "Feedback",
      <Blank title="No plates yet">
        <p>Choose a collection to start.</p>
        <Button
          kind="quiet"
          onClick={() => {
            filter(3)
            window.scrollTo(0, 0)
          }}
        >
          Browse collections
        </Button>
      </Blank>
    ),
    example(
      "Error state",
      "Feedback",
      <Blank error title="Print unavailable">
        <p>The original plate could not be found.</p>
        <Button
          kind="quiet"
          onClick={() => {
            filter(0)
            window.scrollTo(0, 0)
          }}
        >
          Return to index
        </Button>
      </Blank>
    ),
    example(
      "Information card",
      "Data display",
      <Information
        title="Edition specs"
        fields={{
          Stock: "Cotton rag",
          Format: "A3",
          Weight: "240 gsm",
          Binding: "Sewn",
        }}
      />
    ),
    example(
      "Segmented bar chart",
      "Data display",
      <Comparison
        series={[
          { name: "Blue", values: [72, 90] },
          { name: "Coral", values: [50, 34] },
          { name: "Black", values: [42, 68] },
        ]}
      />
    ),
    example(
      "Navigation menu",
      "Navigation",
      <div className="am-stack am-browse">
        <div className="am-row">
          <small>Browse by</small>
          <small>01 — 06</small>
        </div>
        <Navigation
          groups={{
            Library: ["Forms", "Actions", "Overlays"],
            Index: ["Feedback", "Navigation", "Data display"],
          }}
          onSelect={(x) => {
            filter(groups.findIndex((g) => g === x))
            window.scrollTo(0, 0)
          }}
        />
      </div>
    ),
    example("Messages & attachments", "Actions", <Thread />),
    example(
      "Questionnaire",
      "Forms",
      <Questionnaire
        questions={[
          { prompt: "Choose a format", choices: ["A3", "A4", "A5"] },
          { prompt: "Choose a finish", choices: ["Matte", "Gloss"] },
        ]}
      />
    ),
    example(
      "Code block",
      "Data display",
      <CodeBlock
        language="CSS"
        code={
          ".plate {\n  color: var(--ink);\n  font-weight: var(--weight-medium);\n}"
        }
      />
    ),
    example(
      "Trace",
      "Feedback",
      <Trace
        steps={[
          { name: "Read artwork", ms: 18, details: "Three source plates" },
          { name: "Separate pigments", ms: 43, details: "Two ink channels" },
          { name: "Export PDF", ms: 72, details: "Six pages rendered" },
        ]}
      />
    ),
    example(
      "Account & pricing",
      "Forms",
      <div className="am-stack">
        <Entry
          label="Access key"
          type="password"
          placeholder="Enter password"
          autoComplete="off"
        />
        <div className="am-amounts">
          <Entry label="Quantity" type="number" min={1} defaultValue={12} />
          <Entry
            label="Unit price"
            type="number"
            min={0}
            step={0.01}
            leading={<b>$</b>}
            defaultValue="48.50"
            trailing={<small>USD</small>}
          />
        </div>
      </div>
    ),
    example(
      "Continuous & stepped sliders",
      "Forms",
      <div className="am-stack">
        <Scale
          label="Aperture"
          unit=" mm"
          step={0.1}
          min={1}
          max={12}
          defaultValue={[4.5]}
        />
        <Scale
          label="Print runs"
          unit="×"
          step={5}
          min={5}
          max={50}
          defaultValue={[20]}
        />
      </div>
    ),
    example("Alert dialog", "Overlays", <Draft />),
  ]
  const examples = composed ? compositions : library
  const categories = groups
    .map((name, index) => ({ name, index }))
    .filter(
      ({ name }) =>
        !composed || !["Motion lab", "Interactions", "Print"].includes(name)
    )
  function selectCategory(index: number) {
    filter(index)
    if (!composed)
      history.replaceState(
        null,
        "",
        index ? "#category/" + slug(groups[index]) : "#components"
      )
  }
  const actions = [
    {
      group: "Appearance",
      name: "Creator Studio",
      run: () => {
        location.assign("#studio")
      },
    },
    { group: "Appearance", name: "Toggle theme", run: switchTheme },
    { group: "Appearance", name: "Change layout", run: () => layout(!list) },
    ...(composed ? compositions : catalogue).map(({ name, category }, i) => ({
      name,
      group: category,
      run: () => {
        if (!composed) {
          location.hash = slug(name)
          return
        }
        filter(0)
        setTimeout(() => {
          const el = document.getElementById("artifact-" + i)
          el?.scrollIntoView({ block: "center" })
          el?.focus({ preventScroll: true })
        }, 100)
      },
    })),
  ]
  return (
    <main className="am am-gallery" data-dark={dark}>
      <style>{themeCSS(editor.theme)}</style>
      <header>
        <div className="am-wrap am-row">
          <div className="am-flex">
            <a className="am-brand" href="/">
              <svg
                viewBox="0 0 40 32"
                style={{
                  width: "var(--space-6)",
                  height: "var(--space-6)",
                }}
                aria-hidden
              >
                <g stroke="currentColor" strokeWidth="7" strokeLinecap="round">
                  <path d="M4 27L14 5M15 27L25 5M26 27l4-9M36 5v.1" />
                </g>
              </svg>
              Pixelcn
            </a>
            <nav>
              {[
                ["components", "Components"],
                ["blocks", "Blocks"],
                ["screens", "Screens"],
                ["compositions", "Compositions"],
                ["foundations", "Foundations"],
                ["studio", "Creator Studio"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  data-route={key}
                  aria-current={
                    key === "components"
                      ? !studio && !guide && !composed && !showcase
                      : key === "studio"
                        ? studio
                        : area === key
                  }
                  onClick={() => {
                    location.hash = key
                    filter(0)
                  }}
                >
                  <ActionText>{label}</ActionText>
                </button>
              ))}
            </nav>
          </div>
          <div className="am-flex">
            <button
              className="am-search"
              aria-label="Search components"
              onClick={() => {
                setShortcut(false)
                palette(true)
              }}
            >
              <Search />
              <ActionText>Search components…</ActionText>
              <kbd>⌘ K</kbd>
            </button>
            <Button kind="icon" aria-label="Toggle theme" onClick={switchTheme}>
              {dark ? <Sun /> : <Moon />}
            </Button>
          </div>
        </div>
      </header>
      {showcase ? (
        <Showcase
          key={area}
          kind={area === "screens" ? "Screens" : "Blocks"}
          route={route}
        />
      ) : studio ? (
        <Studio
          key={route}
          initial={
            route === "studio/review-desk"
              ? "Review desk"
              : catalogue.find((c) => c.id === route.slice(7))?.name
          }
          editor={editor}
          dark={dark}
        />
      ) : (
        <div className="am-wrap">
          <div
            key={
              "hero-" + (route.startsWith("category/") ? "components" : route)
            }
            className="am-row am-hero"
            data-index={!guide && !composed && !proofs}
          >
            <div>
              <small className="am-edition">
                {detail
                  ? detail.category +
                    " / " +
                    String(detail.number).padStart(2, "0")
                  : "Pixelcn / Library"}
              </small>
              <h1>
                {guide
                  ? "Foundations"
                  : composed
                    ? "Compositions"
                    : (detail?.name ??
                      (proofs
                        ? "All variants"
                        : ["Interactions", "Motion lab"].includes(groups[group])
                          ? groups[group]
                          : "Component library"))}
              </h1>
            </div>
            <div className="am-imprint">
              <a className="am-pressmark" href="#studio">
                <div className="am-row">
                  <small>{library.length} components</small>
                  <b>P / 01</b>
                </div>
                <div className="am-hatch" />
                <div className="am-row">
                  <small>Creator Studio ↗</small>
                  <small>2026</small>
                </div>
              </a>
            </div>
          </div>
          {proofs ? (
            <Proofs key={route} id={route} />
          ) : guide ? (
            <>
              <Foundations />
              <MotionExamples />
              <Sizing />
            </>
          ) : (
            <>
              <div className="am-row am-filter">
                <label className="am-category">
                  <select
                    aria-label="Filter components"
                    value={group}
                    onChange={(event) =>
                      selectCategory(Number(event.target.value))
                    }
                  >
                    {categories.map(({ name, index }) => (
                      <option key={name} value={index}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden />
                </label>
                <nav aria-label="Filter components">
                  {categories.map(({ name, index }) => (
                    <button
                      key={name}
                      aria-pressed={index === group}
                      onClick={() => selectCategory(index)}
                    >
                      <ActionText>{name}</ActionText>
                      {!index && <sup>{examples.length}</sup>}
                    </button>
                  ))}
                </nav>
                <div className="am-group">
                  {!composed && (
                    <a
                      className="am-all"
                      href={
                        groups[group] === "Interactions"
                          ? "#studio/review-desk"
                          : "#proofs"
                      }
                    >
                      {groups[group] === "Interactions"
                        ? "Review desk ↗"
                        : "Variants"}
                    </a>
                  )}
                  {[LayoutGrid, Rows2].map((Icon, i) => (
                    <Button
                      kind="icon"
                      key={i}
                      aria-label={i ? "List view" : "Grid view"}
                      aria-pressed={list === !!i}
                      onClick={() => layout(!!i)}
                    >
                      <Icon />
                    </Button>
                  ))}
                </div>
              </div>
              <div
                key={String(composed)}
                ref={bindCollection}
                className={
                  "am-grid " +
                  (composed ? "am-compositions" : "am-catalogue") +
                  (list ? " vertical" : "")
                }
              >
                {examples.map(({ name, category, body, style }, i) =>
                  group && groups[group] !== category ? null : (
                    <section
                      tabIndex={-1}
                      id={"artifact-" + i}
                      key={name}
                      data-component={composed ? undefined : slug(name)}
                      data-figure={i + 1}
                    >
                      <div
                        ref={observeExample}
                        data-plate={composed ? i + 1 : undefined}
                        className={"am-cell " + (style ?? "")}
                      >
                        {body}
                      </div>
                      {!composed ? (
                        <a className="am-caption" href={"#" + slug(name)}>
                          <small>{String(i + 1).padStart(3, "0")} /</small>
                          {name}
                          <ArrowUpRight />
                        </a>
                      ) : (
                        <Overlay
                          title={name}
                          trigger={
                            <button className="am-caption">
                              <small>{String(i + 1).padStart(3, "0")} /</small>
                              <ActionText>{name}</ActionText>
                            </button>
                          }
                        >
                          <div
                            data-plate={i + 1}
                            className={"am-cell " + (style ?? "")}
                          >
                            {body}
                          </div>
                        </Overlay>
                      )}
                    </section>
                  )
                )}
              </div>
            </>
          )}
        </div>
      )}
      <Palette
        shortcut={shortcut}
        open={open}
        setOpen={palette}
        actions={actions}
      />
      <footer className="am-wrap am-row am-publishing">
        <small>Pixelcn / System 01</small>
        <a href="/artifact/source">Source ↗</a>
        <a href="/docs/installation">Docs ↗</a>
        <a href="/classic">shadcn/ui ↗</a>
      </footer>
      {message.text && <Notifications message={message} />}
    </main>
  )
}
