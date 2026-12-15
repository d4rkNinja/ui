"use client"

import { useState } from "react"
import { Heart, Minus, Plus, Star, ThumbsUp } from "lucide-react"

import { Button } from "./controls"
import { Print } from "./graphics"
import {
  AnimatedCounter,
  CardStack,
  CopyButton,
  EmptyState,
  ExpandableSearch,
  Gauge,
  HoldToConfirm,
  ImageCompare,
  OnboardingChecklist,
  ReactionBar,
  RulerSlider,
  SwipeActions,
} from "./interactions"
import type { Spec } from "./spec"

const plates = ["Ridge line", "Interference", "Orbit"].map((title, i) => ({
  title,
  id: String(i),
  subtitle: "P / 0" + (i + 1),
  art: <Print scene={i} />,
}))
function FirstRun({ search = false }: { search?: boolean }) {
  const [ready, set] = useState(false)
  return (
    <EmptyState
      kind={ready ? "complete" : search ? "search" : "folder"}
      title={
        ready
          ? search
            ? "3 plates found"
            : "Collection created"
          : search
            ? "No plates found"
            : "Start a collection"
      }
      description={
        ready
          ? search
            ? plates.map((p) => p.title).join(" · ")
            : "Your first collection is ready for artwork."
          : search
            ? "No plates match the active color filter."
            : "Keep related prints, proofs and editions in one place."
      }
      action={
        <Button kind={ready ? "quiet" : "solid"} onClick={() => set(!ready)}>
          {ready
            ? search
              ? "Reapply filter"
              : "Remove collection"
            : search
              ? "Clear filter"
              : "Create collection"}
        </Button>
      }
    />
  )
}
function Inbox() {
  const [empty, set] = useState(true)
  return empty ? (
    <EmptyState
      kind="inbox"
      title="Inbox cleared"
      description="All three proofs have been reviewed."
      action={
        <Button kind="quiet" onClick={() => set(false)}>
          View archive
        </Button>
      }
    />
  ) : (
    <div className="am-stack">
      {plates.map((p) => (
        <div key={p.id} className="am-row am-ix-entry">
          {p.title}
          <small>Reviewed</small>
        </div>
      ))}
      <Button onClick={() => set(true)}>Back to inbox</Button>
    </div>
  )
}
function SearchDemo() {
  const [query, set] = useState("")
  const result = plates.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  )
  return (
    <div className="am-stack">
      <small>Find a plate</small>
      <ExpandableSearch label="Search plates" value={query} onChange={set} />
      {result.map((p) => (
        <div key={p.id} className="am-row am-ix-entry">
          {p.title}
          <small>{p.subtitle}</small>
        </div>
      ))}
      {!result.length && (
        <EmptyState
          title="No matching plates"
          kind="search"
          description="Try a different title."
          action={<Button onClick={() => set("")}>Clear search</Button>}
        />
      )}
    </div>
  )
}
function Compare() {
  const [value, set] = useState(46)
  return (
    <ImageCompare
      label="Compare dot patterns"
      beforeLabel="Spiral"
      afterLabel="Sphere"
      before={<Print scene={1} />}
      after={<Print scene={2} />}
      value={value}
      onChange={set}
    />
  )
}
function Deck() {
  const [index, set] = useState(0)
  return <CardStack items={plates} current={index} onChange={set} />
}
function Approval() {
  const [approved, set] = useState(false)
  return (
    <div className="am-stack">
      <div className="am-row">
        <strong>Ridge line</strong>
        <small>{approved ? "Approved" : "Proof 03"}</small>
      </div>
      {approved ? (
        <Button kind="quiet" onClick={() => set(false)}>
          Undo approval
        </Button>
      ) : (
        <HoldToConfirm label="Approve proof" onConfirm={() => set(true)} />
      )}
    </div>
  )
}
function Archive() {
  const [archived, set] = useState(false)
  return (
    <div className="am-stack">
      <small>Swipe left or open the menu</small>
      {archived ? (
        <div className="am-row">
          Archived
          <Button kind="quiet" onClick={() => set(false)}>
            Undo
          </Button>
        </div>
      ) : (
        <SwipeActions
          label="Proof actions"
          actions={
            <Button size="small" onClick={() => set(true)}>
              Archive
            </Button>
          }
        >
          <div className="am-stack">
            <strong>Offset study</strong>
            <small>Today / 09:41</small>
          </div>
        </SwipeActions>
      )}
    </div>
  )
}
function Ruler() {
  const [value, set] = useState(64)
  return (
    <RulerSlider
      label="Image width"
      value={value}
      min={10}
      max={150}
      unit=" mm"
      onChange={set}
    />
  )
}
function Counter() {
  const [count, set] = useState(980)
  return (
    <div className="am-stack">
      <small>Edition size</small>
      <div className="am-row">
        <Button
          kind="icon"
          disabled={count <= 0}
          aria-label="Remove 20 copies"
          onClick={() => set(count - 20)}
        >
          <Minus />
        </Button>
        <output className="am-ix-total">
          <AnimatedCounter value={count} />
        </output>
        <Button
          kind="icon"
          disabled={count >= 10000}
          aria-label="Add 20 copies"
          onClick={() => set(count + 20)}
        >
          <Plus />
        </Button>
      </div>
    </div>
  )
}
function Capacity() {
  const [n, set] = useState(68)
  return (
    <div className="am-stack">
      <Gauge label="Storage" value={n} />
      <div className="am-ix-pair">
        <Button
          kind="quiet"
          disabled={n === 0}
          onClick={() => set(Math.max(n - 12, 0))}
        >
          Free space
        </Button>
        <Button disabled={n === 100} onClick={() => set(Math.min(n + 12, 100))}>
          Add files
        </Button>
      </div>
    </div>
  )
}
function Checklist() {
  const [done, set] = useState(["Connect printer"])
  return (
    <OnboardingChecklist
      title="Prepare the press"
      items={[
        "Connect printer",
        "Load paper",
        "Calibrate colors",
        "Print test strip",
      ].map((title) => ({ id: title, title, done: done.includes(title) }))}
      onToggle={(id) =>
        set(done.includes(id) ? done.filter((x) => x !== id) : [...done, id])
      }
    />
  )
}
function Reactions() {
  const [votes, set] = useState<string[]>([])
  return (
    <div className="am-stack">
      <strong>Field notes / Edition 06</strong>
      <ReactionBar
        items={[
          { id: "like", label: "Like", icon: <ThumbsUp />, count: 9 },
          { id: "heart", label: "Love", icon: <Heart />, count: 4 },
          { id: "star", label: "Star", icon: <Star />, count: 2 },
        ].map((r) => ({
          ...r,
          count: r.count + Number(votes.includes(r.id)),
          active: votes.includes(r.id),
        }))}
        onToggle={(id) =>
          set(
            votes.includes(id) ? votes.filter((v) => v !== id) : [...votes, id]
          )
        }
      />
    </div>
  )
}
export function ReviewDesk() {
  const [query, search] = useState(""),
    [approved, save] = useState<string[]>([]),
    [index, select] = useState(0)
  const pending = plates.filter(
    (p) =>
      !approved.includes(p.id) &&
      p.title.toLowerCase().includes(query.toLowerCase())
  )
  const done = approved.length === plates.length
  const current = Math.min(index, pending.length - 1)
  function reset() {
    search("")
    select(0)
  }
  return (
    <div className="am-ix-review">
      <div className="am-row">
        <strong>Print review</strong>
        <small role="status">
          {approved.length} / {plates.length} approved
        </small>
      </div>
      <ExpandableSearch
        value={query}
        label="Find a proof"
        onChange={(q) => {
          search(q)
          select(0)
        }}
      />
      {pending.length ? (
        <>
          <CardStack items={pending} current={current} onChange={select} />
          <div className="am-ix-pair">
            <Button
              onClick={() => {
                save([...approved, pending[current].id])
                select(0)
              }}
            >
              Approve {pending[current].title}
            </Button>
            <CopyButton text={pending[current].title} label="Copy title" />
          </div>
        </>
      ) : (
        <EmptyState
          kind={done ? "complete" : "search"}
          title={done ? "All proofs approved" : "No matching proofs"}
          description={
            done
              ? "The edition is ready to print."
              : "Clear your search to see the remaining queue."
          }
          action={
            <Button
              onClick={() => {
                if (done) save([])
                reset()
              }}
            >
              {done ? "Restart review" : "Clear search"}
            </Button>
          }
        />
      )}
      {approved.length > 0 && !done && (
        <Button
          kind="quiet"
          onClick={() => {
            save(approved.slice(0, -1))
            reset()
          }}
        >
          Undo last approval
        </Button>
      )}
    </div>
  )
}

