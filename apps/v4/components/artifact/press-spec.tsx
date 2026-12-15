"use client"

import { useState } from "react"

import { Button } from "./controls"
import {
  ContourField,
  CoverFlow,
  EditionProof,
  PressRoom,
  PrintMixer,
  ReorderableList,
  SignaturePad,
  type FieldSettings,
  type Mark,
} from "./press"
import type { Spec } from "./spec"

const studies: FieldSettings[] = [
  { waves: 28, rise: 72, phase: 40, mode: "Peaks" },
  { waves: 20, rise: 84, phase: 55, mode: "Fold" },
  { waves: 32, rise: 72, phase: 7, mode: "Orbit" },
  { waves: 18, rise: 56, phase: 99, mode: "Peaks" },
  { waves: 36, rise: 89, phase: 81, mode: "Orbit" },
]
function FieldDemo({ compact = false }: { compact?: boolean }) {
  const [value, set] = useState(studies[0])
  return (
    <div className="am-stack">
      <ContourField settings={value} onChange={set} />
      <small>Drag to move the sun and contour lines</small>
      {compact ? (
        <Button
          kind="quiet"
          onClick={() =>
            set(
              studies[(studies.findIndex((s) => s.mode === value.mode) + 1) % 3]
            )
          }
        >
          Change terrain
        </Button>
      ) : (
        <PrintMixer settings={value} onChange={set} />
      )}
    </div>
  )
}
function Covers() {
  const [at, set] = useState(1)
  return (
    <CoverFlow
      items={studies.map((s, i) => ({
        name: s.mode + " 0" + (i + 1),
        cover: <ContourField settings={s} />,
      }))}
      value={at}
      onChange={set}
    />
  )
}
function Order() {
  const [items, set] = useState([
    "North wall",
    "Glasshouse",
    "Signal path",
    "Passage",
  ])
  return (
    <ReorderableList
      items={items.map((title) => ({ id: title, title }))}
      onChange={set}
    />
  )
}
function Sign() {
  const [mark, set] = useState<Mark>({ initials: "", strokes: [] })
  return <SignaturePad value={mark} onChange={set} />
}
function Proof() {
  const [at, set] = useState(0)
  return (
    <div className="am-stack">
      <EditionProof
        title="Contours"
        settings={studies[at]}
        mark={{ initials: "PN", strokes: [] }}
      />
      <Button kind="quiet" onClick={() => set((at + 1) % studies.length)}>
        Next proof
      </Button>
    </div>
  )
}
export const pressSpecs = {
  "Contour Field": {
    category: "Motion lab",
    summary:
      "Shape a procedural landscape with pointer movement or cycle through three terrains.",
    variants: { Terrain: <FieldDemo compact /> },
  },
  "Cover Flow": {
    category: "Motion lab",
    summary:
      "Browse a series of covers using a horizontal swipe or the arrow buttons.",
    variants: { Editions: <Covers /> },
  },
  "Reorderable List": {
    category: "Motion lab",
    summary:
      "Reorder a print run by dragging a row or using its up and down buttons.",
    variants: { Sequence: <Order /> },
  },
  "Signature Pad": {
    category: "Motion lab",
    summary:
      "Draw a mark, undo individual strokes or type initials without a pointer.",
    variants: { Mark: <Sign /> },
  },
  "Print Mixer": {
    category: "Blocks",
    surface: "plain",
    summary: "Control density, phase and elevation with a live vector preview.",
    variants: { Surface: <FieldDemo /> },
  },
  "Edition Proof": {
    category: "Blocks",
    surface: "plain",
    summary:
      "Inspect a sheet with its artwork, print settings and artist mark.",
    variants: { Series: <Proof /> },
  },
  "Press Room": {
    category: "Screens",
    surface: "full",
    summary:
      "Shape a landscape, add your mark and save variations in this session. Export a standalone SVG of the current proof.",
    variants: { Workspace: <PressRoom /> },
  },
} satisfies Record<string, Spec>
