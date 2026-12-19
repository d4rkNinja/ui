"use client"

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type SyntheticEvent,
} from "react"
import { Command } from "cmdk"
import useEmblaCarousel from "embla-carousel-react"
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  ChevronRight,
  ChevronsLeft,
  Ellipsis,
  File,
  Folder,
  Info,
  Layers,
  OctagonX,
  Plus,
  Search,
  TriangleAlert,
  X,
} from "lucide-react"
import {
  Accordion,
  AlertDialog,
  AspectRatio,
  Avatar,
  Collapsible,
  ContextMenu as Context,
  Dialog,
  HoverCard,
  DropdownMenu as Menu,
  Menubar,
  Popover,
  Portal,
  ScrollArea,
  Tabs,
  Toast,
} from "radix-ui"
import { Group, Panel, Separator } from "react-resizable-panels"
import { Drawer } from "vaul"

import { ActionText, Button } from "./controls"
import { Print, Signature } from "./graphics"
import { placement } from "./metrics"
import {
  motion,
  prefersReducedMotion,
  useExpandableSheet,
  watchStack,
} from "./motion"

export type Surface = { title: string; children: ReactNode; trigger: ReactNode }

const popperSpacing = {
  sideOffset: placement.sideOffset,
  collisionPadding: placement.collisionPadding,
}
// A zero-size Arrow lets Popper calculate the exact anchor after collision
// shifts without drawing a pointer or changing the gap to the trigger.
const originMarker = { width: 0, height: 0, "aria-hidden": true } as const
const numberLabel = (index: number) => String(index + 1).padStart(2, "0")
export function Overlay({
  title,
  children,
  trigger,
  sheet = false,
}: Surface & { sheet?: boolean }) {
  // One hook instance per overlay. `expand` is undefined under reduced
  // motion, which makes the capture below a silent no-op by construction.
  const expand = useExpandableSheet("side")
  // Capture on the way down (before Radix opens the portal) because the
  // panel does not exist yet — its rect can only be read two frames later
  // inside the hook. Plain center dialogs pass `sheet={false}` and skip the
  // morph entirely; only the `.am-panel.side` sheet morphs.
  const capture = sheet
    ? (event: SyntheticEvent) => {
        // Resolve the real button even when the click lands on an icon or
        // label padding inside it. Radix keeps its own trigger/focus/Escape
        // ownership; this only records the rect the hook morphs from.
        // Portal clicks bubble through the React tree onto this wrapper, so
        // clicks inside the open panel (toggles, close) must never capture:
        // only the press that opens the sheet starts a morph.
        const trigger =
          event.target instanceof HTMLElement
            ? (event.target.closest("button") ?? event.target)
            : null
        if (expand && trigger && !trigger.closest(".am-panel.side"))
          expand(trigger)
      }
    : undefined
  return (
    // `.am-expandable` is `display: contents` (see motion.css), so this
    // span contributes no box or layout: Radix `asChild` triggers and the
    // overlay-test.mjs size checks see the trigger exactly as if the
    // wrapper were not there. `data-expandable` marks morph opt-in.
    <span
      className="am-expandable"
      data-expandable={sheet || undefined}
      onClickCapture={capture}
    >
      <Dialog.Root>
        <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay data-edge={sheet || undefined} className="am-veil" />
          <Dialog.Content
            className={"am am-panel " + (sheet ? "side" : "")}
            aria-describedby={undefined}
          >
            <div className="am-row">
              <Dialog.Title>
                <small>{sheet ? "Record / Detail" : "View / Detail"}</small>
                {title}
              </Dialog.Title>
              <Dialog.Close asChild>
                <Button kind="icon" aria-label="Close">
                  <X />
                </Button>
              </Dialog.Close>
            </div>
            {children}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </span>
  )
}
export function Tray({ title, children, trigger }: Surface) {
  // Bottom sheet variant of the same shared morph. Vaul keeps owning the
  // drag handle, `autoFocus`, dismissal and overlay; the hook only adds a
  // trigger-sized morph above the settling slide. Same wrapper contract as
  // Overlay: layout-free span, capture-phase listener, no-op when reduced.
  const expand = useExpandableSheet("tray")
  return (
    <span
      className="am-expandable"
      data-expandable=""
      onClickCapture={(event: SyntheticEvent) => {
        // Same trigger resolution as the sheet: nearest button, else the
        // clicked element itself. Never calls Vaul APIs or preventDefault.
        // Portal clicks bubble through the React tree onto this wrapper, so
        // clicks inside the open tray (toggles, close) must never capture:
        // only the press that opens the tray starts a morph.
        const trigger =
          event.target instanceof HTMLElement
            ? (event.target.closest("button") ?? event.target)
            : null
        if (expand && trigger && !trigger.closest(".am-tray")) expand(trigger)
      }}
    >
      <Drawer.Root autoFocus>
        <Drawer.Trigger asChild>{trigger}</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay data-edge="" className="am-veil" />
          <Drawer.Content className="am am-tray" aria-describedby={undefined}>
            <Drawer.Handle />
            <header className="am-row">
              <Drawer.Title>{title}</Drawer.Title>
              <Drawer.Close asChild>
                <Button kind="icon" aria-label="Close drawer">
                  <X />
                </Button>
              </Drawer.Close>
            </header>
            <div className="am-tray-body" data-vaul-no-drag="">
              <Scroll label={title}>
                <div className="am-stack">{children}</div>
              </Scroll>
            </div>
            <footer>
              <Drawer.Close asChild>
                <Button>Done</Button>
              </Drawer.Close>
            </footer>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </span>
  )
}
export function Confirm({
  title,
  children,
  trigger,
  onConfirm,
}: Surface & { onConfirm: () => void }) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="am-veil" />
        <AlertDialog.Content className="am am-panel am-confirm">
          <AlertDialog.Title>
            <small>
              <TriangleAlert /> Confirm action
            </small>
            {title}
          </AlertDialog.Title>
          <AlertDialog.Description>{children}</AlertDialog.Description>
          <div className="am-flex">
            <AlertDialog.Cancel asChild>
              <Button kind="quiet">Cancel</Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <Button kind="danger" onClick={onConfirm}>
                Confirm
              </Button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
