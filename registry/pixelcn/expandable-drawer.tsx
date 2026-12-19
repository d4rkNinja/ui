"use client"

// Expandable drawer — a bottom drawer that morphs up out of its trigger.
//
// Install into any shadcn-initialized project (Tailwind v4 + tw-animate-css):
//
//   npx shadcn@latest add d4rkNinja/ui/expandable-drawer
//
// Usage:
//
//   import {
//     Drawer,
//     DrawerTrigger,
//     DrawerContent,
//     DrawerHeader,
//     DrawerTitle,
//     DrawerDescription,
//     DrawerFooter,
//     DrawerClose,
//   } from "@/components/ui/expandable-drawer"
//
//   <Drawer>
//     <DrawerTrigger asChild>
//       <button type="button">Open drawer</button>
//     </DrawerTrigger>
//     <DrawerContent>
//       <DrawerHeader>
//         <DrawerTitle>Export format</DrawerTitle>
//         <DrawerDescription>Pick a format and marks.</DrawerDescription>
//       </DrawerHeader>
//       <p>Your content.</p>
//       <DrawerFooter>
//         <DrawerClose asChild>
//           <button type="button">Done</button>
//         </DrawerClose>
//       </DrawerFooter>
//     </DrawerContent>
//   </Drawer>
//
// How it opens: click capture records the trigger rect (First), two frames
// later the mounted drawer is measured (Last), then a WAAPI morph inverts
// and plays to identity above the Vaul slide. Vaul keeps owning the drag
// handle, dismissal, focus and scroll lock; reduced motion and keyboard
// focus skip the morph and keep the plain slide.

import * as React from "react"
import { XIcon } from "lucide-react"
import { Drawer as DrawerPrimitive } from "vaul"

// Local class joiner so this file needs no utils/cn dependency.
function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ")
}

type ExpandableTarget = "side" | "tray"
type Rect = { x: number; y: number; width: number; height: number }

const REDUCED = "(prefers-reduced-motion: reduce)"
// Fallbacks when the host stylesheet does not define the edge tokens. The
// registry `css` ships these same values onto [data-expandable-panel].
const FALLBACK_DURATION = 250
const FALLBACK_EASING = "cubic-bezier(0.22, 0.61, 0.36, 1)"

function milliseconds(style: CSSStyleDeclaration, token: string) {
  const time = style.getPropertyValue(token).trim()
  if (!time) return 0
  return parseFloat(time) * (time.endsWith("ms") ? 1 : 1000)
}

// Prefer the entering surface when rapid reversal briefly mounts two drawers
// with the same selector: the morph belongs on the open one, never the
// dismissed twin. getClientRects filters out display:none portals that match
// the selector but paint nothing. A closed panel never morphs: without this
// guard a click that closes the surface (including the trigger toggle)
// would replay the entrance over the exit and read as a reopen.
function findPanel(target: ExpandableTarget): HTMLElement | null {
  const selector =
    target === "side"
      ? '[data-expandable-panel="side"], [data-slot="sheet-content"]'
      : '[data-expandable-panel="tray"], [data-slot="drawer-content"]'
  const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector))
  if (!nodes.length) return null
  const visible = nodes.filter((node) => node.getClientRects().length > 0)
  const open = visible.filter(
    (node) => node.getAttribute("data-state") !== "closed"
  )
  return open[open.length - 1] ?? null
}

