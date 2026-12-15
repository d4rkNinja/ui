"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { ArrowRight, Bookmark, Check } from "lucide-react"

import { Button, type ControlSize } from "./controls"
import {
  Bubble,
  Direction,
  Item,
  Kbd,
  Marker,
  MessageScroller,
  Separator,
} from "./documents"
import {
  Attachment,
  CodeBlock,
  Message,
  NavigationMenu,
  Questionnaire,
  Thread,
  Trace,
} from "./records"
import type { Spec } from "./spec"

function Files({ single = false }: { single?: boolean }) {
  const initial = single
    ? ["contact-sheet.tif"]
    : ["alpine-proof.pdf", "ink-profile.icc"]
  const [names, set] = useState(initial)
  return (
    <div className="am-stack">
      <header className="am-row">
        <h3>Proof files</h3>
        <small>
          {names.length} / {initial.length}
        </small>
      </header>
      {names.map((name) => (
        <Attachment
          key={name}
          name={name}
          size={name.endsWith("icc") ? 45056 : 245760}
          remove={() => set((current) => current.filter((x) => x !== name))}
        />
      ))}
      {names.length < initial.length && (
        <Button kind="text" onClick={() => set(initial)}>
          Restore files
        </Button>
      )}
    </div>
  )
}

function Exchange({ proof = false }: { proof?: boolean }) {
  const [accepted, set] = useState(false)
  return (
    <div className="am-stack">
      <Bubble variant={proof ? "outline" : "default"}>
        Can we send this plate to press?
      </Bubble>
      <Bubble
        align="end"
        variant={accepted ? "tinted" : proof ? "destructive" : "secondary"}
      >
        {accepted
          ? "Approved for print."
          : proof
            ? "Hold for corrections."
            : "Awaiting a final proof."}
      </Bubble>
      <Button kind="text" onClick={() => set(!accepted)}>
        {accepted ? "Reopen" : "Approve proof"}
      </Button>
    </div>
  )
}

function ReadingExample({ initial }: { initial: "ltr" | "rtl" }) {
  const [dir, set] = useState(initial)
  const rtl = dir === "rtl"
  return (
    <div className="am-stack">
      <Direction dir={dir} lang={rtl ? "ar" : "en"} className="am-dir-preview">
        <div className="am-row">
          <small>{rtl ? "المجموعة" : "Collection"}</small>
          <ArrowRight />
        </div>
        <h3 key={dir}>{rtl ? "دراسات جبال الألب" : "Alpine studies"}</h3>
      </Direction>
      <Button kind="quiet" onClick={() => set(rtl ? "ltr" : "rtl")}>
        {rtl ? "Read in English" : "Read in Arabic"}
      </Button>
    </div>
  )
}

function Items({ compact = false }: { compact?: boolean }) {
  const [saved, set] = useState<string[]>([])
  return (
    <div className="am-item-list">
      <div className="am-row">
        <small>Print archive</small>
        <small>{saved.length} saved</small>
      </div>
      {["North face", "Ridge line", "Summit"].map((title, i) => {
        const active = saved.includes(title)
        return (
          <Item
            key={title}
            title={title}
            density={compact ? "compact" : "regular"}
            index={"0" + (i + 1)}
            description={
              compact ? undefined : ["Etching", "Letterpress", "Risograph"][i]
            }
            action={
              <Button
                kind="icon"
                className="am-swap"
                data-confirmed={active}
                aria-label={"Save " + title}
                aria-pressed={active}
                onClick={() =>
                  set(
                    active
                      ? saved.filter((n) => n !== title)
                      : [...saved, title]
                  )
                }
              >
                <Bookmark />
                <Check />
              </Button>
            }
          />
        )
      })}
    </div>
  )
}

function Keys({ ink = false, size }: { ink?: boolean; size?: ControlSize }) {
  const [page, set] = useState(1)
  return (
    <div
      className="am-stack"
      role="group"
      aria-label="Plate navigation"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          set((page) =>
            Math.max(1, Math.min(9, page + (e.key === "ArrowLeft" ? -1 : 1)))
          )
        }
      }}
    >
      <h3 aria-live="polite">Plate 0{page}</h3>
      {["Previous", "Next"].map((label, i) => (
        <button
          type="button"
          className="am-flex am-key-demo"
          key={label}
          aria-keyshortcuts={i ? "ArrowRight" : "ArrowLeft"}
          disabled={i ? page === 9 : page === 1}
          onClick={() => set(page + (i ? 1 : -1))}
        >
          {label}
          <Kbd size={size} variant={ink ? "ink" : "default"}>
            {i ? "→" : "←"}
          </Kbd>
        </button>
      ))}
    </div>
  )
}