export function Palette({
  trigger,
  shortcut,
  actions,
  open,
  setOpen,
}: {
  trigger?: ReactNode
  shortcut?: boolean
  actions: { group: string; name: string; run: () => void; key?: string }[]
  open: boolean
  setOpen: (v: boolean) => void
}) {
  const invoker = useRef<HTMLElement | null>(null)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay
          data-shortcut={shortcut || undefined}
          data-palette=""
          className="am-veil"
        />
        <Dialog.Content
          className="am am-panel am-palette"
          onOpenAutoFocus={() => {
            const active = document.activeElement
            invoker.current = active instanceof HTMLElement ? active : null
          }}
          onCloseAutoFocus={(event) => {
            // Shortcut palettes have no Dialog.Trigger for Radix to restore.
            if (!trigger && invoker.current?.isConnected) {
              event.preventDefault()
              invoker.current.focus({ preventScroll: true })
            }
          }}
          data-shortcut={shortcut || undefined}
          aria-describedby={undefined}
        >
          <Dialog.Title className="am-sr">Command index</Dialog.Title>
          <Command label="Command directory">
            <header className="am-row">
              <small>Command directory</small>
              <small>Items / {actions.length}</small>
            </header>
            <div className="am-flex">
              <Search />
              <Command.Input
                aria-label="Find components and actions"
                placeholder="Search components and actions…"
              />
              <Dialog.Close aria-label="Close command palette">
                <kbd>Esc</kbd>
              </Dialog.Close>
            </div>
            <Command.List>
              <Command.Empty>
                No matching commands. Try a shorter search.
              </Command.Empty>
              {Array.from(new Set(actions.map((a) => a.group))).map((group) => (
                <Command.Group key={group} heading={group}>
                  {actions
                    .filter((a) => a.group === group)
                    .map((a) => (
                      <Command.Item
                        key={a.name}
                        value={a.name}
                        className="am-option"
                        onSelect={() => {
                          setOpen(false)
                          a.run()
                        }}
                      >
                        <ActionText>{a.name}</ActionText>
                        {a.key && <kbd>{a.key}</kbd>}
                      </Command.Item>
                    ))}
                </Command.Group>
              ))}
            </Command.List>
            <footer>
              <kbd>↑ ↓</kbd> Navigate <kbd>↵</kbd> Select
            </footer>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
export function Portrait({
  name,
  seed,
  photo,
  size,
}: {
  name: string
  seed: number
  photo?: string
  size?: "small" | "medium" | "large"
}) {
  return (
    <Avatar.Root className="am-avatar" data-size={size} data-ink={seed % 4}>
      <Avatar.Image src={photo} alt={name} />
      <Avatar.Fallback role="img" aria-label={name}>
        <Signature seed={seed} />
      </Avatar.Fallback>
    </Avatar.Root>
  )
}
export function Profile({
  name,
  role,
  seed,
}: {
  name: string
  role: string
  seed: number
}) {
  const [open, setOpen] = useState(false)
  const details = useId()
  return (
    <HoverCard.Root
      openDelay={placement.hoverDelay}
      open={open}
      onOpenChange={setOpen}
    >
      <HoverCard.Trigger asChild>
        <button
          type="button"
          className="am-flex"
          aria-expanded={open}
          aria-controls={open ? details : undefined}
          aria-label={name + ", " + role}
          onClick={() => setOpen(true)}
        >
          <Portrait name={name} seed={seed} />
          <ActionText>{name}</ActionText>
        </button>
      </HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Content
          id={details}
          className="am am-popup am-profile"
          {...popperSpacing}
        >
          <Signature seed={seed} />
          <small>Contributor / {numberLabel(seed)}</small>
          <h3>{name}</h3>
          <p>{role}</p>
          <HoverCard.Arrow {...originMarker} />
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  )
}
export function Annotation({ trigger, title, children }: Surface) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={title}
          className="am am-popup"
          {...popperSpacing}
        >
          <div className="am-row">
            <h3>{title}</h3>
            <Popover.Close aria-label="Close">
              <X />
            </Popover.Close>
          </div>
          {children}
          <Popover.Arrow {...originMarker} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
export function IndexTabs({
  items,
  label = "Sections",
}: {
  items: Record<string, ReactNode>
  label?: string
}) {
  const [selected, select] = useState(Object.keys(items)[0])
  const list = useRef<HTMLDivElement>(null)
  const marker = useRef<HTMLSpanElement>(null)
  const current = Object.hasOwn(items, selected)
    ? selected
    : Object.keys(items)[0]
  useLayoutEffect(() => {
    const row = list.current
    const line = marker.current
    if (!row || !line) return
    // Read geometry on selection or reflow only. The single rule retargets
    // in both axes when a narrow tab strip wraps onto another line.
    const place = (slide: boolean) => {
      const tab = row.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]'
      )
      if (!tab) {
        line.hidden = true
        return
      }
      const x = tab.offsetLeft
      const y = tab.offsetTop + tab.offsetHeight
      const width = tab.offsetWidth
      const target = `translate(${x}px, calc(${y}px - 100%)) scaleX(${width})`
      line.hidden = false
      if (line.dataset.target === target) return
      line.dataset.target = target
      line.toggleAttribute("data-slide", slide && !!line.style.transform)
      line.style.transform = target
    }
    place(true)
    const observer = new ResizeObserver(() => place(false))
    observer.observe(row)
    row.querySelectorAll('[role="tab"]').forEach((tab) => observer.observe(tab))
    return () => observer.disconnect()
  }, [current, items])
  return (
    <Tabs.Root className="am-tab-set" value={current} onValueChange={select}>
      <Tabs.List ref={list} className="am-tabs" aria-label={label}>
        {Object.keys(items).map((x, i) => (
          <Tabs.Trigger key={x} value={x}>
            <small aria-hidden>{numberLabel(i)}</small>
            <ActionText>{x}</ActionText>
          </Tabs.Trigger>
        ))}
        <span ref={marker} className="am-tab-rule" aria-hidden />
      </Tabs.List>
      {Object.entries(items).map(([x, c]) => (
        <Tabs.Content key={x} value={x}>
          {c}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  )
}
export function Chapters({
  items,
  defaultOpen = true,
}: {
  items: Record<string, ReactNode>
  defaultOpen?: boolean
}) {
  const [opened, setOpened] = useState(
    defaultOpen ? (Object.keys(items)[0] ?? "") : ""
  )
  return (
    <Accordion.Root
      className="am-chapters"
      type="single"
      collapsible
      value={opened}
      onValueChange={setOpened}
    >
      {Object.entries(items).map(([x, c], i) => (
        <Accordion.Item className="am-chapter" value={x} key={x}>
          <Accordion.Header>
            <Accordion.Trigger>
              <small aria-hidden>{numberLabel(i)}</small>
              <ActionText>{x}</ActionText>
              <Plus />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content forceMount inert={opened !== x}>
            <div className="am-disclosure">
              <div>{c}</div>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
export function Slides({
  titles,
  loop = true,
  label = "Plate viewer",
}: {
  titles: string[]
  loop?: boolean
  label?: string
}) {
  const [ref, api] = useEmblaCarousel({
    ...motion.carousel,
    loop,
    breakpoints: { [motion.reduced]: { duration: 0 } },
  })
  useLayoutEffect(() => {
    if (!api) return
    // Embla computes a separate duration for drag momentum. Keep direct
    // manipulation but settle immediately on its chosen slide when reduced.
    const settle = () => {
      if (prefersReducedMotion(api.rootNode()))
        api.scrollTo(api.selectedScrollSnap(), true)
    }
    api.on("pointerUp", settle)
    return () => {
      api.off("pointerUp", settle)
    }
  }, [api])
  const selected = useSyncExternalStore(
    (refresh) => {
      api?.on("select", refresh).on("reInit", refresh)
      return () => {
        api?.off("select", refresh).off("reInit", refresh)
      }
    },
    () => api?.selectedScrollSnap() ?? 0,
    () => 0
  )
  return (
    <div
      className="am-slides"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          if (e.key === "ArrowLeft") api?.scrollPrev(true)
          else api?.scrollNext(true)
        }
      }}
    >
      <div ref={ref} className="am-slide-window">
        <div>
          {titles.map((x, i) => (
            <figure key={x} aria-hidden={selected !== i}>
              <AspectRatio.Root ratio={2.22}>
                <Print scene={i % 3} />
              </AspectRatio.Root>
              <figcaption>
                <small>
                  Plate {numberLabel(i)} / {titles.length}
                </small>{" "}
                {x}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <span className="am-sr" aria-live="polite">
        {titles[selected]} · {selected + 1} of {titles.length}
      </span>
      <div className="am-flex">
        <Button
          kind="quiet"
          aria-label="Previous slide"
          disabled={titles.length < 2 || (!loop && !selected)}
          onClick={(event) =>
            api?.scrollPrev(
              event.detail === 0 || prefersReducedMotion(event.currentTarget)
            )
          }
        >
          <ArrowLeft />
        </Button>
        <Button
          kind="quiet"
          aria-label="Next slide"
          disabled={
            titles.length < 2 || (!loop && selected === titles.length - 1)
          }
          onClick={(event) =>
            api?.scrollNext(
              event.detail === 0 || prefersReducedMotion(event.currentTarget)
            )
          }
        >
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}
export function Split({
  first,
  second,
}: {
  first: ReactNode
  second: ReactNode
}) {
  return (
    <Group className="am-split">
      <Panel minSize="20%">{first}</Panel>
      <Separator aria-label="Resize panes" />
      <Panel minSize="20%">{second}</Panel>
    </Group>
  )
}
export function Scroll({
  children,
  label = "Scrollable list",
}: {
  children: ReactNode
  label?: string
}) {
  return (
    <ScrollArea.Root className="am-scroll" type="auto">
      <ScrollArea.Viewport tabIndex={0} role="region" aria-label={label}>
        {children}
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}
export type SidebarGroup = { label: string; items: string[] }

export function Sidebar({
  items,
  groups,
  label = "Workspace",
  value,
  defaultValue,
  defaultCompact = false,
  compact,
  onCompactChange,
  counts,
  onChange,
}: {
  /** Flat list (its own "Sections" disclosure becomes the overflow list). */
  items?: string[]
  /** Grouped list. When present, each group is a disclosure section. */
  groups?: SidebarGroup[]
  /** Toggle-row label and nav aria-label. */
  label?: string
  /** Controlled active item. Falls back to internal state when omitted. */
  value?: string
  defaultValue?: string
  defaultCompact?: boolean
  /** Controlled collapsed state. */
  compact?: boolean
  onCompactChange?: (compact: boolean) => void
  counts?: Record<string, number>
  onChange?: (v: string) => void
}) {
  const all = groups ? groups.flatMap((g) => g.items) : (items ?? [])
  const [local, setLocal] = useState(defaultValue ?? all[0])
  const active = value ?? local
  const [localCompact, toggleLocal] = useState(defaultCompact)
  const collapsed = compact ?? localCompact
  const setCompact = (next: boolean) => {
    toggleLocal(next)
    onCompactChange?.(next)
  }
  const [expanded, expand] = useState(false)
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries((groups ?? []).map((g) => [g.label, true]))
  )
  const pick = (x: string) => {
    setLocal(x)
    onChange?.(x)
  }
  const row = (x: string, i: number) => {
    const Icon = [Layers, Folder, Box, File][i % 4]
    return (
      <button
        type="button"
        key={x}
        data-sidebar-item={x}
        title={x}
        aria-label={counts?.[x] === undefined ? x : x + ", " + counts[x]}
        aria-current={active === x}
        onClick={() => pick(x)}
      >
        <Icon />
        <span className="am-rail-label" aria-hidden>
          <ActionText>{x}</ActionText>
          {counts?.[x] !== undefined && (
            <small className="am-stamp id">{counts[x]}</small>
          )}
        </span>
      </button>
    )
  }
  return (
    <nav className="am-sidebar" data-compact={collapsed} aria-label={label}>
      <button
        type="button"
        onClick={() => setCompact(!collapsed)}
        aria-label="Toggle sidebar"
        aria-expanded={!collapsed}
      >
        <ChevronsLeft />
        <span className="am-rail-label" aria-hidden>
          <ActionText>{label}</ActionText>
        </span>
      </button>
      {groups
        ? groups.map((group) => (
            <div className="am-disclosure" key={group.label} inert={collapsed}>
              <Collapsible.Root
                className="am-rail-group"
                open={openGroups[group.label] ?? true}
                onOpenChange={(open) =>
                  setOpenGroups((prev) => ({ ...prev, [group.label]: open }))
                }
              >
                <Collapsible.Trigger>
                  <ActionText>{group.label}</ActionText>
                  <small>{group.items.length}</small>
                  <ChevronRight />
                </Collapsible.Trigger>
                <Collapsible.Content
                  forceMount
                  inert={!(openGroups[group.label] ?? true)}
                >
                  <div className="am-disclosure">
                    <div>{group.items.map((x, i) => row(x, i))}</div>
                  </div>
                </Collapsible.Content>
              </Collapsible.Root>
            </div>
          ))
        : all.map((x, i) => row(x, i))}
      {!groups && (
        <div className="am-disclosure" inert={collapsed}>
          <Collapsible.Root
            className="am-rail-sections"
            open={expanded}
            onOpenChange={expand}
          >
            <Collapsible.Trigger>
              <ActionText>Sections</ActionText> <ChevronRight />
            </Collapsible.Trigger>
            <Collapsible.Content forceMount inert={!expanded}>
              <div className="am-disclosure">
                <div>
                  {all.map((x) => (
                    <button type="button" key={x} onClick={() => pick(x)}>
                      <ActionText>{x}</ActionText>
                    </button>
                  ))}
                </div>
              </div>
            </Collapsible.Content>
          </Collapsible.Root>
        </div>
      )}
    </nav>
  )
}
export type Options = Record<string, () => void>
export function ActionBar({
  groups,
}: {
  groups: Record<string, Record<string, (() => void) | Options>>
}) {
  return (
    <Menubar.Root aria-label="Edition menu" className="am-flex am-menubar">
      {Object.entries(groups).map(([name, options]) => (
        <Menubar.Menu key={name}>
          <Menubar.Trigger>
            <ActionText>{name}</ActionText>
          </Menubar.Trigger>
          <Menubar.Portal>
            <Menubar.Content
              className="am am-popup am-menulist"
              {...popperSpacing}
            >
              {Object.entries(options).map(([x, f]) =>
                typeof f === "function" ? (
                  <Menubar.Item key={x} onSelect={f} className="am-option">
                    <ActionText>{x}</ActionText>
                  </Menubar.Item>
                ) : (
                  <Menubar.Sub key={x}>
                    <Menubar.SubTrigger className="am-option">
                      <ActionText>{x}</ActionText>
                      <ChevronRight />
                    </Menubar.SubTrigger>
                    <Menubar.Portal>
                      <Menubar.SubContent
                        className="am am-popup am-menulist am-submenu"
                        {...popperSpacing}
                      >
                        {Object.entries(f).map(([name, fn]) => (
                          <Menubar.Item
                            key={name}
                            onSelect={fn}
                            className="am-option"
                          >
                            <ActionText>{name}</ActionText>
                          </Menubar.Item>
                        ))}
                        <Menubar.Arrow {...originMarker} />
                      </Menubar.SubContent>
                    </Menubar.Portal>
                  </Menubar.Sub>
                )
              )}
              <Menubar.Arrow {...originMarker} />
            </Menubar.Content>
          </Menubar.Portal>
        </Menubar.Menu>
      ))}
    </Menubar.Root>
  )
}
export function ActionMenu({
  options,
  label = "Actions",
  trigger,
}: {
  options: Options
  label?: string
  trigger?: ReactNode
}) {
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        {trigger ?? (
          <Button kind="quiet" aria-label="More options">
            <Ellipsis />
          </Button>
        )}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content className="am am-popup am-menu" {...popperSpacing}>
          <Menu.Label>{label}</Menu.Label>
          {Object.entries(options).map(([x, f]) => (
            <Menu.Item key={x} className="am-option" onSelect={f}>
              <ActionText>{x}</ActionText>
            </Menu.Item>
          ))}
          <Menu.Arrow {...originMarker} />
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  )
}
export function ContextActions({
  options,
  label = "Edition / 01",
}: {
  options: Options
  label?: string
}) {
  return (
    <Context.Root>
      <Context.Trigger asChild>
        <button
          type="button"
          className="am-context"
          aria-haspopup="menu"
          aria-label={label + " actions"}
          onClick={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            e.currentTarget.dispatchEvent(
              new MouseEvent("contextmenu", {
                bubbles: true,
                cancelable: true,
                clientX: box.left + box.width / 2,
                clientY: box.top + box.height / 2,
              })
            )
          }}
        >
          <small>{label}</small>
          <ActionText>Right-click or hold</ActionText>
        </button>
      </Context.Trigger>
      <Context.Portal>
        <Context.Content
          className="am am-popup am-context-list"
          collisionPadding={placement.collisionPadding}
        >
          {Object.entries(options).map(([x, f]) => (
            <Context.Item key={x} className="am-option" onSelect={f}>
              <ActionText>{x}</ActionText>
            </Context.Item>
          ))}
          <Context.Arrow {...originMarker} />
        </Context.Content>
      </Context.Portal>
    </Context.Root>
  )
}
export function Menus({ options }: { options: Options }) {
  const entries = Object.entries(options)
  const groups = Object.fromEntries(
    ["File", "Edit"].map((name, i) => [
      name,
      Object.fromEntries(entries.filter((_, j) => j % 2 === i)),
    ])
  )
  return (
    <div className="am-stack">
      <div className="am-row">
        <ActionBar groups={groups} />
        <ActionMenu options={options} />
      </div>
      <ContextActions options={options} />
    </div>
  )
}
const symbols = {
  success: Check,
  info: Info,
  error: OctagonX,
  warning: TriangleAlert,
}
export function Notice({
  tone,
  children,
}: {
  tone: keyof typeof symbols
  children: ReactNode
}) {
  const Icon = symbols[tone]
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={"am-notice " + tone}
    >
      <span key={tone} className="am-notice-symbol">
        <Icon />
      </span>
      <small className="am-notice-type">{tone}</small>
      {children}
    </div>
  )
}
export function Notifications({
  message,
}: {
  message: { id?: number | string; text: string; tone?: keyof typeof symbols }
}) {
  const id = message.id ?? message.text
  const [entries, update] = useState(() => [
    { ...message, id, seq: 0, open: true },
  ])
  const mounted = useRef(new Set<number>())
  const last = entries[entries.length - 1]
  useLayoutEffect(() => {
    if (last.id === id) return
    // Radix detaches the ref after presence completes. Keep exiting roots
    // until then, including when a burst overflows the four visible slots.
    const previous = entries.filter((entry) => mounted.current.has(entry.seq))
    let excess = previous.filter((entry) => entry.open).length - 3
    update([
      ...previous.map((entry) =>
        entry.open && excess-- > 0 ? { ...entry, open: false } : entry
      ),
      { ...message, id, seq: last.seq + 1, open: true },
    ])
  }, [entries, id, last, message])
  return (
    <Toast.Provider>
      {entries.map((entry) => (
        <Toast.Root
          key={entry.seq}
          ref={(node) => {
            if (node) mounted.current.add(entry.seq)
            else mounted.current.delete(entry.seq)
          }}
          open={entry.open}
          onOpenChange={(open) =>
            update((items) =>
              items.map((item) =>
                item.seq === entry.seq ? { ...item, open } : item
              )
            )
          }
        >
          <Toast.Title>
            <Notice tone={entry.tone ?? "info"}>
              {entry.text}
              <Toast.Close aria-label="Dismiss">
                <X />
              </Toast.Close>
            </Notice>
          </Toast.Title>
        </Toast.Root>
      ))}
      <Portal.Root asChild>
        <Toast.Viewport ref={watchStack} className="am am-toasts" />
      </Portal.Root>
    </Toast.Provider>
  )
}