// Invert the drawer into the trigger rect, then play to identity on the
// independent properties (rotate/scale/translate + opacity) so the Vaul
// gesture transition underneath is never paused. No fill mode: WAAPI
// releases automatically and the resting surface is pixel-identical.
function morphPanel(
  panel: HTMLElement,
  from: Rect,
  to: DOMRect,
  duration: number,
  easing: string,
  edge: string
) {
  // Skip degenerate rects rather than dividing by zero. Returning undefined
  // tells the caller to fall back to the plain slide.
  if (!from.width || !from.height || !to.width || !to.height) return
  const scaleX = from.width / to.width
  const scaleY = from.height / to.height
  if (!isFinite(scaleX) || !isFinite(scaleY)) return
  const dx = from.x - (to.left + to.width / 2)
  const dy = from.y - (to.top + to.height / 2)
  // A slight tilt sells the drawer lifting off the trigger plane; it eases
  // to flat by the end frame. Edge-anchored origins read as shared geometry
  // moving into place, center origins would read as a zoom.
  const wilt = edge === "right center" ? "rotateY(-14deg)" : "rotateX(12deg)"
  return panel.animate(
    [
      {
        transformOrigin: edge,
        rotate: wilt,
        scale: scaleX.toFixed(4) + " " + scaleY.toFixed(4),
        translate: dx.toFixed(1) + "px " + dy.toFixed(1) + "px",
        opacity: 0.86,
      },
      {
        transformOrigin: edge,
        rotate: "0deg",
        scale: "1 1",
        translate: "0px 0px",
        opacity: 1,
      },
    ],
    { duration, easing }
  )
}

export function useExpandableSheet(target: ExpandableTarget) {
  // Subscribe to the OS reduced-motion setting. The `true` server snapshot
  // keeps SSR markup identical to client markup; the morph only ever
  // attaches to pointer activation on the client. Returns undefined under
  // reduced motion so call sites stay on one code path.
  const reduce = React.useSyncExternalStore(
    (refresh) => {
      const media = matchMedia(REDUCED)
      media.addEventListener("change", refresh)
      return () => media.removeEventListener("change", refresh)
    },
    () => matchMedia(REDUCED).matches,
    () => true
  )
  // One pending morph per hook instance. The key guards against stale
  // frames: a second click cancels the first capture, and unmount/resize
  // clears the slot so a dead trigger can never animate a live drawer.
  const pending = React.useRef<{
    key: object
    origin: Rect
    cancel: () => void
  } | null>(null)
  React.useLayoutEffect(
    () => () => {
      // Never leave a captured trigger waiting after unmount. The Vaul
      // transition owns the surface when the morph has nowhere to release.
      pending.current?.cancel()
      pending.current = null
    },
    []
  )
  // Measure the mounted drawer (Last), then morph from the captured trigger
  // rect (First). Every bail path returns false so the caller falls back to
  // the plain slide with no half-started animation left behind.
  const play = React.useCallback(
    (panel: HTMLElement, from: Rect, anchor: HTMLElement) => {
      const to = panel.getBoundingClientRect()
      if (!to.width || !to.height) return false
      const style = getComputedStyle(panel)
      const duration = milliseconds(style, "--edge-time") || FALLBACK_DURATION
      // Never cover the gesture transition or the focus ring. Keyboard users
      // get the focus target immediately; the morph composites above the
      // settling slide for pointer users only.
      if (
        !duration ||
        matchMedia(REDUCED).matches ||
        document.activeElement?.matches(":focus-visible") ||
        !anchor.isConnected
      )
        return false
      const easing =
        style.getPropertyValue("--ease-edge").trim() || FALLBACK_EASING
      // Anchor at the edge nearest the trigger: the tray rises from the
      // bottom edge by its source.
      const edge = target === "side" ? "right center" : "center bottom"
      const keep = morphPanel(panel, from, to, duration, easing, edge)
      if (!keep) return false
      // One-shot overlay: clear the slot on settle so the Vaul transition
      // and gestures own the surface from here.
      keep.finished.then(
        () => pending.current?.cancel(),
        () => pending.current?.cancel()
      )
      return true
    },
    [target]
  )
  // Capture the trigger rect (First) on click capture, before Vaul mounts
  // the portal. Only the trigger rect is readable here — the drawer does
  // not exist yet and its stylesheet is still cold.
  const capture = React.useCallback(
    (trigger: HTMLElement | null) => {
      if (reduce || !trigger || !trigger.isConnected) return
      // Portal clicks bubble through the React tree, so interior clicks
      // (toggles, buttons, close) reach the wrapper handler too. Only the
      // press that opens the surface may start a morph: ignore anything
      // inside the open panel, and cancel any pending morph so a closing
      // press cannot replay the entrance over the exit animation.
      if (
        trigger.closest(
          '[data-slot="sheet-content"], [data-slot="drawer-content"]'
        )
      ) {
        pending.current?.cancel()
        return
      }
      const box = trigger.getBoundingClientRect()
      if (!box.width || !box.height) return
      pending.current?.cancel()
      // Wait two frames so the placement transition commits before the morph
      // samples it. One frame can still catch the drawer at its off-canvas
      // origin, which would double-count the entrance slide.
      const key = {}
      let first = 0
      let second = 0
      const cancel = () => {
        if (pending.current?.key === key) pending.current = null
        cancelAnimationFrame(first)
        cancelAnimationFrame(second)
        window.removeEventListener("resize", cancel)
      }
      pending.current = {
        key,
        // Center + size is all the morph needs. Width/height floor at 1px
        // so icon-only buttons still produce a valid (tiny) origin rect.
        origin: {
          x: box.left + box.width / 2,
          y: box.top + box.height / 2,
          width: Math.max(box.width, 1),
          height: Math.max(box.height, 1),
        },
        cancel,
      }
      first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => {
          // Bail when closed before paint, reduced mid-gesture, unmounted,
          // or superseded by a newer click (key check).
          const wait = pending.current
          if (!wait || wait.key !== key || !trigger.isConnected) {
            if (pending.current?.key === key) cancel()
            return
          }
          const panel = findPanel(target)
          // Re-check at play time: the press may have closed the surface
          // (trigger toggle) before these frames ran.
          if (
            !panel ||
            !trigger.isConnected ||
            panel.getAttribute("data-state") === "closed"
          ) {
            cancel()
            return
          }
          // A resize mid-morph invalidates the captured delta. Release and
          // let the Vaul transition own the surface instead.
          window.addEventListener("resize", cancel, { once: true })
          if (!play(panel, wait.origin, trigger)) cancel()
        })
      })
    },
    [play, reduce, target]
  )
  if (reduce) return undefined
  return capture
}

