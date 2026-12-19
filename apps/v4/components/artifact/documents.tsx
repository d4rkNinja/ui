"use client"

import { useId, useRef, type ComponentProps, type ReactNode } from "react"
import { ArrowDown, ArrowUp, X } from "lucide-react"
import { Direction as Reading, Separator as Rule } from "radix-ui"

import { Button, type ControlSize } from "./controls"
import { prefersReducedMotion } from "./motion"

// Keep the live record mounted through its own exit. Only its transitions
// matter here, never an unrelated animation on a descendant or ancestor.
export function RemoveRecord({
  label,
  remove,
}: {
  label: string
  remove: () => void
}) {
  return (
    <Button
      kind="icon"
      aria-label={label}
      onClick={async (e) => {
        const record = e.currentTarget.parentElement
        if (!record || record.hasAttribute("data-removing")) return
        if (e.detail === 0 || prefersReducedMotion(record)) {
          remove()
          return
        }
        record.setAttribute("data-removing", "")
        const exits = record
          .getAnimations()
          .filter(
            (a) =>
              a instanceof CSSTransition && a.transitionProperty === "opacity"
          )
        await Promise.allSettled(exits.map((a) => a.finished))
        if (!record.isConnected) return
        record.removeAttribute("data-removing")
        remove()
      }}
    >
      <X />
    </Button>
  )
}

export function Bubble({
  align = "start",
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"div"> & {
  align?: "start" | "end"
  variant?:
    | "default"
    | "secondary"
    | "muted"
    | "outline"
    | "tinted"
    | "ghost"
    | "destructive"
}) {
  return (
    <div
      className={"am-bubble " + className}
      data-variant={variant}
      data-align={align}
      {...props}
    />
  )
}

export function Direction({
  dir,
  children,
  ...props
}: Omit<ComponentProps<"div">, "dir"> & { dir: "rtl" | "ltr" }) {
  return (
    <Reading.Provider dir={dir}>
      <div dir={dir} {...props}>
        {children}
      </div>
    </Reading.Provider>
  )
}

export function Item({
  index,
  title,
  description,
  action,
  density = "regular",
  className = "",
  ...props
}: Omit<ComponentProps<"div">, "title"> & {
  index?: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  density?: "regular" | "compact"
}) {
  return (
    <div {...props} className={"am-item " + className} data-density={density}>
      {index != null && <small>{index}</small>}
      <div>
        <strong>{title}</strong>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Kbd({
  size,
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"kbd"> & {
  size?: ControlSize
  variant?: "default" | "ink"
}) {
  return (
    <kbd
      data-size={size}
      className={"am-key " + className}
      data-variant={variant}
      {...props}
    />
  )
}

export function Marker({
  variant = "default",
  className = "",
  ...props
}: ComponentProps<"div"> & { variant?: "default" | "separator" | "border" }) {
  return (
    <div
      className={"am-annotation " + className}
      data-variant={variant}
      {...props}
    />
  )
}

export function MessageScroller({
  children,
  label = "Messages",
  className = "",
  ...props
}: Omit<ComponentProps<"div">, "children"> & {
  children: ReactNode
  label?: string
}) {
  const feed = useRef<HTMLDivElement>(null)
  const id = useId()
  function move(end: boolean, pointer: boolean) {
    feed.current?.scrollTo({
      top: end ? feed.current.scrollHeight : 0,
      behavior:
        pointer && !prefersReducedMotion(feed.current) ? "smooth" : "instant",
    })
  }
  return (
    <div className="am-message-scroll">
      <header className="am-row">
        <small>{label}</small>
        <div className="am-flex">
          <Button
            kind="icon"
            aria-controls={id}
            aria-label="First message"
            onClick={(e) => move(false, e.detail > 0)}
          >
            <ArrowUp />
          </Button>
          <Button
            kind="icon"
            aria-controls={id}
            aria-label="Latest message"
            onClick={(e) => move(true, e.detail > 0)}
          >
            <ArrowDown />
          </Button>
        </div>
      </header>
      <div
        {...props}
        className={"am-feed " + className}
        ref={feed}
        id={id}
        role="log"
        aria-label={label}
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  )
}

export function Separator({
  variant = "rule",
  orientation = "horizontal",
  className = "",
  ...props
}: ComponentProps<typeof Rule.Root> & {
  variant?: "rule" | "perforated" | "register"
}) {
  return (
    <Rule.Root
      {...props}
      orientation={orientation}
      className={"am-divider " + className}
      data-variant={variant}
    />
  )
}
