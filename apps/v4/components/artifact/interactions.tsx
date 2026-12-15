"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Copy,
  Ellipsis,
  Search,
  X,
} from "lucide-react"

import { Button } from "./controls"

type EmptyKind = "folder" | "search" | "inbox" | "complete"
function EmptyIllustration({ kind }: { kind: EmptyKind }) {
  return (
    <svg
      key={kind}
      aria-hidden
      className="am-ix-art"
      viewBox="0 0 160 88"
      fill="none"
    >
      <g fill="currentColor" opacity=".24">
        {Array.from({ length: 112 }, (_, i) => (
          <circle
            key={i}
            cx={8 + 9 * (i % 16)}
            cy={13 + 9 * Math.floor(i / 16)}
            r=".9"
          />
        ))}
      </g>
      <g
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {kind === "search" ? (
          <>
            <circle cx="76" cy="39" r="28" fill="var(--paper)" />
            <path strokeWidth="7" d="M97 60l16 16" />
            <g className="am-ix-mark">
              <path d="M65 39h22M76 28v22" strokeDasharray="2 4" />
              <circle fill="var(--coral)" stroke="none" cx="76" cy="39" r="5" />
            </g>
          </>
        ) : kind === "complete" ? (
          <>
            <circle
              cx="80"
              cy="43"
              r="34"
              fill="var(--paper)"
              strokeDasharray="1 4"
              strokeWidth="3"
            />
            <circle
              cx="80"
              cy="43"
              r="26"
              fill="var(--secondary)"
              stroke="none"
            />
            <path className="am-ix-mark" strokeWidth="5" d="M67 43l9 9 18-20" />
          </>
        ) : (
          <>
            {kind === "folder" && (
              <path
                fill="var(--secondary)"
                d="M37 66V22q0-5 5-5h24l10 8h36q5 0 5 5v36Z"
              />
            )}
            <g className="am-ix-leaf">
              <rect
                x="54"
                y="13"
                width="56"
                height="54"
                rx="4"
                fill="var(--paper)"
              />
              <path d="M63 26h28M63 32h17M63 38h21" />
              <circle
                cx="100"
                cy="22"
                r="4"
                stroke="none"
                fill="var(--coral)"
              />
            </g>
            <path
              d={
                kind === "folder"
                  ? "M37 67l6-24q1-4 6-4h70q5 0 4 5l-7 25q-1 4-6 4H42q-6 0-5-6Z"
                  : "M35 48h27l7 9h22l7-9h27v20q0 5-5 5H40q-5 0-5-5Z"
              }
              fill="var(--paper)"
            />
            <path d="M48 62h16" strokeWidth="4" />
          </>
        )}
      </g>
    </svg>
  )
}
function RollingLine({
  value,
  heading = false,
}: {
  value: string
  heading?: boolean
}) {
  const [line, update] = useState({ current: value, previous: "" })
  if (line.current !== value) update({ current: value, previous: line.current })
  const Tag = heading ? "h3" : "p"
  return (
    <Tag className="am-ix-roll">
      {line.previous && (
        <span
          key={"out-" + line.previous}
          aria-hidden
          onAnimationEnd={() => update({ current: value, previous: "" })}
        >
          {line.previous}
        </span>
      )}
      <span key={"in-" + value}>{value}</span>
    </Tag>
  )
}
export function EmptyState({
  kind = "folder",
  title,
  description,
  action,
  illustration,
  label,
}: {
  kind?: EmptyKind
  title: string
  description: string
  action?: ReactNode
  illustration?: ReactNode
  label?: string
}) {
  return (
    <section aria-label={label} className="am-ix-empty">
      {illustration ?? <EmptyIllustration kind={kind} />}
      <div aria-live="polite" aria-atomic="true">
        <RollingLine heading value={title} />
        <RollingLine value={description} />
      </div>
      {action}
    </section>
  )
}

