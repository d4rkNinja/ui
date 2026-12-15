"use client"

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react"
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
} from "lucide-react"

import { Button, Entry } from "./controls"
import { NativeSelect } from "./forms"

// Dates are civil ISO dates in one studio. UTC arithmetic keeps navigation
// independent of the visitor's timezone and daylight-saving boundaries.
export type StudioBooking = {
  id: string
  title: string
  date: string
  /** Minutes from midnight, in the studio's local time. */
  start: number
  duration: number
}
type Draft = Omit<StudioBooking, "id">
const opens = 8 * 60,
  closes = 18 * 60,
  step = 30
const starts = Array.from(
  { length: (closes - opens) / step },
  (_, i) => opens + i * step
)
const durations = [30, 60, 90, 120, 180, 240]
const pad = (n: number) => String(n).padStart(2, "0")
function time(n: number) {
  return pad(Math.floor(n / 60)) + ":" + pad(n % 60)
}
function dayValue(date: string) {
  return new Date(date + "T00:00:00Z")
}
function iso(d: Date) {
  return d.toISOString().slice(0, 10)
}
function shift(date: string, days: number) {
  const d = dayValue(date)
  d.setUTCDate(d.getUTCDate() + days)
  return iso(d)
}
function weekday(date: string) {
  return (dayValue(date).getUTCDay() + 6) % 7
}
function moveMonth(date: string, delta: number) {
  const d = dayValue(date)
  const last = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + delta + 1, 0)
  )
  d.setUTCMonth(
    d.getUTCMonth() + delta,
    Math.min(d.getUTCDate(), last.getUTCDate())
  )
  return iso(d)
}
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" })
const month = format({ month: "long", year: "numeric" })
const dateLabel = format({
  weekday: "long",
  month: "short",
  day: "numeric",
  year: "numeric",
})
const dayHeading = format({ weekday: "short", month: "short", day: "numeric" })
const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
function daily(items: readonly StudioBooking[], date: string) {
  return items
    .filter((item) => item.date === date)
    .sort((a, b) => a.start - b.start)
}
function available(
  items: readonly StudioBooking[],
  start: number,
  duration: number
) {
  return (
    start >= opens &&
    start + duration <= closes &&
    !items.some(
      (b) => b.start < start + duration && b.start + b.duration > start
    )
  )
}

export function TimeDial({
  value,
  onChange,
  min = opens,
  max = closes - step,
  increment = step,
  label = "Start time",
}: {
  value: number
  onChange: (minutes: number) => void
  min?: number
  max?: number
  increment?: number
  label?: string
}) {
  const [dragging, drag] = useState(false)
  const clamp = (n: number) => Math.min(max, Math.max(min, n))
  const range = Math.max(1, max - min)
  const ratio = (clamp(value) - min) / range
  function point(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - r.left - r.width / 2,
      y = e.clientY - r.top - r.height / 2
    if (Math.hypot(x, y) < r.width * 0.15) return
    const angle = (Math.atan2(x, -y) * 180) / Math.PI
    const n = clamp(
      min + Math.round((((angle + 135) / 270) * range) / increment) * increment
    )
    if (n !== value) onChange(n)
  }
  return (
    <div
      className="am-sc-dial"
      role="slider"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={time(value)}
      data-dragging={dragging}
      tabIndex={0}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return
        e.currentTarget.setPointerCapture(e.pointerId)
        e.currentTarget.focus({ preventScroll: true })
        drag(true)
        point(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e)
      }}
      onLostPointerCapture={() => drag(false)}
      onKeyDown={(e) => {
        const actions: Record<string, number> = {
          Home: min,
          End: max,
          ArrowLeft: value - increment,
          ArrowDown: value - increment,
          ArrowRight: value + increment,
          ArrowUp: value + increment,
          PageUp: value + 2 * increment,
          PageDown: value - 2 * increment,
        }
        if (!Object.hasOwn(actions, e.key)) return
        e.preventDefault()
        onChange(clamp(actions[e.key]))
      }}
    >
      <svg viewBox="0 0 200 200" aria-hidden>
        <circle
          cx="100"
          cy="100"
          r="70"
          stroke="var(--line)"
          strokeDasharray="1 4"
          fill="none"
        />
        {Array.from({ length: 61 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + (i * 4.5 - 135) + " 100 100)"}
            d={i % 5 ? "M100 8v7" : "M100 8v13"}
            strokeWidth={i % 5 ? 2 : 3}
            strokeLinecap="round"
            stroke={i <= ratio * 60 ? "var(--primary)" : "var(--line)"}
          />
        ))}
        <g style={{ transform: "rotate(" + (ratio * 270 - 135) + "deg)" }}>
          <path
            d="M100 4v30"
            stroke="var(--coral)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="100" cy="34" r="5" fill="var(--coral)" />
        </g>
      </svg>
      <div aria-hidden>
        <small>{label}</small>
        <strong>{time(value)}</strong>
      </div>
      <small aria-hidden>
        {time(min)} — {time(max)}
      </small>
    </div>
  )
}