function Drawer({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  // One hook instance per drawer. The span contributes no box or layout
  // (display:contents via the registry css) so triggers measure identically
  // with or without the morph wrapper.
  const expand = useExpandableSheet("tray")
  return (
    <span
      className="am-expandable"
      data-expandable=""
      onClickCapture={(event) => {
        // Capture phase: the portal does not exist yet, so only record the
        // trigger rect here. Never preventDefault, never touch Vaul APIs.
        // Clicks inside the open panel also reach this handler (portals
        // bubble through React), so only the real trigger may capture.
        const el = event.target instanceof HTMLElement ? event.target : null
        const trigger = el?.closest("button") ?? el
        if (
          expand &&
          trigger &&
          !trigger.closest(
            '[data-slot="sheet-content"], [data-slot="drawer-content"]'
          )
        )
          expand(trigger)
      }}
    >
      <DrawerPrimitive.Root data-slot="drawer" {...props} />
    </span>
  )
}

function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cx(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      )}
      {...props}
    />
  )
}

function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    <DrawerPortal data-slot="drawer-portal">
      <DrawerOverlay />
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        data-expandable-panel="tray"
        className={cx(
          "group/drawer-content fixed z-50 flex h-auto flex-col bg-background",
          "data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b",
          "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t",
          "data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm",
          "data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm",
          className
        )}
        {...props}
      >
        <div className="mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full bg-muted group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
        {children}
        <DrawerPrimitive.Close
          aria-label="Close drawer"
          className="absolute top-4 right-4 grid size-7 place-items-center rounded-md bg-transparent opacity-70 ring-offset-background motion-safe:transition-[opacity,background-color,scale] motion-safe:duration-150 hover:bg-muted hover:opacity-100 motion-safe:active:scale-[.98] focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none"
        >
          <XIcon className="size-4" />
        </DrawerPrimitive.Close>
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-header"
      className={cx(
        "flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left",
        className
      )}
      {...props}
    />
  )
}

function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="drawer-footer"
      className={cx("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cx("font-semibold text-foreground", className)}
      {...props}
    />
  )
}

function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cx("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}