export function AnimatedCounter({
  value,
  locale = "en-US",
  digits = 0,
}: {
  value: number
  locale?: string
  digits?: number
}) {
  const text = value.toLocaleString(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return (
    <span className="am-ix-counter">
      <span className="am-sr">{text}</span>
      {Array.from(text, (char, i) => (
        <span aria-hidden key={text.length - i}>
          <b key={char}>{char}</b>
        </span>
      ))}
    </span>
  )
}

export function Gauge({
  value,
  max = 100,
  label,
  unit = "%",
}: {
  value: number
  max?: number
  label: string
  unit?: string
}) {
  const fraction = Math.min(1, Math.max(0, value / Math.max(1, max)))
  return (
    <div
      className="am-ix-gauge"
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={fraction * max}
      aria-valuetext={value + unit}
    >
      <svg aria-hidden viewBox="0 0 220 125">
        {Array.from({ length: 51 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + (i * 3.6 - 90) + " 110 110)"}
            d={i % 5 ? "M110 12v10" : "M110 12v19"}
            stroke={i <= fraction * 50 ? "var(--primary)" : "var(--line)"}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
        <g
          className="am-ix-needle"
          style={{ transform: "rotate(" + (fraction * 180 - 90) + "deg)" }}
        >
          <path d="M106 38l4-10 4 10Z" fill="var(--coral)" />
        </g>
      </svg>
      <div>
        <small>{label}</small>
        <div>
          <AnimatedCounter value={value} />
          {unit}
        </div>
      </div>
    </div>
  )
}

type RangeProps = {
  value: number
  onChange: (n: number) => void
  label: string
}
export function RulerSlider({
  value,
  onChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
}: RangeProps & { min?: number; max?: number; step?: number; unit?: string }) {
  const id = useId(),
    ticks = Math.min(401, Math.max(2, Math.floor((max - min) / step) + 1))
  return (
    <div className="am-stack am-ix-ruler">
      <div className="am-row">
        <label htmlFor={id}>{label}</label>
        <output>
          <AnimatedCounter
            value={value}
            digits={String(step).split(".")[1]?.length ?? 0}
          />
          {unit}
        </output>
      </div>
      <div className="am-ix-track">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={value + unit}
          onChange={(e) => onChange(+e.target.value)}
        />
        <div
          aria-hidden
          style={{
            transform:
              "translateX(" +
              (-100 * (value - min)) / Math.max(step, max - min) +
              "%)",
            width: "calc(" + (ticks - 1) + " * var(--space-2))",
          }}
        >
          {Array.from({ length: ticks }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      </div>
      <div className="am-row">
        <small>
          {min}
          {unit}
        </small>
        <small>
          {max}
          {unit}
        </small>
      </div>
    </div>
  )
}

export function ImageCompare({
  before,
  after,
  label,
  beforeLabel = "Before",
  afterLabel = "After",
  value,
  onChange,
}: RangeProps & {
  before: ReactNode
  after: ReactNode
  beforeLabel?: string
  afterLabel?: string
}) {
  return (
    <div className="am-stack">
      <div
        className="am-ix-compare"
        style={
          {
            "--split": Math.min(100, Math.max(0, value)) + "%",
          } as CSSProperties
        }
      >
        <div>{after}</div>
        <div>{before}</div>
        <i aria-hidden>↔</i>
        <input
          type="range"
          aria-label={label}
          value={value}
          min={0}
          max={100}
          aria-valuetext={value + "% " + beforeLabel}
          onChange={(e) => onChange(+e.target.value)}
        />
      </div>
      <div className="am-row">
        <small>{beforeLabel}</small>
        <output>{value}%</output>
        <small>{afterLabel}</small>
      </div>
    </div>
  )
}

type Sheet = { id: string; title: string; subtitle?: string; art: ReactNode }
export function CardStack({
  items,
  current,
  onChange,
  label = "Plates",
}: {
  items: readonly Sheet[]
  current: number
  onChange: (index: number) => void
  label?: string
}) {
  const start = useRef<number | null>(null)
  if (!items.length) return null
  const index = Math.min(items.length - 1, Math.max(0, current))
  function move(d: number) {
    onChange((index + d + items.length) % items.length)
  }
  return (
    <div role="group" aria-label={label} className="am-stack am-ix-deck">
      <div
        className="am-ix-sheets"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          start.current = e.clientX
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerCancel={() => {
          start.current = null
        }}
        onPointerUp={(e) => {
          if (
            start.current !== null &&
            Math.abs(e.clientX - start.current) >
              e.currentTarget.clientWidth * 0.16
          )
            move(e.clientX < start.current ? 1 : -1)
          start.current = null
        }}
      >
        {Array.from({ length: Math.min(3, items.length) }, (_, depth) => {
          const sheet = items[(index + depth) % items.length]
          return (
            <article key={sheet.id} inert={depth !== 0} data-depth={depth}>
              <div>{sheet.art}</div>
              <div className="am-row">
                <strong>{sheet.title}</strong>
                <small>{sheet.subtitle}</small>
              </div>
            </article>
          )
        })}
      </div>
      <div className="am-row">
        <Button
          kind="icon"
          disabled={items.length < 2}
          aria-label="Previous plate"
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </Button>
        <small aria-live="polite">
          {items[index].title} · {index + 1} / {items.length}
        </small>
        <Button
          disabled={items.length < 2}
          kind="icon"
          aria-label="Next plate"
          onClick={() => move(1)}
        >
          <ArrowRight />
        </Button>
      </div>
    </div>
  )
}

export function CopyButton({
  text,
  label = "Copy",
}: {
  text: string
  label?: string
}) {
  const [status, set] = useState<"idle" | "copied" | "error">("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <Button
      kind="quiet"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          set("copied")
        } catch {
          set("error")
        }
        clearTimeout(timer.current)
        timer.current = setTimeout(() => set("idle"), 1800)
      }}
    >
      <span role="status" className="am-ix-copy">
        <span key={status}>
          {status === "copied" ? <Check /> : <Copy />}
          {status === "idle"
            ? label
            : status === "copied"
              ? "Copied"
              : "Copy failed"}
        </span>
      </span>
    </Button>
  )
}

export function HoldToConfirm({
  onConfirm,
  label,
  duration = 900,
  disabled = false,
}: {
  onConfirm: () => void
  label: string
  duration?: number
  disabled?: boolean
}) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const [held, set] = useState(false)
  const [armed, arm] = useState(false)
  const id = useId()
  function cancel() {
    clearTimeout(timer.current)
    timer.current = undefined
    set(false)
  }
  function confirm() {
    cancel()
    arm(false)
    onConfirm()
  }
  useEffect(() => {
    window.addEventListener("blur", cancel)
    return () => {
      window.removeEventListener("blur", cancel)
      clearTimeout(timer.current)
    }
  }, [])
  if (disabled && (held || armed)) {
    set(false)
    arm(false)
  }
  useEffect(() => {
    if (disabled) {
      clearTimeout(timer.current)
      timer.current = undefined
    }
  }, [disabled])
  return (
    <div className="am-stack">
      <button
        className="am-ix-hold"
        type="button"
        aria-describedby={id}
        disabled={disabled}
        data-held={held}
        style={
          { "--hold-time": Math.max(300, duration) + "ms" } as CSSProperties
        }
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return
          cancel()
          arm(false)
          e.currentTarget.setPointerCapture(e.pointerId)
          set(true)
          timer.current = setTimeout(confirm, Math.max(300, duration))
        }}
        onPointerMove={(e) => {
          if (timer.current === undefined) return
          const r = e.currentTarget.getBoundingClientRect()
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            cancel()
        }}
        onLostPointerCapture={cancel}
        onPointerUp={cancel}
        onPointerCancel={cancel}
        onBlur={() => {
          cancel()
          arm(false)
        }}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.repeat) e.preventDefault()
          if (e.key === "Escape") {
            cancel()
            arm(false)
          }
        }}
        onClick={(e) => {
          if (!e.detail) {
            if (armed) confirm()
            else arm(true)
          }
        }}
      >
        <span>{armed ? "Confirm " + label : label}</span>
      </button>
      <small id={id}>
        {held
          ? "Release to cancel"
          : armed
            ? "Press again to confirm · Esc to cancel"
            : "Hold to confirm · Or press Enter twice"}
      </small>
    </div>
  )
}

