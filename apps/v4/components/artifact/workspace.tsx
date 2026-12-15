"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  ArrowLeft,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  File,
  Folder,
  PanelLeft,
  Search,
  X,
} from "lucide-react"
import { Toolbar } from "radix-ui"
import { Group, Panel, Separator } from "react-resizable-panels"

import { Button, Entry } from "./controls"
import { NativeSelect } from "./forms"
import { useReorderMotion } from "./motion"
import { Palette } from "./surfaces"

export type WorkspaceLink = {
  id: string
  label: string
  icon: ReactNode
  count?: number
  disabled?: boolean
}
type NavigationProps = {
  items: readonly WorkspaceLink[]
  current: string
  onNavigate: (id: string) => void
  label?: string
}

function Links({ items, current, onNavigate }: NavigationProps) {
  return (
    <>
      {items.map((item) => (
        <button
          type="button"
          key={item.id}
          disabled={item.disabled}
          aria-current={current === item.id ? "page" : undefined}
          aria-label={
            item.count == null ? item.label : item.label + ", " + item.count
          }
          title={item.label}
          onClick={() => onNavigate(item.id)}
        >
          {item.icon}
          <span>{item.label}</span>
          {item.count != null && <small>{item.count}</small>}
        </button>
      ))}
    </>
  )
}
export function ResponsiveSidebar({
  defaultCollapsed = false,
  ...props
}: NavigationProps & { defaultCollapsed?: boolean }) {
  const [collapsed, set] = useState(defaultCollapsed)
  return (
    <div className="am-ws-rail">
      <nav
        aria-label={props.label ?? "Workspace"}
        data-collapsed={collapsed}
        className="am-ws-links"
      >
        <button
          type="button"
          aria-label="Compact navigation"
          aria-pressed={collapsed}
          onClick={() => set(!collapsed)}
        >
          <PanelLeft />
          <small>{props.label ?? "Workspace"}</small>
        </button>
        <Links {...props} />
      </nav>
    </div>
  )
}

export function MobileNavigation(props: NavigationProps) {
  return (
    <nav
      aria-label={props.label ?? "Mobile"}
      className="am-ws-links am-ws-mobile"
    >
      <Links {...props} />
    </nav>
  )
}
export function DockNavigation(props: NavigationProps) {
  return (
    <nav aria-label={props.label ?? "Dock"} className="am-ws-links am-ws-dock">
      <Links {...props} />
    </nav>
  )
}

export function ApplicationShell({
  navigation,
  header,
  children,
  footer,
}: {
  navigation?: NavigationProps
  header?: ReactNode
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="am-ws-shell">
      {header && <header>{header}</header>}
      <div>
        {navigation && <ResponsiveSidebar {...navigation} />}
        <div className="am-ws-content">{children}</div>
      </div>
      {navigation && <MobileNavigation {...navigation} />}
      {footer && <footer>{footer}</footer>}
    </div>
  )
}

export function FloatingActionToolbar({
  actions,
  label = "Selection actions",
}: {
  actions: readonly {
    id: string
    label: string
    icon: ReactNode
    onClick: () => void
    disabled?: boolean
    pressed?: boolean
  }[]
  label?: string
}) {
  return (
    <Toolbar.Root className="am-ws-actions" aria-label={label}>
      {actions.map((a) => (
        <Toolbar.Button
          key={a.id}
          aria-label={a.label}
          title={a.label}
          disabled={a.disabled}
          aria-pressed={a.pressed}
          onClick={a.onClick}
        >
          {a.icon}
        </Toolbar.Button>
      ))}
    </Toolbar.Root>
  )
}

export function StatusBar({
  status,
  tone = "success",
  children,
}: {
  status: string
  tone?: "success" | "warning" | "error" | "info"
  children?: ReactNode
}) {
  return (
    <div className="am-ws-status">
      <small role="status" data-tone={tone}>
        {status}
      </small>
      {children}
    </div>
  )
}

export function DashboardGrid({
  children,
  minWidth = "calc(5 * var(--control-medium))",
}: {
  children: ReactNode
  minWidth?: string
}) {
  return (
    <div
      className="am-ws-dashboard"
      style={{
        gridTemplateColumns:
          "repeat(auto-fit,minmax(min(100%, " + minWidth + "),1fr))",
      }}
    >
      {children}
    </div>
  )
}

// Reorient the same panels so editors and selections survive a container resize.
export function SplitView({
  first,
  second,
  label = "Resize views",
  breakpoint = 480,
}: {
  first: ReactNode
  second: ReactNode
  label?: string
  breakpoint?: number
}) {
  const root = useRef<HTMLDivElement>(null)
  const [vertical, setVertical] = useState(false)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setVertical(entry.contentRect.width < breakpoint)
    )
    observer.observe(root.current!)
    return () => observer.disconnect()
  }, [breakpoint])
  return (
    <div ref={root} className="am-ws-split" data-vertical={vertical}>
      <Group orientation={vertical ? "vertical" : "horizontal"}>
        <Panel minSize="25%">
          <div>{first}</div>
        </Panel>
        <Separator aria-label={label} />
        <Panel minSize="25%">
          <div>{second}</div>
        </Panel>
      </Group>
    </div>
  )
}

