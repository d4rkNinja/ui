"use client"

import { useRef, useState } from "react"
import { Check, Inbox, Search, StickyNote, Undo2 } from "lucide-react"

import { Button, Entry, Paper, Segments } from "./controls"

const levels = ["Low", "Normal", "High"]
export function PriorityPicker({
  value,
  onChange,
}: {
  value: number
  onChange: (level: number) => void
}) {
  return (
    <div className="am-dp-level" role="group" aria-label="Priority">
      <span style={{ transform: "translateX(" + value * 100 + "%)" }} />
      {levels.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={value === i}
          onClick={() => onChange(i)}
        >
          <i aria-hidden>
            {levels.map((v, j) => (
              <b
                key={v}
                style={{
                  opacity: j <= i ? 1 : 0.25,
                  height: (j + 1) * 33 + "%",
                }}
              />
            ))}
          </i>
          {label}
        </button>
      ))}
    </div>
  )
}
export function ResolutionToggle({
  resolved,
  onChange,
}: {
  resolved: boolean
  onChange: (next: boolean) => void
}) {
  return (
    <Button
      kind={resolved ? "quiet" : "solid"}
      onClick={() => onChange(!resolved)}
    >
      <span className="am-dp-icon" key={String(resolved)}>
        {resolved ? <Undo2 /> : <Check />}
      </span>
      {resolved ? "Reopen" : "Resolve"}
    </Button>
  )
}
export type DispatchMessage = {
  kind: "Reply" | "Note" | "Request"
  body: string
}
export function ReplyComposer({
  onPost,
}: {
  onPost: (message: DispatchMessage) => void
}) {
  const [mode, set] = useState("Reply"),
    [draft, edit] = useState({ Reply: "", Note: "" })
  const input = useRef<HTMLTextAreaElement>(null)
  const kind = mode === "Reply" ? "Reply" : "Note"
  const text = draft[kind]
  function change(value: string) {
    edit({ ...draft, [kind]: value })
  }
  function post() {
    if (!text.trim()) return
    onPost({ kind, body: text.trim() })
    change("")
    input.current?.focus()
  }
  return (
    <div className="am-dp-compose" data-note={kind === "Note"}>
      <Segments
        size="small"
        label="Message type"
        items={["Reply", "Note"]}
        value={mode}
        onValueChange={set}
      />
      <Paper
        label={kind + " draft"}
        maxLength={1000}
        ref={input}
        rows={3}
        placeholder={kind === "Note" ? "Add a private note…" : "Write a reply…"}
        value={text}
        onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          if (
            (e.metaKey || e.ctrlKey) &&
            e.key === "Enter" &&
            !e.nativeEvent.isComposing
          ) {
            e.preventDefault()
            post()
          }
        }}
      />
      <div className="am-dp-row">
        <Button
          kind="text"
          size="small"
          onClick={() => {
            change(
              text +
                (text ? " " : "") +
                (kind === "Note"
                  ? "Check with the print team."
                  : "Thanks for reaching out. I'll check with the studio.")
            )
            input.current?.focus()
          }}
        >
          + Template
        </Button>
        <Button size="small" disabled={!text.trim()} onClick={post}>
          {kind === "Note" ? "Add note" : "Post reply"}
        </Button>
      </div>
    </div>
  )
}
export type DispatchTicket = {
  id: string
  name: string
  subject: string
  priority: number
  resolved: boolean
  messages: DispatchMessage[]
}
const initial: DispatchTicket[] = [
  [
    "Mira Sen",
    "Adjust the paper stock",
    "Can we switch the twenty A3 prints to uncoated stock before you start the run?",
    2,
  ],
  [
    "Ada Brooks",
    "Missing tracking link",
    "My order shipped on Tuesday. Could I get a tracking link?",
    1,
  ],
  [
    "Leo Park",
    "Foil on the title page",
    "Could you send a sample of the silver foil?",
    0,
  ],
  [
    "Jules Roy",
    "Reprint request",
    "Two posters arrived with folded corners. Could we reprint them?",
    2,
  ],
  [
    "Emi Chen",
    "Proof approved",
    "The new contrast looks great. Ready for press!",
    1,
  ],
].map(([name, subject, body, priority], i) => ({
  name: String(name),
  id: "P-" + (425 - i),
  subject: String(subject),
  priority: Number(priority),
  resolved: i === 4,
  messages: [{ kind: "Request", body: String(body) }],
}))

