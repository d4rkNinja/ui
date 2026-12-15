"use client"

// Expandable sidebar — a collapsible workspace rail with no portal.
//
// Install into any shadcn-initialized project (Tailwind v4):
//
//   npx shadcn@latest add d4rkNinja/ui/expandable-sidebar
//
// While this lives on a branch, pin the ref (refs may contain slashes):
//
//   npx shadcn@latest add "d4rkNinja/ui/expandable-sidebar#droid/pixelcn-current-work"
//
// Usage:
//
//   import { ExpandableSidebar } from "@/components/ui/expandable-sidebar"
//
//   <ExpandableSidebar
//     items={["Overview", "Collections", "Plates", "Notes"]}
//     counts={{ Plates: 24, Notes: 6 }}
//   />
//
// Expanded it is a labeled list; collapsed it is an icon rail with tooltips
// via title. Sections disclosure holds the overflow list. No overlay, so no
// morph hook here — on mobile, pair this rail with expandable-sheet.

import * as React from "react"
import {
  Box,
  ChevronRight,
  ChevronsLeft,
  File,
  Folder,
  Layers,
} from "lucide-react"

// Cycle icons down the rail so callers pass strings, not components.
const ICONS = [Layers, Folder, Box, File]

export function ExpandableSidebar({
  items,
  counts,
  defaultCollapsed = false,
  onChange,
}: {
  items: string[]
  counts?: Record<string, number>
  defaultCollapsed?: boolean
  onChange?: (value: string) => void
}) {
  const [active, setActive] = React.useState(items[0])
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
  const [sectionsOpen, setSectionsOpen] = React.useState(false)

  const pick = (value: string) => {
    setActive(value)
    onChange?.(value)
  }

  return (
    <nav
      aria-label="Workspace"
      data-collapsed={collapsed || undefined}
      className={
        "flex h-full flex-col gap-1 border-r border-border bg-background p-2 transition-[width] duration-200 " +
        (collapsed ? "w-16" : "w-60")
      }
    >
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        aria-expanded={!collapsed}
        aria-label="Toggle sidebar"
        title="Toggle sidebar"
        className="flex h-10 items-center gap-2 rounded-md px-2 text-sm font-medium text-foreground hover:bg-muted"
      >
        <ChevronsLeft
          className={"size-4 shrink-0 transition-transform " + (collapsed ? "rotate-180" : "")}
        />
        {!collapsed && <span>Workspace</span>}
      </button>

      {items.map((item, index) => {
        const Icon = ICONS[index % ICONS.length]
        const selected = active === item
        const count = counts?.[item]
        return (
          <button
            key={item}
            type="button"
            title={item}
            aria-label={count === undefined ? item : item + ", " + count}
            aria-current={selected}
            onClick={() => pick(item)}
            className={
              "flex h-10 items-center gap-2 rounded-md px-2 text-sm text-foreground hover:bg-muted " +
              (selected ? "bg-muted font-medium" : "font-normal")
            }
          >
            <Icon className="size-4 shrink-0" />
            {!collapsed && (
              <span className="flex flex-1 items-center justify-between gap-2">
                {item}
                {count !== undefined && (
                  <small className="rounded-full bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    {count}
                  </small>
                )}
              </span>
            )}
          </button>
        )
      })}

      {!collapsed && (
        <div className="mt-auto">
          <button
            type="button"
            aria-expanded={sectionsOpen}
            onClick={() => setSectionsOpen(!sectionsOpen)}
            className="flex h-10 w-full items-center gap-2 rounded-md px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            Sections
            <ChevronRight
              className={
                "size-4 transition-transform " + (sectionsOpen ? "rotate-90" : "")
              }
            />
          </button>
          {sectionsOpen && (
            <div className="flex flex-col gap-1 pt-1">
              {items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => pick(item)}
                  aria-current={active === item}
                  className="flex h-9 items-center rounded-md px-2 pl-8 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
