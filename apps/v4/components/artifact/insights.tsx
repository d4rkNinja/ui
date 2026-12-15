"use client"

import { useRef, useState, type PointerEvent } from "react"
import {
  ArrowDownRight,
  ArrowDownToLine,
  ArrowUpRight,
  Minus,
} from "lucide-react"

import { Button, Segments } from "./controls"
import { AnimatedCounter } from "./interactions"

export type ChartPoint = { label: string; value: number }
export type ChartInterval = [number, number]
type BrushProps = {
  points: readonly ChartPoint[]
  label: string
  interval: ChartInterval
  onChange: (range: ChartInterval) => void
}

const format = (value: number) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 2 })
const sum = (data: readonly ChartPoint[]) =>
  data.reduce((n, d) => n + d.value, 0)
const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n))
function bounds([a, b]: ChartInterval, length: number): ChartInterval {
  const start = clamp(Math.round(a), length - 1)
  return [start, Math.max(start, clamp(Math.round(b), length - 1))]
}

/** Non-negative samples, in display order. Both endpoints are inclusive. */
export function BrushChart({ points, label, interval, onChange }: BrushProps) {
  const drag = useRef<{ anchor: number; initial: ChartInterval } | null>(null)
  if (!points.length) return <p>No samples in this period.</p>
  const n = points.length
  const [a, b] = bounds(interval, n)
  const peak = Math.max(1, ...points.map((p) => p.value))
  function position(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    return clamp(
      Math.floor(((event.clientX - box.left) * n) / box.width),
      n - 1
    )
  }
  function extend(x: number) {
    const state = drag.current
    if (state) onChange([Math.min(x, state.anchor), Math.max(x, state.anchor)])
  }
  function handle(first: boolean) {
    const i = first ? a : b
    const min = first ? 0 : a,
      max = first ? b : n - 1
    return (
      <span
        role="slider"
        tabIndex={0}
        aria-label={label + (first ? " start" : " end")}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={i}
        aria-valuetext={points[i].label + ", " + format(points[i].value)}
        data-endpoint={first ? "start" : "end"}
        style={{ left: ((first ? a : b + 1) * 100) / n + "%" }}
        onKeyDown={(event) => {
          let next = i
          switch (event.key) {
            case "ArrowLeft":
            case "ArrowDown":
              next--
              break
            case "ArrowRight":
            case "ArrowUp":
              next++
              break
            case "PageUp":
              next += 7
              break
            case "PageDown":
              next -= 7
              break
            case "Home":
              next = min
              break
            case "End":
              next = max
              break
            default:
              return
          }
          event.preventDefault()
          next = Math.max(min, Math.min(max, next))
          onChange(first ? [next, b] : [a, next])
        }}
      />
    )
  }
  return (
    <div className="am-in-brush" role="group" aria-label={label}>
      <div
        className="am-in-plot"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return
          const point = position(event)
          const endpoint = (event.target as HTMLElement).dataset.endpoint
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = {
            initial: [a, b],
            anchor: endpoint === "start" ? b : endpoint === "end" ? a : point,
          }
          if (!endpoint) extend(point)
        }}
        onPointerMove={(event) => {
          if (event.isPrimary && drag.current) extend(position(event))
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
        onPointerCancel={() => {
          if (drag.current) onChange(drag.current.initial)
          drag.current = null
        }}
        onPointerUp={() => {
          drag.current = null
        }}
      >
        <div
          className="am-in-window"
          style={{
            transform:
              "translateX(" +
              (100 * a) / n +
              "%) scaleX(" +
              (b - a + 1) / n +
              ")",
          }}
        />
        {points.map((p, i) => (
          <span
            key={i}
            className="am-in-column"
            data-on={i >= a && i <= b}
            title={p.label + " · " + format(p.value)}
          >
            <i
              style={{ transform: "scaleY(" + clamp(p.value / peak, 1) + ")" }}
            />
          </span>
        ))}
        {handle(true)}
        {handle(false)}
      </div>
      <div className="am-in-row">
        <small>{points[0].label}</small>
        <small>{points[n - 1].label}</small>
      </div>
      <div className="am-in-row">
        <small>
          {points[a].label} – {points[b].label}
        </small>
        <output>{format(sum(points.slice(a, b + 1)))}</output>
      </div>
    </div>
  )
}

type SeriesProps = {
  items: readonly ChartPoint[]
  label: string
  selected?: string
  onSelect?: (label: string | undefined) => void
}
function tone(i: number) {
  return [
    "var(--primary)",
    "var(--coral)",
    "var(--gray)",
    "var(--focus)",
    "var(--green)",
    "var(--warning)",
  ][i % 6]
}