type DayProps = {
  date: string
  onChange: (date: string) => void
  bookings?: readonly StudioBooking[]
}
export function DateReel({ date, onChange, bookings = [] }: DayProps) {
  const start = shift(date, -weekday(date))
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  return (
    <div className="am-sc-reel">
      <div className="am-sc-row">
        <Button
          kind="icon"
          aria-label="Previous week"
          onClick={() => onChange(shift(date, -7))}
        >
          <ChevronLeft />
        </Button>
        <strong aria-live="polite">{month.format(dayValue(date))}</strong>
        <Button
          kind="icon"
          aria-label="Next week"
          onClick={() => onChange(shift(date, 7))}
        >
          <ChevronRight />
        </Button>
      </div>
      <div className="am-sc-days" role="group" aria-label="Week">
        {weekdays.map((name, i) => {
          const day = shift(start, i)
          const count = daily(bookings, day).length
          return (
            <button
              key={i}
              type="button"
              aria-pressed={date === day}
              aria-label={
                dateLabel.format(dayValue(day)) + ", " + count + " bookings"
              }
              ref={(el) => {
                buttons.current[i] = el
              }}
              onClick={() => onChange(day)}
              onKeyDown={(e) => {
                const offset =
                  e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0
                if (!offset) return
                e.preventDefault()
                onChange(shift(day, offset))
                buttons.current[(i + offset + 7) % 7]?.focus()
              }}
            >
              <small>{name}</small>
              <span key={day}>{day.slice(-2)}</span>
              <i aria-hidden data-booked={!!count} />
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function AvailabilitySlots({
  date,
  bookings,
  value,
  duration,
  onChange,
  label = "Start time",
}: {
  date: string
  bookings: readonly StudioBooking[]
  value: number | null
  duration: number
  onChange: (minutes: number) => void
  label?: string
}) {
  const items = daily(bookings, date)
  return (
    <div className="am-sc-slots" role="group" aria-label={label}>
      {starts.map((n) => (
        <button
          key={n}
          type="button"
          disabled={!available(items, n, duration)}
          aria-pressed={value === n}
          onClick={() => onChange(n)}
        >
          {time(n)}
        </button>
      ))}
    </div>
  )
}

export function BookingForm({
  date,
  bookings,
  booking,
  onSave,
  onCancel,
  onDelete,
}: {
  date: string
  bookings: readonly StudioBooking[]
  booking?: StudioBooking
  onSave: (data: Draft) => void
  onCancel?: () => void
  onDelete?: (id: string) => void
}) {
  const [title, rename] = useState(booking?.title ?? "")
  const [day, setDate] = useState(booking?.date ?? date)
  const [duration, resize] = useState(booking?.duration ?? 60)
  const other = bookings.filter((b) => b.id !== booking?.id)
  const items = daily(other, day)
  const free = starts.filter((n) => available(items, n, duration))
  const [start, choose] = useState(booking?.start ?? free[0] ?? opens)
  const [deleting, confirm] = useState(false)
  const okay = !!day && free.includes(start)
  function change(next: string, length: number) {
    setDate(next)
    resize(length)
    const possible = starts.filter((n) =>
      available(daily(other, next), n, length)
    )
    if (!possible.includes(start)) choose(possible[0] ?? opens)
  }
  return (
    <form
      className="am-sc-book"
      onSubmit={(e) => {
        e.preventDefault()
        if (okay && title.trim() && !deleting)
          onSave({ date: day, title: title.trim(), start, duration })
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && deleting) {
          e.preventDefault()
          confirm(false)
        }
      }}
    >
      <div className="am-sc-pair">
        <Entry
          label="Booking name"
          placeholder="Edition title"
          value={title}
          onChange={(e) => rename(e.target.value)}
          required
          maxLength={80}
        />
        <Entry
          label="Date"
          type="date"
          min="1000-01-01"
          max="9998-12-31"
          required
          value={day}
          onChange={(e) => change(e.target.value, duration)}
        />
        <NativeSelect
          label="Duration"
          value={duration}
          onChange={(e) => change(day, +e.target.value)}
        >
          {durations.map((n) => (
            <option value={n} key={n}>
              {n} min
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="am-sc-pick">
        <TimeDial value={start} max={closes - duration} onChange={choose} />
        <div className="am-sc-times">
          <small>Available starts</small>
          <AvailabilitySlots
            date={day}
            bookings={other}
            value={start}
            duration={duration}
            onChange={choose}
          />
        </div>
      </div>
      <div className="am-sc-row">
        <small role="status">
          {!day
            ? "Choose a date"
            : okay
              ? time(start) + " → " + time(start + duration)
              : free.length
                ? "Time unavailable. Choose another start."
                : "Fully booked. Change the date or duration."}
        </small>
        {deleting && booking ? (
          <div className="am-sc-row">
            <strong>Delete booking?</strong>
            <Button kind="quiet" onClick={() => confirm(false)}>
              Keep
            </Button>
            <Button kind="danger" onClick={() => onDelete?.(booking.id)}>
              Delete
            </Button>
          </div>
        ) : (
          <div className="am-sc-row">
            {booking && onDelete && (
              <Button
                kind="icon"
                aria-label="Delete booking"
                onClick={() => confirm(true)}
              >
                <Trash2 />
              </Button>
            )}
            {onCancel && (
              <Button kind="quiet" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={!okay || !title.trim()}>
              <Check />
              {booking ? "Save changes" : "Book session"}
            </Button>
          </div>
        )}
      </div>
    </form>
  )
}

export function DailyAgenda({
  date,
  bookings,
  onEdit,
  onAdd,
}: {
  date: string
  bookings: readonly StudioBooking[]
  onEdit?: (booking: StudioBooking) => void
  onAdd?: () => void
}) {
  const items = daily(bookings, date)
  const total = items.reduce((sum, b) => sum + b.duration, 0)
  return (
    <div className="am-sc-agenda">
      <div className="am-sc-row">
        <strong>{dayHeading.format(dayValue(date))}</strong>
        <small>{total / 60} h booked</small>
      </div>
      <div className="am-sc-strip" aria-hidden>
        {starts.map((n) => (
          <i key={n} data-busy={!available(items, n, step)} />
        ))}
      </div>
      <div className="am-sc-row">
        <small>{time(opens)}</small>
        <small>{time(closes)}</small>
      </div>
      <div key={date} className="am-sc-events">
        {items.map((item) => {
          const content = (
            <>
              <small>
                {time(item.start)} — {time(item.start + item.duration)}
              </small>
              <span>{item.title}</span>
            </>
          )
          return onEdit ? (
            <button key={item.id} type="button" onClick={() => onEdit(item)}>
              {content}
              <ChevronRight />
            </button>
          ) : (
            <div key={item.id}>{content}</div>
          )
        })}
        {!items.length && <p>No sessions booked.</p>}
      </div>
      {onAdd && (
        <Button kind="quiet" onClick={onAdd}>
          <Plus />
          New booking
        </Button>
      )}
    </div>
  )
}

function MonthGrid({ date, onChange, bookings = [] }: DayProps) {
  const active = useRef<HTMLButtonElement>(null)
  const focusNext = useRef(false)
  useLayoutEffect(() => {
    if (focusNext.current) {
      focusNext.current = false
      active.current?.focus()
    }
  }, [date])
  const first = date.slice(0, 8) + "01",
    start = shift(first, -weekday(first))
  const count =
    Math.ceil(
      (weekday(first) + Number(shift(moveMonth(first, 1), -1).slice(-2))) / 7
    ) * 7
  return (
    <div className="am-sc-month" role="group" aria-label="Month">
      {weekdays.map((w) => (
        <small key={w}>{w}</small>
      ))}
      {Array.from({ length: count }, (_, i) => {
        const day = shift(start, i),
          items = daily(bookings, day)
        return (
          <button
            type="button"
            key={day}
            aria-label={
              dateLabel.format(dayValue(day)) +
              ", " +
              items.length +
              " bookings"
            }
            data-outside={day.slice(0, 7) !== date.slice(0, 7)}
            aria-pressed={day === date}
            tabIndex={day === date ? 0 : -1}
            ref={day === date ? active : undefined}
            onKeyDown={(e) => {
              const offsets: Record<string, number> = {
                ArrowLeft: -1,
                ArrowRight: 1,
                ArrowUp: -7,
                ArrowDown: 7,
                Home: -weekday(day),
                End: 6 - weekday(day),
              }
              if (typeof offsets[e.key] !== "number") return
              e.preventDefault()
              const to = shift(day, offsets[e.key])
              if (to !== date) {
                focusNext.current = true
                onChange(to)
              }
            }}
            onClick={() => onChange(day)}
          >
            <span>{Number(day.slice(-2))}</span>
            {items.length > 0 && (
              <b aria-hidden>
                {items.slice(0, 4).map((b) => (
                  <i key={b.id} />
                ))}
              </b>
            )}
          </button>
        )
      })}
    </div>
  )
}

export function StudioCalendar({
  initialDate,
  initialBookings = [],
  title = "Pressroom",
  onChange,
}: {
  initialDate: string
  initialBookings?: readonly StudioBooking[]
  title?: string
  onChange?: (bookings: readonly StudioBooking[]) => void
}) {
  const prefix = useId(),
    serial = useRef(0)
  const [date, select] = useState(initialDate)
  const [bookings, set] = useState(initialBookings)
  const [view, toggle] = useState<"month" | "week">("month")
  const [editing, edit] = useState<StudioBooking | "new" | null>(null)
  const [message, announce] = useState("")
  const area = useRef<HTMLDivElement>(null)
  function focus() {
    area.current?.focus({ preventScroll: true })
  }
  function change(
    items: readonly StudioBooking[],
    day: string,
    notice: string
  ) {
    set(items)
    select(day)
    edit(null)
    announce(notice)
    focus()
    onChange?.(items)
  }
  function start(item: StudioBooking | "new") {
    edit(item)
    announce("")
    focus()
  }
  function pick(day: string) {
    select(day)
    announce("")
  }
  const weekly = view === "week"
  const backdrop = weekly
    ? shift(date, -weekday(date))
    : date.slice(0, 8) + "01"
  const count = bookings.filter((item) =>
    weekly
      ? item.date >= backdrop && item.date < shift(backdrop, 7)
      : item.date.slice(0, 7) === date.slice(0, 7)
  ).length
  const current = editing === "new" ? undefined : (editing ?? undefined)
  return (
    <div className="am-sc-screen">
      <header className="am-sc-row">
        <div className="am-sc-brand">
          <i aria-hidden />
          <strong>{title}</strong>
        </div>
        <small>Studio 01 / Reservations</small>
      </header>
      <div className="am-sc-main" ref={area} tabIndex={-1}>
        {editing ? (
          <>
            <div className="am-sc-row">
              <Button kind="quiet" onClick={() => edit(null)}>
                <ArrowLeft />
                Calendar
              </Button>
              <strong>{current ? "Edit booking" : "Reserve the press"}</strong>
            </div>
            <BookingForm
              date={date}
              bookings={bookings}
              booking={current}
              onCancel={() => {
                edit(null)
                focus()
              }}
              onSave={(data) =>
                change(
                  current
                    ? bookings.map((item) =>
                        item.id === current.id ? { ...item, ...data } : item
                      )
                    : [
                        ...bookings,
                        { ...data, id: prefix + "-" + ++serial.current },
                      ],
                  data.date,
                  current ? "Changes saved" : "Booking added"
                )
              }
              onDelete={(id) =>
                change(
                  bookings.filter((b) => b.id !== id),
                  date,
                  "Booking deleted"
                )
              }
            />
          </>
        ) : (
          <>
            <div className="am-sc-row">
              <div>
                <small>
                  {count} sessions / {weekly ? "week" : "month"}
                </small>
                <h3>{month.format(dayValue(date))}</h3>
              </div>
              <div className="am-sc-views">
                {(["month", "week"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => toggle(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="am-sc-layout">
              <div className="am-sc-page">
                {weekly ? (
                  <DateReel date={date} onChange={pick} bookings={bookings} />
                ) : (
                  <>
                    <div className="am-sc-row">
                      <Button
                        kind="icon"
                        aria-label="Previous month"
                        onClick={() => pick(moveMonth(date, -1))}
                      >
                        <ChevronLeft />
                      </Button>
                      <button
                        className="am-sc-return"
                        type="button"
                        onClick={() => pick(initialDate)}
                      >
                        {dayHeading.format(dayValue(initialDate))}
                      </button>
                      <Button
                        kind="icon"
                        aria-label="Next month"
                        onClick={() => pick(moveMonth(date, 1))}
                      >
                        <ChevronRight />
                      </Button>
                    </div>
                    <MonthGrid
                      date={date}
                      onChange={pick}
                      bookings={bookings}
                    />
                  </>
                )}
              </div>
              <DailyAgenda
                date={date}
                bookings={bookings}
                onEdit={start}
                onAdd={() => start("new")}
              />
            </div>
          </>
        )}
      </div>
      <footer className="am-sc-row">
        <small role="status">{message || "Studio time / 24h"}</small>
        <small>08 — 18</small>
      </footer>
    </div>
  )
}
