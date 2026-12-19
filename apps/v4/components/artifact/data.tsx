"use client"

import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Columns2,
  Search,
} from "lucide-react"
import { Popover } from "radix-ui"
import {
  DayPicker,
  MonthGrid,
  type DateRange,
  type MonthGridProps,
} from "react-day-picker"

import {
  ActionText,
  Button,
  Directory,
  Entry,
  Tick,
  type ControlSize,
} from "./controls"
import { placement, screen } from "./metrics"

export function Trend({
  values,
  labels,
  title,
}: {
  values: number[]
  labels: string[]
  title: string
}) {
  const id = useId().replace(/:/g, "")
  const patternRef = useRef<SVGPatternElement>(null)
  // Screen density follows the --pitch token (Creator Studio "Screen
  // dots"), same contract as Print in graphics.tsx: the authored geometry
  // assumes pitch 6, wider pitches thin the dots and widen the tile.
  // Direct DOM writes keep SSR markup identical to the authored geometry.
  useEffect(() => {
    const node = patternRef.current
    if (!node) return
    const pitch =
      parseFloat(getComputedStyle(node).getPropertyValue("--pitch")) ||
      screen.pitch
    const scale = Math.min(2, Math.max(0.5, screen.pitch / pitch))
    node.setAttribute("width", String(pitch))
    const rows = Math.ceil(108 / pitch)
    node.querySelectorAll("circle").forEach((circle, k) => {
      circle.setAttribute("cx", String(pitch / 2))
      circle.setAttribute("cy", String((k + 0.5) * pitch))
      circle.setAttribute(
        "r",
        String((screen.chartRadius - k * screen.sampleStep) * scale)
      )
    })
    node.setAttribute("data-rows", String(rows))
  }, [])
  const [selected, set] = useState<number>()
  if (!values.length) return <p role="status">No readings for this interval.</p>
  const lo = Math.min(0, ...values),
    hi = Math.max(0, ...values),
    span = hi - lo || 1
  const x = (i: number) =>
    values.length === 1 ? 165 : (i * 330) / (values.length - 1)
  const y = (v: number) => 106 - ((v - lo) * 98) / span
  const points = values.map((v, i) => x(i) + "," + y(v)).join(" ")
  const i =
    selected !== undefined && selected < values.length ? selected : undefined
  return (
    <div className="am-trend" role="group" aria-label={title}>
      <svg viewBox="0 0 330 108" preserveAspectRatio="none" aria-hidden>
        <defs>
          <pattern
            ref={patternRef}
            id={id}
            width={screen.pitch}
            height="108"
            patternUnits="userSpaceOnUse"
          >
            {Array.from({ length: 18 }, (_, k) => (
              <circle
                key={k}
                cx={screen.pitch / 2}
                cy={(k + 0.5) * screen.pitch}
                r={screen.chartRadius - k * screen.sampleStep}
                fill="currentColor"
              />
            ))}
          </pattern>
        </defs>
        {[8, 57, 106].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "H330"}
            stroke="var(--line)"
            strokeDasharray="3 3"
          />
        ))}
        {/* A period change replaces one graphic. Live values within the
            same period update in place without replaying the reveal. */}
        <g className="am-series" key={values.length}>
          {values.length > 1 && (
            <polygon
              points={"0," + y(0) + " " + points + " 330," + y(0)}
              fill={"url(#" + id + ")"}
              opacity=".92"
            />
          )}
          <polyline
            points={points}
            stroke="currentColor"
            fill="none"
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        {i !== undefined && (
          <line x1={x(i)} x2={x(i)} y1="0" y2="108" stroke="currentColor" />
        )}
        {(i !== undefined || values.length === 1) && (
          <circle
            cx={x(i ?? 0)}
            cy={y(values[i ?? 0])}
            r="4"
            stroke="var(--paper)"
            strokeWidth="2"
            fill="currentColor"
          />
        )}
      </svg>
      <div className="am-points" onMouseLeave={() => set(undefined)}>
        {values.map((v, n) => (
          <button
            key={n}
            tabIndex={n === (i ?? 0) ? 0 : -1}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault()
                const next =
                  e.key === "ArrowRight"
                    ? e.currentTarget.nextElementSibling
                    : e.currentTarget.previousElementSibling
                if (next instanceof HTMLElement) next.focus()
              }
            }}
            aria-label={labels[n] + ": " + v}
            onFocus={() => set(n)}
            onBlur={() => set(undefined)}
            onPointerEnter={() => set(n)}
            onClick={() => set(n)}
            style={{
              left: x(n) / 3.3 + "%",
              width: 100 / (values.length - 1 || 1) + "%",
            }}
          />
        ))}
      </div>
      {i !== undefined && (
        <output style={{ left: Math.max(19, Math.min(81, x(i) / 3.3)) + "%" }}>
          {labels[i]} · {values[i]}
        </output>
      )}
      <div className="am-row">
        {Array.from({ length: Math.min(5, values.length) }, (_, k) => (
          <small
            key={k}
            style={{
              left:
                x(
                  Math.round(
                    (k * (values.length - 1)) /
                      Math.min(4, values.length - 1 || 1)
                  )
                ) /
                  3.3 +
                "%",
            }}
          >
            {
              labels[
                Math.round(
                  (k * (values.length - 1)) /
                    Math.min(4, values.length - 1 || 1)
                )
              ]
            }
          </small>
        ))}
      </div>
    </div>
  )
}
const visits = [
  112, 165, 148, 236, 207, 222, 190, 266, 302, 264, 350, 316, 314, 232, 258,
  224, 266, 360, 336, 421, 386, 477, 430, 401, 458, 428, 500, 550, 528, 610,
]
export function Analytics() {
  const [period, set] = useState("30 days")
  const values = visits.slice(-parseInt(period))
  const total = values.reduce((a, b) => a + b, 0)
  const prior = [
    145, 120, 162, 210, 178, 239, 189, 242, 212, 283, 293, 258, 294, 317, 362,
    309, 377, 301, 390, 364, 320, 396, 359, 400, 420, 403, 386, 413, 440, 455,
  ]
  const baseline = [...prior, ...visits]
    .slice(-values.length * 2, -values.length)
    .reduce((a, b) => a + b, 0)
  const delta = Math.round((total / baseline - 1) * 1000) / 10
  return (
    <div className="am-stack am-analytics">
      <header className="am-row">
        <small>Traffic / {String(values.length).padStart(3, "0")}</small>
        <Directory
          label="Period"
          items={["7 days", "14 days", "30 days"]}
          value={period}
          onValueChange={set}
        />
      </header>
      <div className="am-row">
        <strong>{total.toLocaleString("en-US")}</strong>
        <span
          className="am-delta"
          title={"Previous period · " + baseline + " views"}
        >
          <ArrowUpRight />
          {delta}%
        </span>
      </div>
      <div className="am-row">
        <small>Page views</small>
        <small>vs. prior period</small>
      </div>
      <Trend
        title="Daily page views"
        values={values}
        labels={values.map((_, i) => "Jun " + (31 - values.length + i))}
      />
    </div>
  )
}
// Only the grid turns over. The navigation buttons and the caption's live
// region stay mounted when the user advances to another month.
function CalendarGrid(props: MonthGridProps) {
  return <MonthGrid key={props["aria-label"]} {...props} />
}