// Hold a disappearing sample until its disclosure has finished collapsing.
// A reversal cancels cleanup and continues from the current track size.
function RecordDisclosure({
  open,
  children,
}: {
  open: boolean
  children: ReactNode
}) {
  const panel = useRef<HTMLDivElement>(null)
  const [present, setPresent] = useState(open)
  useLayoutEffect(() => {
    if (open) {
      setPresent(true)
      return
    }
    const exits = panel.current?.getAnimations() ?? []
    if (!exits.length) {
      setPresent(false)
      return
    }
    let active = true
    Promise.allSettled(exits.map((a) => a.finished)).then(() => {
      if (active) setPresent(false)
    })
    return () => {
      active = false
    }
  }, [open])
  return (
    <div className="am-disclosure" ref={panel} inert={!open}>
      <div>{(open || present) && children}</div>
    </div>
  )
}

function Annotations({ border = false }: { border?: boolean }) {
  const [show, toggle] = useState(true)
  return (
    <div
      className="am-stack am-note-sample"
      data-state={show ? "open" : "closed"}
    >
      <Marker variant={border ? "border" : "separator"}>Revision 02</Marker>
      <h3>Plate register</h3>
      <RecordDisclosure open={show}>
        <Marker>Trim to the outer edge</Marker>
      </RecordDisclosure>
      <Button kind="quiet" aria-pressed={show} onClick={() => toggle(!show)}>
        {show ? "Hide note" : "Show note"}
      </Button>
    </div>
  )
}

function Notes({ file = false }: { file?: boolean }) {
  const [sent, set] = useState(false)
  return (
    <div className="am-reply-sample" data-state={sent ? "open" : "closed"}>
      <Message author="Noa">
        {file ? (
          <Attachment name="specimen.pdf" size={131072} />
        ) : (
          "Ready for a final review?"
        )}
      </Message>
      <RecordDisclosure open={sent}>
        <Message author="You" self>
          Received. Thank you.
        </Message>
      </RecordDisclosure>
      <Button kind="text" onClick={() => set(!sent)}>
        {sent ? "Undo reply" : "Acknowledge"}
      </Button>
    </div>
  )
}
function Sections({
  short = false,
  size,
}: {
  short?: boolean
  size?: ControlSize
}) {
  const [current, set] = useState("Plates")
  return (
    <div className="am-stack am-browse">
      <small aria-live="polite">Viewing / {current}</small>
      <NavigationMenu
        size={size}
        groups={
          short
            ? { Library: ["Plates", "Editions"] }
            : {
                Library: ["Plates", "Editions", "Notes"],
                Workspace: ["Settings", "Members", "History"],
              }
        }
        onSelect={set}
      />
    </div>
  )
}

function Rules({ vertical = false }: { vertical?: boolean }) {
  const [plain, set] = useState(false)
  return (
    <div className="am-stack">
      <div
        className={
          vertical ? "am-flex am-separation" : "am-stack am-separation"
        }
      >
        <div>
          <small>Edition</small>
          <strong>04</strong>
        </div>
        <Separator
          decorative={false}
          orientation={vertical ? "vertical" : "horizontal"}
          variant={plain ? "rule" : vertical ? "perforated" : "register"}
        />
        <div>
          <small>Copies</small>
          <strong>250</strong>
        </div>
      </div>
      <Button kind="text" onClick={() => set(!plain)}>
        {plain ? "Use printed rule" : "Use fine rule"}
      </Button>
    </div>
  )
}

const steps = [
  { name: "Read artwork", ms: 18, details: "Three source plates" },
  { name: "Separate inks", ms: 43, details: "Two ink channels" },
  { name: "Export PDF", ms: 72, details: "Six pages rendered" },
]
const questions = [
  { prompt: "Choose a format", choices: ["A3", "A4", "A5"] },
  { prompt: "Choose a finish", choices: ["Matte", "Gloss"] },
]

