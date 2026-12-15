"use client"

import { useState } from "react"

import {
  BrushChart,
  ChannelBreakdown,
  DonutChart,
  EditionAnalytics,
  PeriodExplorer,
  SlopeChart,
  WaffleChart,
  type ChartInterval,
  type EditionDay,
} from "./insights"
import type { Spec } from "./spec"

// One sample ledger feeds all views. Columns contain daily copies and orders
// for direct sales, retail partners and the studio shop respectively.
const ledger = [
  [96, 31, 44, 4, 12, 7],
  [112, 39, 0, 0, 21, 16],
  [87, 27, 61, 4, 40, 30],
  [113, 33, 40, 6, 15, 11],
  [94, 22, 92, 7, 36, 21],
  [58, 17, 0, 0, 81, 37],
  [75, 23, 14, 1, 82, 54],
  [72, 27, 64, 5, 10, 7],
  [105, 51, 41, 2, 19, 11],
  [131, 64, 0, 0, 25, 10],
  [135, 47, 100, 11, 42, 30],
  [179, 64, 64, 4, 60, 27],
  [109, 35, 0, 0, 68, 39],
  [80, 28, 34, 2, 60, 38],
  [85, 33, 155, 9, 30, 26],
  [64, 20, 140, 8, 17, 12],
  [106, 29, 134, 9, 39, 31],
  [130, 42, 98, 3, 31, 22],
  [100, 30, 196, 12, 51, 31],
  [79, 26, 75, 3, 101, 67],
  [61, 18, 30, 2, 77, 50],
  [112, 46, 96, 5, 9, 4],
  [157, 69, 46, 4, 58, 31],
  [142, 46, 40, 2, 19, 14],
  [164, 56, 98, 8, 41, 23],
  [229, 89, 72, 5, 48, 36],
  [202, 67, 12, 2, 167, 80],
  [137, 60, 24, 1, 119, 60],
]
const days: EditionDay[] = ledger.map(([a, b, c, d, e, f], index) => ({
  date: String(index + 1).padStart(2, "0") + " Nov",
  channels: {
    Online: { copies: a, orders: b },
    Retail: { copies: c, orders: d },
    Studio: { copies: e, orders: f },
  },
}))
const points = days.map((day) => ({
  label: day.date,
  value: Object.values(day.channels).reduce((n, c) => n + c.copies, 0),
}))
const rankings = Object.keys(days[0].channels).map((label) => ({
  label,
  before: days.slice(14, 21).reduce((n, d) => n + d.channels[label].copies, 0),
  after: days.slice(21).reduce((n, d) => n + d.channels[label].copies, 0),
}))
const mix = rankings.map(({ label, after }) => ({ label, value: after }))

function BrushDemo() {
  const [interval, set] = useState<ChartInterval>([7, 20])
  return (
    <BrushChart
      label="Daily copies"
      points={points}
      interval={interval}
      onChange={set}
    />
  )
}
function PeriodDemo() {
  const [interval, set] = useState<ChartInterval>([14, 27])
  return (
    <PeriodExplorer
      title="Copies"
      points={points}
      interval={interval}
      onChange={set}
    />
  )
}
export const insightsSpecs = {
  "Brush Chart": {
    category: "Motion lab",
    summary:
      "Drag over the daily bars to select a date window. Tab to either handle and use the arrow keys or Home and End for precise adjustments.",
    variants: { "Print volume": <BrushDemo /> },
  },
  "Donut Chart": {
    category: "Motion lab",
    summary:
      "Select a ring segment or legend entry to isolate its share. Activate it again to restore the total.",
    variants: { Distribution: <DonutChart label="Copies" items={mix} /> },
  },
  "Waffle Chart": {
    category: "Motion lab",
    summary:
      "One tile represents one percent of the print run. Choose a channel to highlight its allocation and read the exact count.",
    variants: { "Weekly share": <WaffleChart label="Copies" items={mix} /> },
  },
  "Slope Chart": {
    category: "Motion lab",
    summary:
      "Trace changes in ranking between two weeks. Choose a channel on either side to compare its volume.",
    variants: {
      "Channel ranks": (
        <SlopeChart items={rankings} from="Week 03" to="Week 04" />
      ),
    },
  },
  "Period Explorer": {
    category: "Blocks",
    surface: "full",
    summary:
      "Brush daily print volumes or choose a preset. Inspect the mean, peak and change against an equal preceding window when available.",
    variants: { "Date comparison": <PeriodDemo /> },
  },
  "Channel Breakdown": {
    category: "Blocks",
    surface: "full",
    summary:
      "Compare exact counts in a ring or a grid. Your channel selection follows the chart as you switch layouts.",
    variants: {
      "Channel mix": <ChannelBreakdown label="Copies" items={mix} />,
    },
  },
  "Edition Analytics": {
    category: "Screens",
    surface: "full",
    summary:
      "Explore the November print ledger. Choose copies or orders, filter by channel and period, inspect daily records and export the filtered CSV.",
    variants: {
      "November ledger": (
        <EditionAnalytics title="Edition analytics" days={days} />
      ),
    },
  },
} satisfies Record<string, Spec>