export function SwipeActions({
  children,
  actions,
  label,
}: {
  children: ReactNode
  actions: ReactNode
  label: string
}) {
  const [open, set] = useState(false),
    [offset, drag] = useState<number | null>(null)
  const start = useRef<number | null>(null),
    rail = useRef<HTMLDivElement>(null),
    toggle = useRef<HTMLButtonElement>(null)
  const id = useId()
  return (
    <div
      className="am-ix-swipe"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false)
          toggle.current?.focus()
        }
      }}
    >
      <div
        className="am-row"
        data-moving={offset !== null}
        style={{
          transform:
            "translateX(" +
            (offset === null ? (open ? "-50%" : "0%") : offset + "px") +
            ")",
        }}
        onPointerDown={(e) => {
          if (
            e.button ||
            !e.isPrimary ||
            (e.target as Element).closest("button,input,a,select,textarea")
          )
            return
          start.current = e.clientX + (open ? rail.current!.offsetWidth : 0)
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (start.current !== null)
            drag(
              Math.min(
                0,
                Math.max(-rail.current!.offsetWidth, e.clientX - start.current)
              )
            )
        }}
        onPointerCancel={() => {
          drag(null)
          start.current = null
        }}
        onPointerUp={(e) => {
          if (start.current !== null)
            set(e.clientX - start.current < -rail.current!.offsetWidth / 2)
          start.current = null
          drag(null)
        }}
      >
        {children}
        <Button
          ref={toggle}
          kind="icon"
          aria-expanded={open}
          aria-controls={id}
          aria-label={label}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Ellipsis />}
        </Button>
      </div>
      <div
        id={id}
        ref={rail}
        inert={!open}
        onClick={() => {
          set(false)
          toggle.current?.focus()
        }}
      >
        {actions}
      </div>
    </div>
  )
}