function ShareChart({
  items,
  label,
  selected,
  onSelect,
  tiles = false,
}: SeriesProps & { tiles?: boolean }) {
  const [local, choose] = useState<string>()
  const active = items.findIndex(
    (item) => item.label === (onSelect ? selected : local)
  )
  const total = sum(items)
  if (!total) return <p>No volume in the selected period.</p>
  const cumulative = items.reduce<number[]>((a, item) => {
    a.push((a.at(-1) ?? 0) + item.value / total)
    return a
  }, [])
  const share = active === -1 ? total : items[active].value
  function toggle(i: number) {
    const choice = i === active ? undefined : items[i].label
    if (onSelect) onSelect(choice)
    else choose(choice)
  }
  return (
    <div className="am-in-share" role="group" aria-label={label}>
      <div className="am-in-share-body">
        {tiles ? (
          <div aria-hidden className="am-in-waffle">
            {Array.from({ length: 100 }, (_, index) => {
              // Round cumulative totals rather than individual series to account for all cells.
              const i = cumulative.findIndex((t) => Math.round(t * 100) > index)
              return (
                <i
                  key={index}
                  style={{ background: tone(i) }}
                  data-muted={active !== -1 && active !== i}
                />
              )
            })}
          </div>
        ) : (
          <div className="am-in-ring">
            <svg aria-hidden viewBox="0 0 120 120">
              <circle
                cx={60}
                cy={60}
                r={55}
                fill="none"
                stroke="var(--gray)"
                strokeDasharray="1 5"
                pathLength={360}
              />
              {items.map((d, i) => {
                const fraction = d.value / total
                const start = cumulative[i] - fraction
                return (
                  <circle
                    key={d.label}
                    pathLength={100}
                    cx={60}
                    cy={60}
                    r={40}
                    stroke={tone(i)}
                    fill="none"
                    strokeWidth={17}
                    strokeDasharray={
                      Math.max(fraction * 100 - 0.75, fraction * 75) + " 100"
                    }
                    strokeDashoffset={-start * 100}
                    transform="rotate(-90)"
                    data-muted={active !== -1 && active !== i}
                    data-active={i === active}
                    onClick={() => toggle(i)}
                  />
                )
              })}
            </svg>
            <output>
              <AnimatedCounter value={Math.round((100 * share) / total)} />%
            </output>
          </div>
        )}
        <div className="am-in-keys">
          {items.map(({ label: name, value }, i) => (
            <button
              type="button"
              key={name}
              aria-pressed={active === i}
              onClick={() => toggle(i)}
            >
              <i style={{ background: tone(i) }} />
              {name}
              <b>{format(value)}</b>
              <small>{Math.round((value * 100) / total)}%</small>
            </button>
          ))}
        </div>
      </div>
      <div className="am-in-row">
        <small>
          {items[active]?.label ?? "All"} / {label}
        </small>
        <output>{format(share)}</output>
      </div>
    </div>
  )
}

/** Each category needs a unique label and a non-negative value. */
export function DonutChart(props: SeriesProps) {
  return <ShareChart {...props} />
}
export function WaffleChart(props: SeriesProps) {
  return <ShareChart {...props} tiles />
}

export type RankPoint = { label: string; before: number; after: number }
/** Links positions in two ranked lists. The vertical axis encodes rank, not magnitude. */
export function SlopeChart({
  items,
  from,
  to,
}: {
  items: readonly RankPoint[]
  from: string
  to: string
}) {
  const [selection, select] = useState("")
  const left = items.slice().sort((a, b) => b.before - a.before),
    right = items.slice().sort((a, b) => b.after - a.after)
  const active = items.find((i) => i.label === selection) ?? left[0]
  if (!active) return <p>No readings to compare.</p>
  const delta = active.after - active.before
  function list(index: "before" | "after", title: string, values: RankPoint[]) {
    return (
      <div className="am-in-ranks">
        {values.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={item === active}
            aria-label={item.label + " " + title + " " + format(item[index])}
            onClick={() => select(item.label)}
          >
            <small>{item.label}</small>
            <b>{format(item[index])}</b>
          </button>
        ))}
      </div>
    )
  }
  return (
    <div className="am-stack am-in-slope">
      <div className="am-in-row">
        <small>{from}</small>
        <small>{to}</small>
      </div>
      <div className="am-in-links">
        {list("before", from, left)}
        <svg
          aria-hidden
          viewBox={"0 0 100 " + items.length * 40}
          preserveAspectRatio="none"
        >
          {left.map((item, i) => {
            const y = i * 40 + 20,
              end = right.indexOf(item) * 40 + 20
            return (
              <path
                key={item.label}
                d={"M0 " + y + "H10L90 " + end + "H100"}
                vectorEffect="non-scaling-stroke"
                data-selected={item === active}
              />
            )
          })}
        </svg>
        {list("after", to, right)}
      </div>
      <div className="am-in-row">
        <small>{active.label} · Change</small>
        <output>
          {delta > 0 ? "+" : ""}
          {format(delta)}
        </output>
      </div>
    </div>
  )
}