export function TriageQueue({
  tickets,
  selected,
  onSelect,
}: {
  tickets: DispatchTicket[]
  selected: string
  onSelect: (id: string) => void
}) {
  const [query, search] = useState(""),
    [filter, set] = useState("All")
  const results = tickets.filter(
    (t) =>
      (filter === "All" || (filter === "Done") === t.resolved) &&
      [t.name, t.subject, t.id]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  return (
    <div className="am-dp-queue">
      <Entry
        leading={<Search />}
        type="search"
        label="Search inbox"
        placeholder="Name, subject or ID"
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      <Segments
        size="small"
        label="Ticket status"
        items={["All", "Open", "Done"]}
        value={filter}
        onValueChange={set}
      />
      {results.length === 0 ? (
        <div role="status">
          No matching requests.{" "}
          <Button
            kind="text"
            onClick={() => {
              search("")
              set("All")
            }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        results.map((t) => (
          <button
            className="am-dp-ticket"
            key={t.id}
            type="button"
            aria-current={selected === t.id ? "true" : undefined}
            onClick={() => onSelect(t.id)}
          >
            <small className="am-dp-row">
              <span>{t.id}</span>
              {t.resolved ? "Resolved" : levels[t.priority] + " priority"}
            </small>
            <strong>{t.subject}</strong>
            <span>{t.name}</span>
          </button>
        ))
      )}
    </div>
  )
}
export function ConversationPanel({
  ticket,
  onChange,
}: {
  ticket: DispatchTicket
  onChange: (next: DispatchTicket) => void
}) {
  const thread = useRef<HTMLDivElement>(null)
  return (
    <div className="am-dp-panel" key={ticket.id}>
      <div className="am-dp-row">
        <small>
          {ticket.id} / {ticket.resolved ? "Resolved" : "Open"}
        </small>
        <ResolutionToggle
          resolved={ticket.resolved}
          onChange={(resolved) => onChange({ ...ticket, resolved })}
        />
      </div>
      <h3>{ticket.subject}</h3>
      <PriorityPicker
        value={ticket.priority}
        onChange={(priority) => onChange({ ...ticket, priority })}
      />
      <div
        role="log"
        aria-label="Messages"
        className="am-dp-thread"
        tabIndex={0}
        ref={thread}
      >
        {ticket.messages.map(({ kind, body }, i) => (
          <div key={i} data-kind={kind}>
            <small>
              {kind === "Request" ? (
                ticket.name
              ) : kind === "Reply" ? (
                "You"
              ) : (
                <>
                  <StickyNote /> Private note
                </>
              )}
            </small>
            <p>{body}</p>
          </div>
        ))}
      </div>
      {ticket.resolved ? (
        <p role="status">Resolved. Reopen to continue the conversation.</p>
      ) : (
        <ReplyComposer
          onPost={(m) => {
            onChange({ ...ticket, messages: [...ticket.messages, m] })
            requestAnimationFrame(() => {
              if (thread.current)
                thread.current.scrollTop = thread.current.scrollHeight
            })
          }}
        />
      )}
    </div>
  )
}
export function DispatchInbox({
  view = "Both",
  tickets = initial,
}: {
  view?: "Both" | "Queue" | "Panel"
  tickets?: DispatchTicket[]
}) {
  const [items, update] = useState(tickets),
    [selected, select] = useState(tickets[0]?.id)
  const active = items.find((t) => t.id === selected)
  const panel = useRef<HTMLDivElement>(null)
  if (!active) return <p>Inbox clear</p>
  return (
    <div className="am-dp">
      {view === "Both" && (
        <div className="am-dp-row">
          <strong>
            <Inbox /> Dispatch
          </strong>
          <small aria-live="polite">
            {items.filter((t) => !t.resolved).length} open / Local preview
          </small>
        </div>
      )}
      <div className={view === "Both" ? "am-dp-grid" : ""}>
        {view !== "Panel" && (
          <TriageQueue
            tickets={items}
            selected={selected}
            onSelect={(id) => {
              select(id)
              panel.current?.focus({ preventScroll: true })
              panel.current?.scrollIntoView({ block: "nearest" })
            }}
          />
        )}
        {view !== "Queue" && (
          <div tabIndex={-1} ref={panel}>
            <ConversationPanel
              ticket={active}
              onChange={(next) =>
                update(items.map((t) => (t.id === next.id ? next : t)))
              }
            />
          </div>
        )}
      </div>
    </div>
  )
}
