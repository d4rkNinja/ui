"use client"

import { useState } from "react"

import {
  DispatchInbox,
  PriorityPicker,
  ReplyComposer,
  ResolutionToggle,
} from "./dispatch"
import type { Spec } from "./spec"

function PriorityDemo() {
  const [value, set] = useState(1)
  return <PriorityPicker value={value} onChange={set} />
}
function ResolveDemo() {
  const [value, set] = useState(false)
  return <ResolutionToggle resolved={value} onChange={set} />
}
function ReplyDemo() {
  const [last, set] = useState("")
  return (
    <div className="am-stack">
      <ReplyComposer onPost={(m) => set(m.kind + " / " + m.body)} />
      <p role="status" style={{ overflowWrap: "anywhere" }}>
        {last || "Local preview"}
      </p>
    </div>
  )
}
export const dispatchSpecs = {
  "Priority Picker": {
    category: "Motion lab",
    summary:
      "Slide between three priority levels with an animated selection marker.",
    variants: { Levels: <PriorityDemo /> },
  },
  "Resolution Toggle": {
    category: "Motion lab",
    summary: "Resolve or reopen a request with an animated action icon.",
    variants: { Request: <ResolveDemo /> },
  },
  "Reply Composer": {
    category: "Motion lab",
    summary:
      "Switch between reply and note drafts. Append a template or post with Ctrl or Command and Enter.",
    variants: { Draft: <ReplyDemo /> },
  },
  "Triage Queue": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Filter studio requests by state and search by subject, name or ID.",
    variants: { Requests: <DispatchInbox view="Queue" /> },
  },
  "Conversation Panel": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Manage priority, add replies and internal notes or close a conversation.",
    variants: { Thread: <DispatchInbox view="Panel" /> },
  },
  "Dispatch Inbox": {
    category: "Screens",
    surface: "full",
    summary:
      "Triage print requests, reply and resolve cases. All activity stays in this preview.",
    variants: { Support: <DispatchInbox /> },
  },
} satisfies Record<string, Spec>
