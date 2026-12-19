"use client"

import { useState } from "react"
import {
  Archive,
  Bell,
  Columns3,
  Folder,
  LayoutGrid,
  Minus,
  Plus,
  RotateCcw,
  Star,
} from "lucide-react"

import { Button, Entry, Lever } from "./controls"
import { Screen } from "./graphics"
import type { Spec } from "./spec"
import {
  ApplicationShell,
  CommandCenter,
  DashboardGrid,
  DockNavigation,
  FileExplorer,
  FloatingActionToolbar,
  KanbanBoard,
  MasterDetail,
  MobileNavigation,
  NotificationCenter,
  ResponsiveSidebar,
  SettingsLayout,
  SplitView,
  StatusBar,
  type ExplorerEntry,
  type WorkspaceNotice,
} from "./workspace"

const sections = [
  { id: "overview", label: "Overview", icon: <LayoutGrid /> },
  { id: "board", label: "Queue", icon: <Columns3 /> },
  { id: "files", label: "Files", icon: <Folder /> },
  { id: "inbox", label: "Inbox", icon: <Bell /> },
]
const stages = [
  { id: "draft", label: "Draft" },
  { id: "proof", label: "Proof" },
  { id: "print", label: "Print" },
]
const jobs = [
  {
    id: "001",
    title: "North pier",
    column: "draft",
    detail: <small>Plate 01 / Cyan</small>,
  },
  {
    id: "002",
    title: "Sea wall",
    column: "proof",
    detail: <small>Plate 02 / Black</small>,
  },
  {
    id: "003",
    title: "Breakwater",
    column: "print",
    detail: <small>Plate 03 / Duotone</small>,
  },
]
const messages = [
  {
    id: "1",
    title: "Sea wall",
    description: "Proof requested",
    time: "11:42",
    date: "2026-05-12",
    category: "Review",
    read: false,
  },
  {
    id: "2",
    title: "Breakwater",
    description: "Sent to press",
    time: "10:24",
    date: "2026-05-11",
    category: "Production",
    read: true,
  },
]

function Queue({ initial = jobs }: { initial?: typeof jobs }) {
  const [items, update] = useState(initial)
  return (
    <KanbanBoard
      columns={stages}
      items={items}
      onMove={(id, column) =>
        update((old) =>
          old.map((item) => (item.id === id ? { ...item, column } : item))
        )
      }
    />
  )
}
function Inbox({
  initial = [
    ...messages,
    {
      id: "3",
      title: "Catalogue",
      description: "Ava shared a new version",
      date: "2026-05-09",
      category: "Sharing",
      read: false,
    },
    {
      id: "4",
      title: "North pier",
      description: "Changes approved",
      date: "2026-05-08",
      category: "Review",
      read: true,
    },
  ],
}: {
  initial?: WorkspaceNotice[]
}) {
  const [items, update] = useState(initial)
  return <NotificationCenter items={items} onChange={update} />
}

const files = [
  {
    id: "artwork",
    name: "Plates",
    children: [
      {
        id: "originals",
        name: "Originals",
        children: [
          { id: "original", name: "North pier.tif", metadata: "22 MB" },
        ],
      },
      { id: "contact", name: "Contact sheet.pdf", metadata: "3 MB" },
    ],
  },
  {
    id: "exports",
    name: "Exports",
    children: [{ id: "cover", name: "Cover.pdf", metadata: "2 MB" }],
  },
  { id: "index", name: "Catalogue.csv", metadata: "8 KB" },
]
function Library({ items = files }: { items?: ExplorerEntry[] }) {
  const [entries, updateEntries] = useState<ExplorerEntry[]>(items)
  const [file, open] = useState<ExplorerEntry>()
  return (
    <div className="am-stack">
      <FileExplorer
        items={entries}
        onChange={updateEntries}
        selected={file?.id}
        onOpen={open}
      />
      {file && (
        <StatusBar tone="info" status={file.name}>
          <small>{file.metadata}</small>
        </StatusBar>
      )}
    </div>
  )
}

function Reading({
  title,
  value,
  note,
  level,
}: {
  title: string
  value: string
  note: string
  level: number
}) {
  return (
    <div className="am-ws-card">
      <small>{title}</small>
      <Screen level={level} />
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  )
}
function Dashboard({ items = jobs }: { items?: typeof jobs }) {
  return (
    <DashboardGrid minWidth="5em">
      {stages.map((stage) => {
        const count = items.filter((item) => item.column === stage.id).length
        return (
          <Reading
            key={stage.id}
            title={stage.label}
            value={count.toString().padStart(2, "0")}
            note={
              stage.id === "print"
                ? "In production"
                : stage.id === "proof"
                  ? "Awaiting review"
                  : "In progress"
            }
            level={items.length ? (count / items.length) * 100 : 0}
          />
        )
      })}
    </DashboardGrid>
  )
}