export function ExpandableSearch({
  value,
  onChange,
  label,
}: {
  value: string
  onChange: (value: string) => void
  label: string
}) {
  const [expanded, set] = useState(false)
  const field = useRef<HTMLInputElement>(null),
    trigger = useRef<HTMLButtonElement>(null)
  const id = useId(),
    open = expanded || !!value
  function close() {
    onChange("")
    set(false)
    trigger.current?.focus()
  }
  return (
    <div
      className="am-ix-search"
      data-open={open}
      onKeyDown={(e) => {
        if (e.key === "Escape") close()
      }}
    >
      <Button
        ref={trigger}
        aria-label={open ? "Close search" : label}
        aria-controls={id}
        aria-expanded={open}
        kind={open ? "icon" : "quiet"}
        onClick={() => {
          if (open) close()
          else {
            set(true)
            requestAnimationFrame(() => field.current?.focus())
          }
        }}
      >
        {open ? (
          <X />
        ) : (
          <>
            <Search />
            {label}
          </>
        )}
      </Button>
      <input
        ref={field}
        id={id}
        type="search"
        inert={!open}
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export function ReactionBar({
  items,
  onToggle,
}: {
  items: readonly {
    id: string
    label: string
    icon: ReactNode
    count: number
    active: boolean
  }[]
  onToggle: (id: string) => void
}) {
  return (
    <div className="am-line">
      {items.map((item) => (
        <Button
          key={item.id}
          kind={item.active ? "solid" : "quiet"}
          aria-label={item.label + ", " + item.count}
          aria-pressed={item.active}
          onClick={() => onToggle(item.id)}
        >
          <span className="am-ix-reaction">
            {item.icon}
            <AnimatedCounter value={item.count} />
          </span>
        </Button>
      ))}
    </div>
  )
}

export function OnboardingChecklist({
  title,
  items,
  onToggle,
}: {
  title: string
  items: readonly { id: string; title: string; done: boolean }[]
  onToggle: (id: string) => void
}) {
  const count = items.filter((i) => i.done).length
  return (
    <div className="am-stack am-ix-list">
      <div className="am-row">
        <strong>{title}</strong>
        <small role="status">
          {count} / {items.length}
        </small>
      </div>
      <div aria-hidden>
        {items.map((item) => (
          <i key={item.id} data-done={item.done} />
        ))}
      </div>
      {items.map((item) => (
        <button
          type="button"
          key={item.id}
          role="checkbox"
          aria-checked={item.done}
          onClick={() => onToggle(item.id)}
        >
          <span>
            <Check />
          </span>
          {item.title}
          <ChevronRight />
        </button>
      ))}
    </div>
  )
}