export function PeriodExplorer({
  title,
  points,
  interval,
  onChange,
}: Omit<BrushProps, "label"> & { title: string }) {
  const [a, b] = bounds(interval, points.length)
  const count = b - a + 1
  const current = points.slice(a, b + 1)
  const total = sum(current)
  const previous = a >= count ? sum(points.slice(a - count, a)) : 0
  const change = previous ? Math.round(100 * (total / previous - 1)) : null
  const best = current.reduce((x, y) => (x.value > y.value ? x : y), current[0])
  if (!points.length) return <p>No history available.</p>
  return (
    <section className="am-in-panel am-stack" aria-label={title}>
      <div className="am-in-row">
        <small>{title}</small>
        <div className="am-in-presets">
          {[7, 14, points.length]
            .filter((v, i, list) => v <= points.length && list.indexOf(v) === i)
            .map((v) => (
              <Button
                key={v}
                kind="quiet"
                size="small"
                aria-pressed={count === v && b === points.length - 1}
                onClick={() => onChange([points.length - v, points.length - 1])}
              >
                {v === points.length ? "All" : v + "d"}
              </Button>
            ))}
        </div>
      </div>
      <div className="am-in-row">
        <strong className="am-in-figure">
          <AnimatedCounter value={total} />
        </strong>
        {change !== null ? (
          <span className="am-in-change" data-sign={Math.sign(change)}>
            {change > 0 ? (
              <ArrowUpRight />
            ) : change < 0 ? (
              <ArrowDownRight />
            ) : (
              <Minus />
            )}
            {change > 0 ? "+" : ""}
            {change}% vs prior {count}d
          </span>
        ) : (
          <small>{count} days</small>
        )}
      </div>
      <BrushChart
        points={points}
        label={title}
        interval={[a, b]}
        onChange={onChange}
      />
      <div className="am-in-stats">
        <div>
          <small>Daily mean</small>
          <b>{format(total / count)}</b>
        </div>
        <div>
          <small>Peak · {best.label}</small>
          <b>{format(best.value)}</b>
        </div>
      </div>
    </section>
  )
}

export function ChannelBreakdown(props: SeriesProps) {
  const [mode, setMode] = useState("Ring")
  return (
    <section className="am-in-panel am-stack">
      <div className="am-in-row">
        <small>Channels</small>
        <Segments
          size="small"
          label="Chart layout"
          items={["Ring", "Grid"]}
          value={mode}
          onValueChange={setMode}
        />
      </div>
      <ShareChart {...props} tiles={mode === "Grid"} />
    </section>
  )
}