export function Calendar({
  range,
  setRange,
}: {
  range?: DateRange
  setRange: (r: DateRange | undefined) => void
}) {
  return (
    <DayPicker
      className="am-cal"
      mode="range"
      selected={range}
      onSelect={setRange}
      defaultMonth={range?.from}
      showOutsideDays
      fixedWeeks
      components={{
        MonthGrid: CalendarGrid,
        Chevron: ({ orientation }) =>
          orientation === "left" ? <ChevronLeft /> : <ChevronRight />,
      }}
    />
  )
}
export function DatePicker({ size }: { size?: ControlSize } = {}) {
  const [range, set] = useState<DateRange>()
  const format = (d?: Date) =>
    d?.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "2-digit",
    })
  return (
    <Popover.Root>
      <Popover.Trigger data-size={size} className="am-directory">
        <CalendarDays />
        {range?.from
          ? format(range.from) + " – " + (format(range.to) ?? "End date")
          : "Choose dates"}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="am am-popup"
          align="start"
          sideOffset={placement.sideOffset}
          collisionPadding={placement.collisionPadding}
        >
          <Calendar range={range} setRange={set} />
          <Popover.Arrow width={0} height={0} aria-hidden />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

/* ISO day helpers (yyyy-mm-dd) shared by the single-date picker and the
   filter bar. Local time mirrors <input type="date"> values. */
export function isoDay(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0")
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate())
}
export function parseIsoDay(value: string): Date | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return undefined
  const d = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return isoDay(d) === value ? d : undefined
}
export function formatIsoDay(value: string) {
  const d = parseIsoDay(value)
  return d
    ? d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : value
}

/** Single-day picker on our Calendar: a labelled trigger (styled like
    Entry/Directory) opening a one-month grid. Value is an ISO day. */