export const interactionSpecs = {
  "Empty State": {
    category: "Interactions",
    summary:
      "Give an empty collection a next step. The icon and text change in place as records arrive or filters clear.",
    variants: {
      "First use": <FirstRun />,
      "No results": <FirstRun search />,
      Inbox: <Inbox />,
    },
  },
  "Card Stack": {
    category: "Interactions",
    summary:
      "Review one proof at a time. Swipe horizontally or use the arrow buttons.",
    variants: { Contact: <Deck />, "Approval queue": <ReviewDesk /> },
  },
  "Image Compare": {
    category: "Interactions",
    summary: "Drag the divider or use the arrow keys to compare two layers.",
    variants: { Patterns: <Compare /> },
  },
  "Hold To Confirm": {
    category: "Interactions",
    summary:
      "Hold to approve, release early to cancel. Keyboard users can confirm with two presses.",
    variants: { Approval: <Approval /> },
  },
  "Swipe Actions": {
    category: "Interactions",
    summary:
      "Reveal row actions with a swipe or menu. Escape closes the action tray.",
    variants: { Archive: <Archive /> },
  },
  "Copy Button": {
    category: "Interactions",
    summary: "Copy an identifier and display the clipboard result.",
    variants: {
      Identifier: (
        <div className="am-ix-pair">
          <code>PX-016-B</code>
          <CopyButton text="PX-016-B" />
        </div>
      ),
    },
  },
  "Expandable Search": {
    category: "Interactions",
    summary:
      "Open a search field in a compact toolbar. Escape clears the query and returns focus.",
    variants: { Index: <SearchDemo /> },
  },
  "Ruler Slider": {
    category: "Interactions",
    summary: "Adjust a measurement against a centered registration line.",
    variants: { Millimeters: <Ruler /> },
  },
  "Animated Counter": {
    category: "Interactions",
    summary:
      "Roll only the digits that change while keeping the formatted value available to screen readers.",
    variants: { Copies: <Counter /> },
  },
  Gauge: {
    category: "Interactions",
    summary:
      "Track a bounded quantity with a moving pointer and a numeric readout.",
    variants: { Capacity: <Capacity /> },
  },
  "Reaction Bar": {
    category: "Interactions",
    summary: "Toggle independent reactions and update their totals.",
    variants: { Votes: <Reactions /> },
  },
  "Onboarding Checklist": {
    category: "Interactions",
    summary: "Check and undo tasks while a segmented bar tracks completion.",
    variants: { Setup: <Checklist /> },
  },
} satisfies Record<string, Spec>
