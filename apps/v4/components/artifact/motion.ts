import {
  useCallback,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type RefObject,
} from "react"

/** Embla's duration is a spring attraction coefficient, not milliseconds.
 * Native gesture primitives keep ownership of pointer velocity. */
export const motion = {
  carousel: { duration: 20 },
  reduced: "(prefers-reduced-motion: reduce)",
  stack: { stiffness: 500, mass: 1, dampingRatio: 1 },
} as const

export function prefersReducedMotion(node: Element) {
  return (
    matchMedia(motion.reduced).matches ||
    getComputedStyle(node).getPropertyValue("--reduced-motion").trim() === "1"
  )
}

// CSS cannot interrupt Web Animations already running on a portal or a label.
// Track only animations started by this library, never the host application's.
const running = new Set<Animation>()
let preference: MediaQueryList | undefined
export function stopMotion() {
  for (const animation of running) animation.cancel()
}

function track(animation: Animation) {
  if (!preference) {
    preference = matchMedia(motion.reduced)
    preference.addEventListener("change", stopMotion)
  }
  running.add(animation)
  const release = () => {
    running.delete(animation)
    if (!running.size) {
      preference?.removeEventListener("change", stopMotion)
      preference = undefined
    }
  }
  animation.finished.then(release, release)
  return animation
}

// Sample a critically damped response on stack changes. WAAPI plays the transform on
// each title, independently of the viewport's dismissal and swipe transforms.
const { stiffness, mass, dampingRatio } = motion.stack
const frequency = Math.sqrt(stiffness / mass) * dampingRatio
function remaining(seconds: number) {
  const t = seconds * frequency
  return (1 + t) * Math.exp(-t)
}
function milliseconds(style: CSSStyleDeclaration, token: string) {
  if (style.getPropertyValue("--reduced-motion").trim() === "1") return 0
  const time = style.getPropertyValue(token).trim()
  return (parseFloat(time) || 0) * (time.endsWith("ms") ? 1 : 1000)
}
// Radix reconnects the viewport ref on each render. Keep measurements
// with the surviving DOM nodes across these observer replacements.
const positions = new WeakMap<HTMLElement, number>()
const active = new WeakMap<HTMLElement, Animation>()
export function watchStack(viewport: HTMLElement | null) {
  if (!viewport) return
  const reduced = matchMedia(motion.reduced)
  const observer = new ResizeObserver(() => {
    // One read batch per stack size change, no per-frame layout reads.
    const style = getComputedStyle(viewport)
    const duration = milliseconds(style, "--slow")
    const height = viewport.offsetHeight
    const items = Array.from(
      viewport.querySelectorAll<HTMLElement>(":scope>li")
    ).map((item) => {
      const label = item.firstElementChild as HTMLElement
      const offset = item.offsetTop - height
      const previous = positions.get(item)
      positions.set(item, offset)
      let delta = (previous ?? offset) - offset
      if (label && delta && active.get(label)?.playState === "running")
        delta += new DOMMatrixReadOnly(getComputedStyle(label).transform).m42
      return { label, delta }
    })
    for (const { label, delta } of items) {
      if (!label || !delta) continue
      active.get(label)?.cancel()
      if (reduced.matches || !duration) continue
      const end = remaining(duration / 1000)
      const frames = Array.from({ length: 21 }, (_, i) => {
        const weight = (remaining((duration * i) / 20000) - end) / (1 - end)
        return { transform: "translateY(" + delta * weight + "px)" }
      })
      active.set(label, track(label.animate(frames, { duration })))
    }
  })
  observer.observe(viewport)
  return () => observer.disconnect()
}

// Listen on the hit target so padding, icons and Radix items behave alike.
// The label animates independently of selection, focus and portal dismissal.
export function bindActionText(label: HTMLSpanElement | null) {
  const target =
    label?.closest<HTMLElement>('button, [role="menuitem"], [role="option"]') ??
    label?.parentElement
  if (!label || !target) return
  const reduced = matchMedia(motion.reduced)
  let feedback: Animation | undefined
  const press = (event: PointerEvent | KeyboardEvent) => {
    if (event instanceof KeyboardEvent) {
      if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return
    } else if (event.button !== 0 || !event.isPrimary) return
    if (
      reduced.matches ||
      target.matches(
        ':disabled,[aria-disabled="true"],[data-disabled]:not([data-disabled="false"])'
      )
    )
      return
    const style = getComputedStyle(label)
    const duration = milliseconds(style, "--label-time")
    if (!duration) return
    const easing = style.getPropertyValue("--ease-enter").trim()
    const rest = { transform: "translateY(0)", opacity: 1, easing }
    // Retarget an interrupted press from its rendered pose. Reading the
    // transform is only necessary when two activations overlap.
    const start =
      feedback && feedback.playState !== "finished"
        ? { transform: style.transform, opacity: style.opacity, easing }
        : rest
    feedback?.cancel()
    feedback = track(
      label.animate(
        [
          start,
          {
            transform: "translateY(var(--label-drop))",
            opacity: "var(--label-opacity)",
            offset: 0.38,
            easing,
          },
          rest,
        ],
        { duration }
      )
    )
  }
  target.addEventListener("pointerdown", press)
  target.addEventListener("keydown", press)
  return () => {
    feedback?.cancel()
    target.removeEventListener("pointerdown", press)
    target.removeEventListener("keydown", press)
  }
}