type Section = {
  id: string
  label: string
  content: ReactNode
  meta?: ReactNode
}
type Sections = {
  items: readonly Section[]
  current: string
  onChange: (id: string) => void
  label?: string
  empty?: ReactNode
}

export function MasterDetail({
  items,
  current,
  onChange,
  label = "Records",
  empty = "Select a record",
}: Sections) {
  const active = items.find((item) => item.id === current)
  return (
    <div className="am-ws-detail">
      <nav aria-label={label}>
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-current={item.id === current}
            onClick={() => onChange(item.id)}
          >
            {item.label}
            {item.meta && <small>{item.meta}</small>}
          </button>
        ))}
      </nav>
      <div>{active ? active.content : items.length ? empty : "No records"}</div>
    </div>
  )
}

export function SettingsLayout({
  items,
  current,
  onChange,
  label = "Settings",
  empty = "No settings",
}: Sections) {
  const selected = items.find((item) => item.id === current) ?? items[0]
  return (
    <div className="am-ws-detail am-ws-settings">
      <nav aria-label={label}>
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-current={selected === item}
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div>
        {items.length === 0
          ? empty
          : items.map((item) => (
              <section
                key={item.id}
                aria-label={item.label}
                hidden={selected !== item}
              >
                {item.content}
              </section>
            ))}
      </div>
    </div>
  )
}

export type WorkspaceNotice = {
  id: string
  title: string
  description?: ReactNode
  time?: string
  read: boolean
}
export function NotificationCenter({
  items,
  onChange,
  label = "Inbox",
}: {
  items: readonly WorkspaceNotice[]
  onChange: (items: WorkspaceNotice[]) => void
  label?: string
}) {
  const [unreadOnly, filter] = useState(false)
  const unread = items.filter((n) => !n.read)
  const shown = unreadOnly ? unread : items
  return (
    <section aria-label={label} className="am-ws-inbox">
      <header>
        <Bell />
        <strong>{label}</strong>
        <Button
          size="small"
          kind="quiet"
          aria-pressed={unreadOnly}
          onClick={() => filter(!unreadOnly)}
        >
          Unread ({unread.length})
        </Button>
        <Button
          size="small"
          kind="icon"
          disabled={!unread.length}
          aria-label="Mark all as read"
          title="Mark all as read"
          onClick={() => onChange(items.map((n) => ({ ...n, read: true })))}
        >
          <CheckCheck />
        </Button>
      </header>
      {shown.map((n) => (
        <div key={n.id} data-read={n.read}>
          <div>
            <strong>{n.title}</strong>
            {n.time && <small>{n.time}</small>}
            {n.description}
          </div>
          <Button
            size="small"
            kind="icon"
            aria-label={"Mark " + n.title + (n.read ? " unread" : " as read")}
            aria-pressed={n.read}
            onClick={() =>
              onChange(
                items.map((item) =>
                  item.id === n.id ? { ...item, read: !item.read } : item
                )
              )
            }
          >
            <Check />
          </Button>
          <Button
            size="small"
            kind="icon"
            aria-label={"Dismiss " + n.title}
            onClick={() => onChange(items.filter((item) => item.id !== n.id))}
          >
            <X />
          </Button>
        </div>
      ))}
      {shown.length === 0 && (
        <p role="status">{unreadOnly ? "All caught up" : "Inbox empty"}</p>
      )}
    </section>
  )
}

type WorkspaceCommand = { name: string; group: string; run: () => void }
export function CommandCenter({
  actions,
  label = "Find action",
  recentLimit = 3,
}: {
  actions: readonly WorkspaceCommand[]
  label?: string
  recentLimit?: number
}) {
  const [open, setOpen] = useState(false)
  const [recent, remember] = useState<string[]>([])

  const commands = actions.map((action) => ({
    ...action,
    run: () => {
      remember((prev) =>
        [action.name, ...prev.filter((x) => x !== action.name)].slice(
          0,
          recentLimit
        )
      )
      action.run()
    },
  }))
  const ordered = [
    ...recent.flatMap((name) =>
      commands
        .filter((action) => action.name === name)
        .map((action) => ({ ...action, group: "Recent" }))
    ),
    ...commands.filter((action) => !recent.includes(action.name)),
  ]
  return (
    <Palette
      trigger={
        <Button kind="quiet">
          <Search />
          {label}
        </Button>
      }
      open={open}
      setOpen={setOpen}
      actions={ordered}
    />
  )
}