export function DayPickerField({
  label,
  value,
  onChange,
  size,
  min,
  max,
  required,
  disabled,
}: {
  label: string
  value: string
  onChange: (iso: string) => void
  size?: ControlSize
  min?: string
  max?: string
  required?: boolean
  disabled?: boolean
}) {
  const selected = parseIsoDay(value)
  const [month, setMonth] = useState<Date | undefined>(selected)
  const [open, setOpen] = useState(false)
  const minDate = min ? parseIsoDay(min) : undefined
  const maxDate = max ? parseIsoDay(max) : undefined
  function pick(d: Date | undefined) {
    if (!d) return
    setMonth(d)
    onChange(isoDay(d))
    setOpen(false)
  }
  return (
    <div className="am-select" data-size={size}>
      <small id={label + "-label"}>{label}</small>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          className="am-directory"
          aria-labelledby={label + "-label"}
          aria-required={required || undefined}
          disabled={disabled}
        >
          <span>
            <CalendarDays aria-hidden />{" "}
            {value ? formatIsoDay(value) : "Choose date"}
          </span>
          <ChevronsUpDown aria-hidden />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            className="am am-popup"
            align="start"
            sideOffset={placement.sideOffset}
            collisionPadding={placement.collisionPadding}
          >
            <DayPicker
              className="am-cal"
              mode="single"
              required
              selected={selected}
              month={month}
              onMonthChange={setMonth}
              onSelect={pick}
              disabled={[
                ...(minDate ? [{ before: minDate }] : []),
                ...(maxDate ? [{ after: maxDate }] : []),
              ]}
              showOutsideDays
              fixedWeeks
              components={{
                MonthGrid: CalendarGrid,
                Chevron: ({ orientation }) =>
                  orientation === "left" ? <ChevronLeft /> : <ChevronRight />,
              }}
            />
            <Popover.Arrow width={0} height={0} aria-hidden />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  )
}
export function Pagination({
  page,
  count,
  go,
}: {
  page: number
  count: number
  go: (n: number) => void
}) {
  return (
    <nav aria-label="Pagination" className="am-flex am-pages">
      <Button
        kind="icon"
        aria-label="Previous page"
        disabled={!page}
        onClick={() => go(page - 1)}
      >
        <ChevronLeft />
      </Button>
      {Array.from({ length: count }, (_, i) => (
        <button
          aria-current={i === page ? "page" : undefined}
          key={i}
          onClick={() => go(i)}
        >
          <ActionText>{String(i + 1).padStart(2, "0")}</ActionText>
        </button>
      ))}
      <Button
        kind="icon"
        aria-label="Next page"
        disabled={page >= count - 1}
        onClick={() => go(page + 1)}
      >
        <ChevronRight />
      </Button>
    </nav>
  )
}
export type RecordRow = { name: string; amount: number; detail: ReactNode }
export function Ledger({ rows }: { rows: RecordRow[] }) {
  const [query, filter] = useState(""),
    [desc, sort] = useState(true),
    [page, go] = useState(0),
    [visible, show] = useState(true)
  const [selected, select] = useState<string[]>([])
  const data = rows
    .filter((r) => r.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (a.amount - b.amount) * (desc ? -1 : 1))
  const slice = data.slice(page * 3, page * 3 + 3)
  const checked = slice.filter((x) => selected.includes(x.name)).length
  return (
    <div className="am-stack am-ledger">
      <div className="am-row">
        <Entry
          label="Edition register"
          type="search"
          leading={<Search />}
          placeholder="Filter by name"
          value={query}
          onChange={(e) => {
            filter(e.target.value)
            go(0)
          }}
        />
        <Button
          aria-label="Toggle usage column"
          aria-pressed={visible}
          kind="quiet"
          onClick={() => show(!visible)}
        >
          <Columns2 />
        </Button>
      </div>
      <table>
        <thead>
          <tr>
            <th>
              <Tick
                aria-label="Select page"
                disabled={!slice.length}
                checked={
                  checked === 0
                    ? false
                    : checked === slice.length
                      ? true
                      : "indeterminate"
                }
                onCheckedChange={(on) =>
                  select(
                    on
                      ? [...new Set([...selected, ...slice.map((x) => x.name)])]
                      : selected.filter(
                          (name) => !slice.some((x) => x.name === name)
                        )
                  )
                }
              />
            </th>
            <th>Plate / Pigment</th>
            {visible && (
              <th aria-sort={desc ? "descending" : "ascending"}>
                <button onClick={() => sort(!desc)}>
                  <ActionText>Usage</ActionText> <ChevronsUpDown />
                </button>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {slice.map((r) => (
            <tr key={r.name} data-selected={selected.includes(r.name)}>
              <td>
                <Tick
                  aria-label={"Select " + r.name}
                  checked={selected.includes(r.name)}
                  onCheckedChange={(on) =>
                    select(
                      on
                        ? [...selected, r.name]
                        : selected.filter((x) => x !== r.name)
                    )
                  }
                />
              </td>
              <td>
                <details>
                  <summary>
                    <small>
                      {String(rows.indexOf(r) + 1).padStart(2, "0")}
                    </small>{" "}
                    {r.name}
                  </summary>
                  <div className="am-row-detail">{r.detail}</div>
                </details>
              </td>
              {visible && (
                <td>
                  <span className="am-usage">
                    <i key={String(desc)} style={{ width: r.amount + "%" }} />
                  </span>
                  {r.amount}%
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {!slice.length && <p>No matching editions</p>}
      <div className="am-row">
        <small>{selected.length} selected</small>
        <Pagination count={Math.ceil(data.length / 3)} page={page} go={go} />
      </div>
    </div>
  )
}