export const documentSpecs = {
  Attachment: {
    category: "Data display",
    summary:
      "Archive labels pair file extensions with binary sizes. Remove a file or restore the set.",
    variants: { "File set": <Files />, Single: <Files single /> },
  },
  Bubble: {
    category: "Data display",
    summary:
      "Aligned paper fragments separate prompts from replies. Approving the proof changes the reply and its ink.",
    variants: {
      Exchange: <Exchange />,
      Correction: <Exchange proof />,
      Quiet: (
        <div className="am-stack">
          <Bubble variant="muted">Draft saved locally</Bubble>
          <Bubble variant="ghost">Ready for review</Bubble>
        </div>
      ),
    },
  },
  "Code Block": {
    category: "Data display",
    surface: "stock",
    summary:
      "Line numbers stay outside copied source. Use Copy to transfer the full snippet.",
    variants: {
      CSS: (
        <CodeBlock
          language="CSS"
          code={".plate {\n  color: var(--ink);\n  padding: var(--space-2);\n}"}
        />
      ),
      TypeScript: (
        <CodeBlock
          language="TypeScript"
          code={"const total = pages.reduce(\n  (sum, n) => sum + n,\n  0\n)"}
        />
      ),
    },
  },
  Direction: {
    category: "Data display",
    summary:
      "Switch languages to mirror the reading edge, title and direction arrow together.",
    variants: {
      "Left to right": <ReadingExample initial="ltr" />,
      "Right to left": <ReadingExample initial="rtl" />,
    },
  },
  Item: {
    category: "Data display",
    surface: "plain",
    summary:
      "Indexed records support secondary copy and a trailing action. Save any print to update the count.",
    variants: { Regular: <Items />, Compact: <Items compact /> },
  },
  Kbd: {
    category: "Actions",
    summary:
      "Select a plate using the buttons or press the left and right arrow keys with focus inside this panel.",
    variants: {
      Paper: <Keys />,
      Ink: <Keys ink />,
      Small: <Keys size="small" />,
      Large: <Keys size="large" />,
    },
  },
  Marker: {
    category: "Data display",
    surface: "plain",
    summary:
      "A pigment stroke anchors a margin note. Toggle the note below the section marker.",
    variants: { Divider: <Annotations />, Border: <Annotations border /> },
  },
  Message: {
    category: "Data display",
    summary:
      "A sender mark identifies the author. Acknowledge a message to add a ruled reply.",
    variants: { Text: <Notes />, File: <Notes file /> },
  },
  "Message Scroller": {
    category: "Data display",
    summary:
      "Jump between the first and latest entries, or focus the log to scroll with the keyboard. The composer keeps notes local.",
    variants: {
      Log: (
        <MessageScroller label="Proof log">
          {[
            "Files received",
            "Checked margins",
            "Flattened layers",
            "Adjusted black point",
            "Approved separations",
            "Sent to press",
          ].map((text, i) => (
            <Message
              key={text}
              self={i % 2 === 1}
              author={i % 2 ? "You" : "Noa"}
            >
              {text}
            </Message>
          ))}
        </MessageScroller>
      ),
      Composer: <Thread />,
    },
  },
  "Navigation Menu": {
    category: "Navigation",
    surface: "stock",
    summary:
      "Indexed section counts open into directories. Choose a location to change the current section.",
    variants: {
      Directory: <Sections />,
      Small: <Sections short size="small" />,
      Large: <Sections size="large" />,
    },
  },
  Questionnaire: {
    category: "Forms",
    summary:
      "Select an answer to advance. Go back to revise a choice or edit the completed record.",
    variants: {
      "Print order": <Questionnaire questions={questions} />,
      Single: <Questionnaire questions={[questions[1]]} />,
    },
  },
  Separator: {
    category: "Data display",
    surface: "plain",
    summary:
      "Switch between a fine rule and a print divider. The registration tick or perforations follow the reading axis.",
    variants: { Horizontal: <Rules />, Vertical: <Rules vertical /> },
  },
  Trace: {
    category: "Data display",
    surface: "plain",
    summary:
      "Open a step for details. Each ink line represents its elapsed time as a share of the total.",
    variants: {
      Sequence: <Trace steps={steps} />,
      Single: <Trace steps={steps.slice(0, 1)} />,
      Empty: <Trace steps={[]} />,
    },
  },
} satisfies Record<string, Spec>