export type KanbanItem = {
  id: string
  title: string
  column: string
  detail?: ReactNode
}
export function KanbanBoard({
  columns,
  items,
  onMove,
  label = "Board",
}: {
  columns: readonly { id: string; label: string }[]
  items: readonly KanbanItem[]
  onMove: (itemId: string, columnId: string) => void
  label?: string
}) {
  const [drag, setDrag] = useState<string>()
  const [over, hover] = useState<string>()
  const [announcement, announce] = useState("")
  const board = useRef<HTMLDivElement>(null)
  const captureTasks = useReorderMotion(board, "[data-task]")
  function clear() {
    setDrag(undefined)
    hover(undefined)
  }
  function move(item: KanbanItem, target: string, keyboard = false) {
    clear()
    if (item.column === target) return
    if (!keyboard) captureTasks()
    onMove(item.id, target)
    announce(
      item.title + " moved to " + columns.find((c) => c.id === target)?.label
    )
    if (keyboard)
      requestAnimationFrame(() =>
        board.current
          ?.querySelector<HTMLSelectElement>(
            '[data-task="' + CSS.escape(item.id) + '"] select'
          )
          ?.focus()
      )
  }
  return (
    <div role="group" aria-label={label} className="am-ws-board" ref={board}>
      <span role="status" className="am-sr">
        {announcement}
      </span>
      {columns.map((column) => {
        const cards = items.filter((item) => item.column === column.id)
        return (
          <section
            key={column.id}
            aria-label={column.label}
            data-over={over === column.id}
            onDragOver={(e) => {
              if (drag !== undefined) {
                e.preventDefault()
                hover(column.id)
              }
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null))
                hover(undefined)
            }}
            onDrop={(e) => {
              const source = items.find((item) => item.id === drag)
              if (source) {
                e.preventDefault()
                move(source, column.id)
              }
            }}
          >
            <header>
              <strong>{column.label}</strong>
              <small>{cards.length.toString().padStart(2, "0")}</small>
            </header>
            {cards.map((card) => (
              <article
                key={card.id}
                data-task={card.id}
                data-motion-id={card.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", card.title)
                  e.dataTransfer.effectAllowed = "move"
                  setDrag(card.id)
                }}
                onDragEnd={clear}
              >
                <strong>{card.title}</strong>
                {card.detail}
                <NativeSelect
                  size="small"
                  label="Stage"
                  aria-label={"Move " + card.title}
                  value={column.id}
                  onChange={(e) => move(card, e.target.value, true)}
                >
                  {columns.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </NativeSelect>
              </article>
            ))}
            {!cards.length && <small>No tasks</small>}
          </section>
        )
      })}
    </div>
  )
}

export type ExplorerEntry = {
  id: string
  name: string
  metadata?: string
  children?: readonly ExplorerEntry[]
}
export function FileExplorer({
  items,
  label = "Files",
  onOpen,
  selected,
}: {
  items: readonly ExplorerEntry[]
  label?: string
  onOpen: (file: ExplorerEntry) => void
  selected?: string
}) {
  const [path, navigate] = useState<string[]>([])
  const [query, search] = useState("")
  let entries = items
  const crumbs = [{ name: label, id: "" }]
  for (const id of path) {
    const dir = entries.find((item) => item.id === id)
    if (!dir?.children) break
    crumbs.push(dir)
    entries = dir.children
  }
  const visible = entries.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase())
  )
  function go(to: string[]) {
    navigate(to)
    search("")
  }
  return (
    <section aria-label={label} className="am-ws-files">
      <nav aria-label="Folder path">
        <Button
          kind="icon"
          disabled={crumbs.length === 1}
          aria-label="Up one folder"
          onClick={() => go(path.slice(0, crumbs.length - 2))}
        >
          <ArrowLeft />
        </Button>
        {crumbs.map((crumb, i) => (
          <button
            key={i}
            type="button"
            aria-current={i === crumbs.length - 1 ? "location" : undefined}
            disabled={i === crumbs.length - 1}
            onClick={() => go(path.slice(0, i))}
          >
            {i > 0 && <ChevronRight />}
            {crumb.name}
          </button>
        ))}
      </nav>
      <Entry
        type="search"
        label="Search this folder"
        value={query}
        onChange={(e) => search(e.target.value)}
        leading={<Search />}
      />
      {visible.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={!item.children && item.id === selected}
          onClick={() =>
            item.children
              ? go([...path.slice(0, crumbs.length - 1), item.id])
              : onOpen(item)
          }
        >
          {item.children ? <Folder /> : <File />}
          {item.name}
          <small>{item.metadata ?? item.children?.length}</small>
          {item.children && <ChevronRight />}
        </button>
      ))}
      {!visible.length && (
        <p role="status">{entries.length ? "No matches" : "Folder empty"}</p>
      )}
    </section>
  )
}
