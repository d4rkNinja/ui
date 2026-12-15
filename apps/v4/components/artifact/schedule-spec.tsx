"use client"

import { useState } from "react"

import { Button } from "./controls"
import {
  AvailabilitySlots,
  BookingForm,
  DailyAgenda,
  DateReel,
  StudioCalendar,
  TimeDial,
  type StudioBooking,
} from "./schedule"
import type { Spec } from "./spec"

const referenceDay = "2026-12-15"
const reservations: StudioBooking[] = [
  {
    id: "01",
    title: "Carbon press check",
    date: referenceDay,
    start: 540,
    duration: 90,
  },
  {
    id: "02",
    title: "Proofs / Ridge line",
    date: referenceDay,
    start: 690,
    duration: 60,
  },
  {
    id: "03",
    title: "Atlas binding",
    date: referenceDay,
    start: 870,
    duration: 120,
  },
  {
    id: "04",
    title: "Foil calibration",
    date: "2026-12-14",
    start: 570,
    duration: 30,
  },
  {
    id: "05",
    title: "Iris cover test",
    date: "2026-12-17",
    start: 540,
    duration: 60,
  },
  {
    id: "06",
    title: "Second edition",
    date: "2026-12-21",
    start: 960,
    duration: 60,
  },
  {
    id: "07",
    title: "Poster proofs",
    date: "2026-12-23",
    start: 870,
    duration: 60,
  },
  {
    id: "08",
    title: "Bindery trial",
    date: "2026-12-03",
    start: 570,
    duration: 120,
  },
  {
    id: "09",
    title: "Preflight",
    date: "2026-12-07",
    start: 630,
    duration: 90,
  },
  {
    id: "10",
    title: "Stock check",
    date: "2026-12-28",
    start: 690,
    duration: 60,
  },
]
function DialExample() {
  const [start, choose] = useState(810)
  return (
    <div className="am-stack">
      <TimeDial value={start} onChange={choose} />
      <div className="am-sc-row">
        <Button
          kind="quiet"
          disabled={start === 480}
          onClick={() => choose(start - 30)}
        >
          − 30 min
        </Button>
        <Button
          kind="quiet"
          disabled={start === 1050}
          onClick={() => choose(start + 30)}
        >
          + 30 min
        </Button>
      </div>
    </div>
  )
}
function ReelExample() {
  const [date, choose] = useState(referenceDay)
  return (
    <div className="am-stack">
      <DateReel date={date} onChange={choose} bookings={reservations} />
      <small role="status">
        {date} / {reservations.filter((b) => b.date === date).length} booked
      </small>
    </div>
  )
}
function SlotsExample() {
  const [value, choose] = useState(780)
  return (
    <div className="am-stack">
      <small>One hour / 15 Dec</small>
      <AvailabilitySlots
        date={referenceDay}
        bookings={reservations}
        value={value}
        duration={60}
        onChange={choose}
      />
      <output>
        Selected · {String(Math.floor(value / 60)).padStart(2, "0")}:
        {value % 60 ? "30" : "00"}
      </output>
    </div>
  )
}
function BookExample() {
  const [item, set] = useState<StudioBooking>()
  return item ? (
    <div className="am-stack">
      <small role="status">Booking added / {item.date}</small>
      <DailyAgenda date={item.date} bookings={[item]} />
      <Button kind="quiet" onClick={() => set(undefined)}>
        Undo booking
      </Button>
    </div>
  ) : (
    <BookingForm
      date={referenceDay}
      bookings={reservations}
      onSave={(data) => set({ ...data, id: "new" })}
    />
  )
}
function AgendaExample() {
  const [date, set] = useState(referenceDay)
  return (
    <div className="am-stack">
      <DateReel date={date} bookings={reservations} onChange={set} />
      <DailyAgenda date={date} bookings={reservations} />
    </div>
  )
}
export const scheduleSpecs = {
  "Time Dial": {
    category: "Motion lab",
    summary:
      "Set a studio time by dragging around the dial. Arrow keys adjust one interval, Home and End jump to the limits.",
    variants: { "Half-hour intervals": <DialExample /> },
  },
  "Date Reel": {
    category: "Motion lab",
    summary:
      "Step between weeks or use left and right to cross a week boundary. Dots mark dates with sessions.",
    variants: { "Press week": <ReelExample /> },
  },
  "Availability Slots": {
    category: "Motion lab",
    summary:
      "Pick a start time. Occupied intervals and sessions that extend beyond closing are disabled.",
    variants: { "One-hour sessions": <SlotsExample /> },
  },
  "Booking Form": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Reserve a studio session with a title, date, duration and start time. The dial and slot grid stay synchronized and prevent overlapping reservations.",
    variants: { "Reserve the press": <BookExample /> },
  },
  "Daily Agenda": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Read a day of bookings against a half-hour occupancy strip. Navigate the week to inspect different days.",
    variants: { "Schedule and occupancy": <AgendaExample /> },
  },
  "Studio Calendar": {
    category: "Screens",
    surface: "full",
    summary:
      "Manage a print studio in week and month views. Create, reschedule or cancel reservations. This demo keeps changes in the open preview.",
    variants: {
      Pressroom: (
        <StudioCalendar
          initialDate={referenceDay}
          initialBookings={reservations}
        />
      ),
    },
  },
} satisfies Record<string, Spec>