export function WorkspaceDemo() {
  const [entries, updateEntries] = useState<ExplorerEntry[]>(files)
  const [current, go] = useState("overview")
  const [items, update] = useState(jobs)
  const [notices, setNotices] = useState<WorkspaceNotice[]>(messages)
  const [file, open] = useState<ExplorerEntry>()
  const unread = notices.filter((n) => !n.read).length
  const navigation = {
    items: sections.map((item) =>
      item.id === "inbox" ? { ...item, count: unread } : item
    ),
    current,
    onNavigate: go,
  }
  const queue = (
    <KanbanBoard
      columns={stages}
      items={items}
      onMove={(id, column) =>
        update((old) =>
          old.map((item) => (item.id === id ? { ...item, column } : item))
        )
      }
    />
  )
  return (
    <ApplicationShell
      navigation={navigation}
      header={
        <>
          <strong className="am-ws-mast">Tidewatch</strong>
          <CommandCenter
            label="Jump to"
            actions={sections.map((item) => ({
              group: "Sections",
              name: item.label,
              run: () => go(item.id),
            }))}
          />
        </>
      }
      footer={
        <StatusBar status={file?.name ?? "Local workspace"}>
          <small>{unread} unread</small>
        </StatusBar>
      }
    >
      {current === "overview" && (
        <div className="am-stack">
          <div className="am-row">
            <strong>Edition 06</strong>
            <small>Production</small>
          </div>
          <Dashboard items={items} />
          {queue}
        </div>
      )}
      {current === "board" && queue}
      {current === "files" && (
        <FileExplorer
          items={entries}
          onChange={updateEntries}
          selected={file?.id}
          onOpen={open}
        />
      )}
      {current === "inbox" && (
        <NotificationCenter items={notices} onChange={setNotices} />
      )}
    </ApplicationShell>
  )
}

function Navigate({
  mode,
  collapsed = false,
}: {
  mode: "sidebar" | "dock" | "mobile"
  collapsed?: boolean
}) {
  const [current, onNavigate] = useState("overview")
  const nav = { items: sections, current, onNavigate }
  return (
    <div className="am-stack">
      {mode === "sidebar" ? (
        <ResponsiveSidebar {...nav} defaultCollapsed={collapsed} />
      ) : mode === "dock" ? (
        <DockNavigation {...nav} />
      ) : (
        <MobileNavigation {...nav} />
      )}
      <StatusBar
        tone="info"
        status={sections.find((x) => x.id === current)!.label}
      />
    </div>
  )
}
function Tools({ start = 1 }: { start?: number }) {
  const [copies, set] = useState(start)
  const [star, toggle] = useState(false)
  return (
    <div className="am-stack">
      <output>
        {star ? "Starred / " : ""}
        {copies} {copies === 1 ? "copy" : "copies"}
      </output>
      <FloatingActionToolbar
        label="Print controls"
        actions={[
          {
            id: "remove",
            label: "Remove copy",
            disabled: copies <= 1,
            icon: <Minus />,
            onClick: () => set(copies - 1),
          },
          {
            id: "add",
            label: "Add copy",
            icon: <Plus />,
            onClick: () => set(copies + 1),
          },
          {
            id: "star",
            label: "Star order",
            icon: <Star />,
            pressed: star,
            onClick: () => toggle(!star),
          },
          {
            id: "reset",
            label: "Reset order",
            icon: <RotateCcw />,
            onClick: () => {
              set(start)
              toggle(false)
            },
          },
        ]}
      />
    </div>
  )
}
function Editor({ breakpoint }: { breakpoint?: number }) {
  const [title, edit] = useState("Tidewatch")
  return (
    <SplitView
      breakpoint={breakpoint}
      first={
        <Entry
          label="Title"
          value={title}
          onChange={(e) => edit(e.target.value)}
        />
      }
      second={
        <Reading
          title="Cover"
          value={title || "Untitled"}
          level={Math.min(title.length * 9, 100)}
          note={title.length + " characters"}
        />
      }
    />
  )
}
function Detail({ start = "001" }: { start?: string }) {
  const [current, onChange] = useState(start)
  return (
    <MasterDetail
      items={jobs.map((j) => ({
        id: j.id,
        label: j.title,
        meta: j.id,
        content: (
          <div className="am-stack">
            {j.detail}
            <strong>{j.title}</strong>
            <StatusBar tone="info" status={j.column} />
          </div>
        ),
      }))}
      current={current}
      onChange={onChange}
    />
  )
}
function Preferences({ start = "profile" }: { start?: string }) {
  const [current, onChange] = useState(start)
  return (
    <SettingsLayout
      current={current}
      onChange={onChange}
      items={[
        {
          id: "profile",
          label: "Profile",
          content: <Entry label="Studio name" defaultValue="Tidewatch" />,
        },
        {
          id: "alerts",
          label: "Alerts",
          content: (
            <label>
              <Lever defaultChecked />
              Email proofs
            </label>
          ),
        },
      ]}
    />
  )
}
function Sync({ offline = false }: { offline?: boolean }) {
  const [off, set] = useState(offline)
  return (
    <StatusBar
      tone={off ? "warning" : "success"}
      status={off ? "Paused" : "Sync active"}
    >
      <Button kind="quiet" size="small" onClick={() => set(!off)}>
        {off ? "Resume" : "Pause"}
      </Button>
    </StatusBar>
  )
}
function Commands({ recentLimit }: { recentLimit?: number }) {
  const [view, go] = useState("overview")
  return (
    <div className="am-stack">
      <CommandCenter
        recentLimit={recentLimit}
        actions={sections.map((item) => ({
          name: item.label,
          group: "Open",
          run: () => go(item.id),
        }))}
      />
      <output className="am-flex">
        <Archive />
        {sections.find((s) => s.id === view)?.label}
      </output>
    </div>
  )
}