export type EditionDay = {
  date: string
  channels: Record<string, { copies: number; orders: number }>
}
function saveCSV(days: readonly EditionDay[], channels: string[]) {
  const quote = (field: string) =>
    '"' +
    (/^[\s=+@-]/.test(field) ? "'" : "") +
    field.replaceAll('"', '""') +
    '"'
  const data = [
    "Date,Channel,Copies,Orders",
    ...days.flatMap((day) =>
      channels.map((channel) => {
        const row = day.channels[channel]
        return [
          quote(day.date),
          quote(channel),
          row?.copies ?? 0,
          row?.orders ?? 0,
        ].join(",")
      })
    ),
  ]
  const url = URL.createObjectURL(
    new Blob([data.join("\r\n")], { type: "text/csv;charset=utf-8" })
  )
  const a = document.createElement("a")
  a.href = url
  a.download = "edition-report.csv"
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Provide a continuous series of daily entries, oldest first. */
export function EditionAnalytics({
  title,
  days,
}: {
  title: string
  days: readonly EditionDay[]
}) {
  const [metric, setMetric] = useState("Copies")
  const [tab, open] = useState("Overview")
  const [range, setRange] = useState<ChartInterval>([
    Math.max(0, days.length - 14),
    days.length - 1,
  ])
  const [selected, select] = useState<string>()
  const [a, b] = bounds(range, days.length)
  const [descending, sort] = useState(true)
  if (!days.length) return <p>No print records available.</p>
  const channels = Array.from(
    new Set(days.flatMap((d) => Object.keys(d.channels)))
  )
  const active = selected && channels.includes(selected) ? selected : undefined
  const scope = active ? [active] : channels
  const period = days.slice(a, b + 1)
  function value(day: EditionDay, c: string) {
    return day.channels[c]?.[metric === "Copies" ? "copies" : "orders"] ?? 0
  }
  const points = days.map((day) => ({
    label: day.date,
    value: scope.reduce((total, c) => total + value(day, c), 0),
  }))
  const mix = channels.map((label) => ({
    label,
    value: period.reduce((total, day) => total + value(day, label), 0),
  }))
  const total = sum(points.slice(a, b + 1))
  const volume = period.reduce(
    (all, day) => {
      for (const channel of scope) {
        const item = day.channels[channel]
        if (item) {
          all.copies += item.copies
          all.orders += item.orders
        }
      }
      return all
    },
    { copies: 0, orders: 0 }
  )
  const split = Math.floor(period.length / 2)
  const ranks = channels.map((label) => ({
    label,
    before: period.slice(0, split).reduce((n, d) => n + value(d, label), 0),
    after: period.slice(-split).reduce((n, d) => n + value(d, label), 0),
  }))
  const rows = descending ? period.slice().reverse() : period
  return (
    <section className="am-in-app" aria-label="Edition analytics">
      <div className="am-in-head">
        <div className="am-in-row">
          <strong className="am-in-brand">
            <i />
            Folio
          </strong>
          <Segments
            label="Report view"
            size="small"
            items={["Overview", "Records"]}
            value={tab}
            onValueChange={open}
          />
          <Button
            size="small"
            kind="quiet"
            onClick={() => saveCSV(period, scope)}
          >
            <ArrowDownToLine />
            Export CSV
          </Button>
        </div>
      </div>
      <div className="am-in-body">
        <div className="am-in-row">
          <div>
            <small>
              {days[a].date} – {days[b].date} / {active ?? "All channels"}
            </small>
            <h2>{title}</h2>
          </div>
          <Segments
            size="small"
            label="Report metric"
            items={["Copies", "Orders"]}
            value={metric}
            onValueChange={setMetric}
          />
        </div>
        <div className="am-in-presets" role="group" aria-label="Channel filter">
          {[undefined, ...channels].map((c) => (
            <Button
              key={c ?? ""}
              size="small"
              kind="quiet"
              aria-pressed={c === active}
              onClick={() => select(c)}
            >
              {c ?? "All"}
            </Button>
          ))}
        </div>
        {tab === "Overview" ? (
          <div className="am-in-grid">
            <PeriodExplorer
              title={metric}
              points={points}
              interval={[a, b]}
              onChange={setRange}
            />
            <ChannelBreakdown
              label={metric}
              items={mix}
              selected={active}
              onSelect={select}
            />
            <section className="am-in-panel am-stack">
              <div className="am-in-row">
                <small>Channel rankings</small>
                <small>{metric}</small>
              </div>
              {split ? (
                <SlopeChart
                  items={ranks}
                  from={"First " + split + "d"}
                  to={"Last " + split + "d"}
                />
              ) : (
                <p>Select at least two days to compare rankings.</p>
              )}
            </section>
            <section className="am-in-panel am-in-summary am-stack">
              <small>Ledger / {active ?? "All channels"}</small>
              <strong className="am-in-figure">
                {volume.orders ? (
                  <AnimatedCounter
                    value={volume.copies / volume.orders}
                    digits={2}
                  />
                ) : (
                  "—"
                )}
              </strong>
              <p>
                Copies per order / {period.length}{" "}
                {period.length === 1 ? "day" : "days"}
              </p>
              <div className="am-in-row">
                <small>{format(volume.orders)} orders</small>
                <small>{format(volume.copies)} copies</small>
              </div>
              <div className="am-hatch" />
              <Button kind="quiet" onClick={() => open("Records")}>
                Inspect records <ArrowUpRight />
              </Button>
            </section>
          </div>
        ) : (
          <section className="am-in-panel am-stack">
            <div className="am-in-row">
              <strong>
                {format(total)} {metric.toLowerCase()}
              </strong>
              <Button
                size="small"
                kind="quiet"
                onClick={() => sort(!descending)}
              >
                {descending ? "Newest first" : "Oldest first"}
              </Button>
            </div>
            {rows.map((day) => (
              <details className="am-in-detail" key={day.date}>
                <summary>
                  {day.date} ·{" "}
                  {format(scope.reduce((n, c) => n + value(day, c), 0))}{" "}
                  {metric.toLowerCase()}
                </summary>
                {scope.map((c) => (
                  <div className="am-in-row" key={c}>
                    {c}
                    <b>{format(value(day, c))}</b>
                  </div>
                ))}
              </details>
            ))}
          </section>
        )}
      </div>
    </section>
  )
}