// ---------------------------------------------------------------------------
// Expandable sheet morph (side sheet + bottom tray).
//
// What it does: when a trigger button opens a sheet or tray, the surface
// grows out of the trigger rect instead of only sliding in from the edge.
// This is a FLIP-style shared-element morph: First (trigger rect), Last
// (panel rect), Invert (offset + shrink to the trigger), Play (animate to
// identity). The placement slide keeps running underneath on its own CSS
// transition; the morph composites above it on independent properties.
//
// What it never touches: Radix/Vaul exit presence, Vaul drag velocity,
// focus trap, Escape handling, scroll lock, or the `transform` transition
// bookkeeping that motion-test.mjs asserts on. Reduced motion and keyboard
// focus skip the morph entirely and keep the instant path.
// ---------------------------------------------------------------------------
type Rect = { x: number; y: number; width: number; height: number }
// Prefer the entering surface when exit presence still holds the closing
// one. Rapid reversal briefly mounts two panels with the same selector; the
// morph belongs on the open one, never the dismissed twin. `data-state` is
// the Radix/Vaul lifecycle attribute, and `getClientRects` filters out
// display:none portals that match the selector but paint nothing. A closed
// panel never morphs: without this guard a click that closes the surface
// (including the trigger toggle) would replay the entrance over the exit
// and read as a reopen.
function findPanel(target: "side" | "tray"): HTMLElement | null {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>(
      target === "side" ? ".am-panel.side" : ".am-tray"
    )
  )
  if (!nodes.length) return null
  const visible = nodes.filter((node) => node.getClientRects().length > 0)
  const open = visible.filter(
    (node) => node.getAttribute("data-state") !== "closed"
  )
  return open[open.length - 1] ?? null
}
export function useExpandableSheet(
  target: "side" | "tray"
  // Returns undefined under reduced motion so callers keep one code path:
  // `if (expand) expand(trigger)` simply becomes a no-op there.
): ((trigger: HTMLElement | null) => void) | undefined {
  // Subscribe to the OS reduced-motion setting and re-render on change.
  // The `true` server snapshot keeps SSR markup identical to the client
  // markup, so hydration never flashes a different tree. The morph only
  // ever attaches to pointer activation on the client.
  const reduce = useSyncExternalStore(
    (refresh) => {
      const media = matchMedia(motion.reduced)
      media.addEventListener("change", refresh)
      return () => media.removeEventListener("change", refresh)
    },
    () => matchMedia(motion.reduced).matches,
    () => true
  )
  // One pending morph per hook instance. The key guards against stale
  // frames: a second click cancels the first capture, and unmount/resize
  // clears the slot so a dead trigger can never animate a live panel.
  const pending = useRef<{
    key: object
    origin: Rect
    cancel: () => void
  } | null>(null)
  useLayoutEffect(
    () => () => {
      // Never leave a captured trigger waiting after unmount. The placement
      // transition owns the surface when the morph has nowhere to release.
      pending.current?.cancel()
      pending.current = null
    },
    []
  )
  // Step 2 of the FLIP: measure the mounted panel (Last), then morph from
  // the captured trigger rect (First). Duration/easing come from the
  // panel's own tokens (--edge-time/--ease-edge) so Studio theming flows
  // through. Every bail path returns false so the caller falls back to the
  // plain placement slide with no half-started animation left behind.
  const play = useCallback(
    (panel: HTMLElement, from: Rect, anchor: HTMLElement) => {
      const to = panel.getBoundingClientRect()
      if (!to.width || !to.height) return false
      const style = getComputedStyle(panel)
      const duration = milliseconds(style, "--edge-time")
      // Never cover the placement transition or the focus ring. Keyboard
      // users get the focus target immediately; the morph composites above
      // the settling slide for pointer users, then hands back to the layer.
      if (
        !duration ||
        matchMedia(motion.reduced).matches ||
        document.activeElement?.matches(":focus-visible") ||
        !anchor.isConnected
      )
        return false
      const easing = style.getPropertyValue("--ease-edge").trim()
      // Anchor the morph at the edge nearest the trigger: the sheet grows
      // out of the screen edge by its source, the tray rises from the
      // bottom edge by its source. Center origins would read as zooms;
      // matching edges read as shared geometry moving into place.
      const edge = target === "side" ? "right center" : "center bottom"
      const keep = morphPanel(panel, from, to, duration, easing, edge)
      if (!keep) return false
      // The morph is a one-shot overlay. Clearing the slot on settle lets
      // the placement transition, exit presence and Vaul gestures own the
      // surface from here without a stale origin lingering for the next open.
      keep.finished.then(
        () => pending.current?.cancel(),
        () => pending.current?.cancel()
      )
      return true
    },
    [target]
  )
  // Step 1 of the FLIP: capture the trigger rect (First) on click capture,
  // before Radix/Vaul mount the portal. Only the trigger rect is readable
  // here — the panel does not exist yet, and its stylesheet is still cold.
  const capture = useCallback(
    (trigger: HTMLElement | null) => {
      if (reduce || !trigger || !trigger.isConnected) return
      // Portal clicks bubble through the React tree, so interior clicks
      // (toggles, buttons, close) reach the wrapper handler too. Only the
      // press that opens the surface may start a morph: ignore anything
      // inside the open panel, and cancel any pending morph so a closing
      // press cannot replay the entrance over the exit animation.
      const panelSelector = target === "side" ? ".am-panel.side" : ".am-tray"
      if (trigger.closest(panelSelector)) {
        pending.current?.cancel()
        return
      }
      // The trigger commits before the portal exists, so the portal
      // stylesheet is still cold. Read only the trigger rect here and defer
      // every panel measurement until the portaled surface mounts.
      const box = trigger.getBoundingClientRect()
      if (!box.width || !box.height) return
      pending.current?.cancel()
      // Wait two frames so the placement transition commits before the morph
      // samples it. One frame can still catch the panel at its off-canvas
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
          // Bail when closed before paint, reduced mid-gesture, or unmounted.
          // The `key` check drops frames from a superseded click; the whole
          // pending slot was already replaced by the newer capture above.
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
          // A resize mid-morph invalidates the captured delta. Release the
          // pending origin and let the placement transition own the surface
          // instead of sliding from a stale frame.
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
// Steps 3-4 of the FLIP: Invert the panel into the trigger rect, then Play
// to identity. `from` is the trigger center+size, `to` is the mounted panel
// rect, and `edge` is the shared transform origin ("right center" for side
// sheets, "center bottom" for trays).
function morphPanel(
  panel: HTMLElement,
  from: Rect,
  to: DOMRect,
  duration: number,
  easing: string,
  edge: string
) {
  // Skip degenerate rects rather than inverting or dividing by zero. A zero
  // panel means the portal mounted but has no paintable box yet; returning
  // undefined tells `play` to fall back to the plain placement slide.
  if (!from.width || !from.height || !to.width || !to.height) return
  const scaleX = from.width / to.width
  const scaleY = from.height / to.height
  if (!isFinite(scaleX) || !isFinite(scaleY)) return
  // Own only the independent CSS properties (rotate/scale/translate) so the
  // placement `transform` transition is never paused. A paused transition
  // would drop its transitionrun/transitionend bookkeeping that
  // motion-test.mjs asserts on, and pausing a swipe-driven Vaul gesture
  // would fight the pointer. The morph adds above the settling slide, then
  // hands back to the layer when it finishes (WAAPI composits and releases
  // automatically since no fill mode is set).
  const dx = from.x - (to.left + to.width / 2)
  const dy = from.y - (to.top + to.height / 2)
  // A slight tilt sells the sheet lifting off the trigger plane. It eases
  // to flat by the end frame, so the resting surface is pixel-identical to
  // the no-morph path (verified by overlay-test.mjs geometry checks).
  const wilt = edge === "right center" ? "rotateY(-14deg)" : "rotateX(12deg)"
  const animation = panel.animate(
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
  return track(animation)
}

// Read the actual in-flight position before a move, then let React commit the
// final order once. Only translated pixels move, never the layout or tab order.
type Box = { x: number; y: number }
const moving = new WeakMap<HTMLElement, Animation>()
function runMotion(
  node: HTMLElement,
  frames: Keyframe[],
  duration: number,
  easing: string,
  delay = 0
) {
  if (!duration || matchMedia(motion.reduced).matches || !node.animate) return
  const animation = track(
    node.animate(frames, {
      duration,
      easing,
      delay,
      fill: delay ? "backwards" : "none",
    })
  )
  moving.set(node, animation)
  const stop = () => animation.cancel()
  const release = () => {
    if (moving.get(node) === animation) moving.delete(node)
  }
  animation.finished.then(release, release)
  return stop
}
// Move the background only. When switching rows, fade at the destination
// so the indicator never crosses unrelated choices.
export function useSelectionMotion(selection: string) {
  const group = useRef<HTMLDivElement>(null)
  const previous = useRef<HTMLElement | null>(null)
  useLayoutEffect(() => {
    const next = group.current?.querySelector<HTMLElement>(
      '[aria-pressed="true"] > [data-selection]'
    )
    const last = previous.current
    previous.current = next ?? null
    if (!next || !last || next === last) return
    const from = last.getBoundingClientRect()
    moving.get(last)?.cancel()
    if (
      next.parentElement?.matches(":focus-visible") ||
      prefersReducedMotion(next)
    )
      return
    const to = next.getBoundingClientRect()
    if (!to.width || !from.width) return
    const style = getComputedStyle(next)
    const slide =
      Math.abs(from.top - to.top) < 1 && Math.abs(from.width - to.width) < 2
    runMotion(
      next,
      [
        slide
          ? { transform: `translateX(${from.left - to.left}px)` }
          : { opacity: 0, transform: "translateY(var(--shift))" },
        { opacity: 1, transform: "none" },
      ],
      milliseconds(style, "--motion"),
      style.getPropertyValue("--ease-move").trim()
    )
  }, [selection])
  return group
}

export function useReorderMotion(
  root: RefObject<HTMLElement | null>,
  selector: string
) {
  const before = useRef<Map<string, Box> | null>(null)
  useLayoutEffect(() => {
    const previous = before.current
    before.current = null
    const host = root.current
    if (!previous || !host) return
    const nodes = Array.from(host.querySelectorAll<HTMLElement>(selector))
    for (const node of nodes) moving.get(node)?.cancel()
    const style = getComputedStyle(host)
    const duration = milliseconds(style, "--motion")
    const easing = style.getPropertyValue("--ease-enter").trim()
    const changes = nodes.map((node) => {
      const from = previous.get(node.dataset.motionId!)
      if (!from) return
      const to = node.getBoundingClientRect()
      return { node, x: from.x - to.x, y: from.y - to.y }
    })
    for (const move of changes) {
      if (!move || (!move.x && !move.y)) continue
      runMotion(
        move.node,
        [
          { transform: "translate(" + move.x + "px," + move.y + "px)" },
          { transform: "none" },
        ],
        duration,
        easing
      )
    }
  })
  return () => {
    const host = root.current
    if (
      !host ||
      matchMedia(motion.reduced).matches ||
      !milliseconds(getComputedStyle(host), "--motion")
    )
      return
    const boxes = new Map<string, Box>()
    for (const node of host.querySelectorAll<HTMLElement>(selector)) {
      const box = node.getBoundingClientRect()
      if (box.bottom >= 0 && box.top <= innerHeight)
        boxes.set(node.dataset.motionId!, box)
    }
    before.current = boxes
  }
}

// Changing a device must retain form input, selections and scroll positions.
export function usePreviewMotion(scene: string, device: string) {
  const ref = useRef<HTMLDivElement>(null)
  const last = useRef({ scene, device })
  useLayoutEffect(() => {
    const node = ref.current
    const changingSize = last.current.device !== device
    const changed = changingSize || last.current.scene !== scene
    last.current = { scene, device }
    if (!node || !changed) return
    const style = getComputedStyle(node)
    const activeMove = moving.get(node)
    const from = activeMove
      ? { opacity: style.opacity, transform: style.transform }
      : {
          opacity: 0.68,
          transform: changingSize
            ? "scale(var(--compact-scale))"
            : "translateY(var(--shift))",
        }
    activeMove?.cancel()
    if (document.activeElement?.matches(":focus-visible")) return
    runMotion(
      node,
      [from, { opacity: 1, transform: "none" }],
      milliseconds(style, "--motion"),
      style.getPropertyValue("--ease-enter").trim()
    )
  }, [scene, device])
  return ref
}

// Limit the stagger to the opening row. IntersectionObserver owns scroll
// arrivals for the rest of the catalogue, even in the full 136-item grid.
export function arriveCollection(grid: HTMLDivElement) {
  if (
    matchMedia(motion.reduced).matches ||
    document.activeElement?.matches(":focus-visible")
  )
    return
  const style = getComputedStyle(grid)
  const duration = milliseconds(style, "--motion")
  if (!duration) return
  const easing = style.getPropertyValue("--ease-enter").trim()
  const stagger = milliseconds(style, "--stagger")
  const sections = Array.from(grid.children)
    .slice(0, 3)
    .filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement &&
        node.getBoundingClientRect().top < innerHeight
    )
  const stops = sections.map((section, i) =>
    runMotion(
      section,
      [
        {
          opacity: 0.48,
          transform: "translateY(calc(var(--lift) * var(--motion-strength)))",
        },
        { opacity: 1, transform: "none" },
      ],
      duration,
      easing,
      i * stagger
    )
  )
  return () => stops.forEach((stop) => stop?.())
}