function spec(
  summary: string,
  variants: Spec["variants"],
  surface: Spec["surface"] = "full"
): Spec {
  return { category: "Navigation", surface, summary, variants }
}
export const workspaceSpecs = {
  "Application Shell": spec(
    "Keep the selected section as a sidebar becomes mobile navigation. Move a plate to update the totals.",
    { Production: <WorkspaceDemo /> }
  ),
  "Responsive Sidebar": spec(
    "Collapse a labelled workspace rail while keeping every destination accessible by name.",
    {
      Expanded: <Navigate mode="sidebar" />,
      Compact: <Navigate mode="sidebar" collapsed />,
    }
  ),
  "Mobile Navigation": spec(
    "Switch destinations using a wrapping, thumb-friendly strip.",
    { Sections: <Navigate mode="mobile" /> },
    "plain"
  ),
  "Floating Action Toolbar": spec(
    "Adjust a print order with arrow keys and a sticky group of actions.",
    { Minimum: <Tools />, Batch: <Tools start={5} /> },
    "plain"
  ),
  "Split View": spec(
    "Edit beside a live cover. Drag the separator or use its arrow keys to resize each pane.",
    { Adaptive: <Editor />, Horizontal: <Editor breakpoint={0} /> }
  ),
  "Master Detail": spec(
    "Inspect one edition while keeping the record list in reach.",
    { Selected: <Detail />, Unselected: <Detail start="" /> }
  ),
  "Dock Navigation": spec(
    "Use a compact icon dock to switch workspace sections.",
    { Sections: <Navigate mode="dock" /> },
    "plain"
  ),
  "Status Bar": spec(
    "Show current sync state with a contextual action and polite announcements.",
    { Connected: <Sync />, Offline: <Sync offline /> }
  ),
  "Settings Layout": spec(
    "Edit preferences across sections without losing unsaved values.",
    { Profile: <Preferences />, Alerts: <Preferences start="alerts" /> }
  ),
  "Notification Center": spec(
    "Search notices by category and date. Show unread messages, mark all read or undo a dismissal.",
    { Inbox: <Inbox />, Empty: <Inbox initial={[]} /> }
  ),
  "Command Center": spec(
    "Search grouped commands by keyboard. Reopen the palette to see recent actions.",
    { History: <Commands />, Private: <Commands recentLimit={0} /> },
    "plain"
  ),
  "Dashboard Grid": spec(
    "Reflow a series of production totals according to available space.",
    {
      Edition: <Dashboard />,
      Batch: <Dashboard items={[...jobs, jobs[0], jobs[0], jobs[1]]} />,
    }
  ),
  "Kanban Board": spec(
    "Drag a proof into a stage or use the stage selector on touch screens and keyboards.",
    { Production: <Queue />, Intake: <Queue initial={jobs.slice(0, 1)} /> }
  ),
  "File Explorer": spec(
    "Drag files and folders onto a folder or breadcrumb. Use Move on touch screens. Local additions last for this demo session.",
    { Library: <Library />, Empty: <Library items={[]} /> }
  ),
} satisfies Record<string, Spec>
