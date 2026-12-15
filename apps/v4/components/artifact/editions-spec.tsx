"use client"

import { useState } from "react"

import { Button } from "./controls"
import {
  DeliveryTracker,
  EditionConfigurator,
  EditionShop,
  OrderSummary,
  PaperSwatches,
  PrintLoupe,
  QuantityStepper,
  type EditionLine,
  type EditionPaper,
  type EditionProduct,
} from "./editions"
import type { Spec } from "./spec"

const prints: EditionProduct[] = [
  {
    id: "P / 01",
    title: "Alpine Index",
    artist: "S. Imai",
    scene: 0,
    price: 4200,
  },
  {
    id: "P / 02",
    title: "Refraction",
    artist: "M. Klein",
    scene: 2,
    price: 3200,
  },
  { id: "P / 03", title: "Current", artist: "L. Hart", scene: 1, price: 3800 },
]

function PaperDemo() {
  const [paper, choose] = useState<EditionPaper>("Natural")
  return (
    <div className="am-stack">
      <PaperSwatches value={paper} onChange={choose} />
      <output>
        {paper} / {paper === "Natural" ? "included" : "+$4 per print"}
      </output>
    </div>
  )
}
function StepDemo() {
  const [quantity, set] = useState(2)
  return (
    <div className="am-stack">
      <QuantityStepper value={quantity} onChange={set} max={12} />
      <small>
        {quantity} of 12 prints · ${quantity * 42}
      </small>
    </div>
  )
}
function DeliveryDemo() {
  const [stage, set] = useState(1)
  const steps = [
    { title: "Pressed", detail: "The plate was printed on uncoated paper." },
    { title: "Packed", detail: "A numbered certificate is enclosed." },
    { title: "Shipped", detail: "The parcel travels by ground." },
    {
      title: "Delivered",
      detail: "Delivery to the studio completes this run.",
    },
  ]
  return (
    <div className="am-stack">
      <DeliveryTracker key={stage} current={stage} stages={steps} />
      <Button kind="quiet" onClick={() => set((stage + 1) % steps.length)}>
        {stage === steps.length - 1 ? "Restart delivery" : "Advance shipment"}
      </Button>
    </div>
  )
}
function ConfigureDemo() {
  const [line, add] = useState<EditionLine>()
  return line ? (
    <div className="am-stack">
      <strong>Added to bag</strong>
      <p>
        {line.quantity} × {line.product.title} · {line.format} / {line.paper}
      </p>
      <Button kind="quiet" onClick={() => add(undefined)}>
        Remove and configure again
      </Button>
    </div>
  ) : (
    <EditionConfigurator product={prints[1]} onAdd={add} />
  )
}
function SummaryDemo() {
  const initial: EditionLine[] = [
    { product: prints[0], format: "A4", paper: "Natural", quantity: 1 },
    { product: prints[2], format: "A3", paper: "Sage", quantity: 2 },
  ]
  const [lines, set] = useState(initial),
    [receipt, finish] = useState("")
  return (
    <div className="am-stack">
      {receipt ? (
        <output>{receipt}</output>
      ) : (
        <OrderSummary
          lines={lines}
          onChange={set}
          onConfirm={(method, total) =>
            finish("Demo confirmed · " + method + " · $" + total / 100)
          }
        />
      )}
      <Button
        kind="quiet"
        onClick={() => {
          set(initial)
          finish("")
        }}
      >
        Reset bag
      </Button>
    </div>
  )
}

export const editionsSpecs = {
  "Paper Swatches": {
    category: "Motion lab",
    summary:
      "Choose a print finish from named, keyboard-selectable paper samples.",
    variants: { Stock: <PaperDemo /> },
  },
  "Quantity Stepper": {
    category: "Motion lab",
    summary: "Adjust copies within a fixed range. Only changed digits roll.",
    variants: { Edition: <StepDemo /> },
  },
  "Print Loupe": {
    category: "Motion lab",
    summary:
      "Magnify a halftone. Click or tap a point to zoom, then pan with the pointer or arrow keys. Escape restores the full plate.",
    variants: { Inspection: <PrintLoupe product={prints[0]} paper="Blush" /> },
  },
  "Delivery Tracker": {
    category: "Motion lab",
    summary:
      "Inspect milestones independently of shipment progress. Advance the sample shipment to try every step.",
    variants: { Parcel: <DeliveryDemo /> },
  },
  "Edition Configurator": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Inspect the print, select a paper and size and change quantity to update pricing before adding a line to the bag.",
    variants: { Proof: <ConfigureDemo /> },
  },
  "Order Summary": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Adjust copies, remove prints and compare delivery options. Confirmation stays local.",
    variants: { Bag: <SummaryDemo /> },
  },
  "Edition Shop": {
    category: "Screens",
    surface: "plain",
    summary:
      "Search a print collection, inspect a proof at three times its size, configure a run and confirm a simulated order.",
    variants: { "Offset Press": <EditionShop products={prints} /> },
  },
} satisfies Record<string, Spec>
