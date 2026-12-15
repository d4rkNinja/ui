import { useLayoutEffect, useRef, type RefObject } from "react"

/** Embla's duration is a spring attraction coefficient, not milliseconds.
 * Native gesture primitives keep ownership of pointer velocity. */
export const motion = {
  carousel: { duration: 20 },
  reduced: "(prefers-reduced-motion: reduce)",
  stack: { stiffness: 500, mass: 1, dampingRatio: 1 },
} as const

// Sample a critically damped response on stack changes. WAAPI plays the transform on
// each title, independently of the viewport's dismissal and swipe transforms.
const { stiffness, mass, dampingRatio } = motion.stack
const frequency = Math.sqrt(stiffness / mass) * dampingRatio
function remaining(seconds: number) {
  const t = seconds * frequency
  return (1 + t) * Math.exp(-t)
}
function milliseconds(style: CSSStyleDeclaration, token: string) {
  const time = style.getPropertyValue(token).trim()
  return parseFloat(time) * (time.endsWith("ms") ? 1 : 1000)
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
      active.set(label, label.animate(frames, { duration }))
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
    feedback = label.animate(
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
  }
  target.addEventListener("pointerdown", press)
  target.addEventListener("keydown", press)
  return () => {
    feedback?.cancel()
    target.removeEventListener("pointerdown", press)
    target.removeEventListener("keydown", press)
  }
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
  const media = matchMedia(motion.reduced)
  if (!duration || media.matches || !node.animate) return
  const animation = node.animate(frames, {
    duration,
    easing,
    delay,
    fill: delay ? "backwards" : "none",
  })
  moving.set(node, animation)
  const stop = () => animation.cancel()
  media.addEventListener("change", stop)
  const release = () => {
    media.removeEventListener("change", stop)
    if (moving.get(node) === animation) moving.delete(node)
  }
  animation.finished.then(release, release)
  return stop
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
