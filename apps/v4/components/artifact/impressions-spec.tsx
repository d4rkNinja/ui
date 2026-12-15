"use client"

import { useState } from "react"

import { Button } from "./controls"
import {
  AbstractLoader,
  ArtifactPass,
  ArtifactTicket,
  DitheredImage,
  DotMatrix,
  EditorialEmpty,
  GraphicIdentityCard,
  GraphicProgress,
  HalftoneImage,
  HalftonePortrait,
  MicrographicStatus,
  PigmentLabel,
  SegmentedMeasurement,
  SpecimenCard,
  TechnicalInformationCard,
} from "./impressions"
import type { Spec } from "./spec"

const facts = {
  Named: "13 11 2026",
  Purpose: "Reads tide tables",
  Bearing: "200°",
  "Kept at": "example.org",
}
const portrait = { src: "/avatars/shadcn.jpg", alt: "Contributor portrait" }
export function FieldMark() {
  return (
    <DotMatrix
      columns={22}
      label="Phase map"
      values={Array.from({ length: 484 }, (_, i) => {
        const x = i % 22,
          y = Math.floor(i / 22)
        return Math.max(
          0,
          ...[
            [6, 2, 9],
            [3, 13, 2.5],
            [8, 14, 2.8],
            [17, 9, 1.8],
            [18, 2, 1.5],
            [1, 17, 1.6],
          ].map(([a, b, r]) => Math.min(1, r + 0.7 - Math.hypot(x - a, y - b)))
        )
      })}
    />
  )
}
function Exposure({ dither = false }: { dither?: boolean }) {
  const [density, set] = useState(32)
  const Component = dither ? DitheredImage : HalftoneImage
  return (
    <div className="am-stack">
      <Component {...portrait} density={density} />
      <label>
        Resolution
        <input
          type="range"
          min={12}
          max={72}
          value={density}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
    </div>
  )
}
function Monitor() {
  const [n, set] = useState(68)
  return (
    <div className="am-stack">
      <GraphicProgress label="Edition" value={n} />
      <Button onClick={() => set(n === 100 ? 0 : Math.min(100, n + 8))}>
        {n === 100 ? "Restart" : "Print eight"}
      </Button>
    </div>
  )
}
function Library() {
  const [empty, set] = useState(true)
  return empty ? (
    <EditorialEmpty
      title="No editions"
      message="Add a first proof to the index."
    >
      <Button onClick={() => set(false)}>Add proof</Button>
    </EditorialEmpty>
  ) : (
    <div className="am-row">
      Proof 01
      <Button kind="quiet" onClick={() => set(true)}>
        Remove
      </Button>
    </div>
  )
}
export const impressionSpecs = {
  "Graphic Identity Card": {
    category: "Print",
    surface: "plain",
    summary: "Name a project and list its provenance and current status.",
    variants: {
      Project: (
        <GraphicIdentityCard
          title="Tidewatch"
          subtitle="loszas-sasson"
          issuer="Pila / Papers"
          status="Live"
          facts={facts}
        />
      ),
    },
  },
  "Specimen Card": {
    category: "Print",
    surface: "plain",
    summary: "Pair a visual signature with edition and identification details.",
    variants: {
      Edition: (
        <SpecimenCard
          name="Named"
          code="P / 01"
          description="A name / A likeness · Papers / One key"
          art={<FieldMark />}
          edition="Sys. / 001"
        />
      ),
    },
  },
  "Technical Information Card": {
    category: "Print",
    surface: "plain",
    summary:
      "Map normalized readings around a dial in clockwise order and display the mean.",
    variants: {
      Telemetry: (
        <TechnicalInformationCard
          title="PILA"
          caption="Papers / 01"
          facts={{
            Name: "Tidewatch",
            Fingerprint: "6ff3 b38d 11c4",
            Bearing: "200°",
          }}
          readings={{ Signal: 48, Phase: 26, Range: 92, Depth: 81 }}
        />
      ),
    },
  },
  "Halftone Image": {
    category: "Print",
    summary:
      "Sample a same-origin or CORS-enabled image as variable-radius dots.",
    variants: { Exposure: <Exposure /> },
  },
  "Halftone Portrait": {
    category: "Print",
    summary: "Crop a screened portrait for a profile or access credential.",
    variants: { Profile: <HalftonePortrait {...portrait} /> },
  },
  "Dithered Image": {
    category: "Print",
    summary: "Convert luminance to a one-bit image with ordered dithering.",
    variants: { Threshold: <Exposure dither /> },
  },
  "Micrographic Status": {
    category: "Print",
    summary: "Announce availability with a visible label and light.",
    variants: {
      Connected: <MicrographicStatus label="Connected" />,
      Offline: <MicrographicStatus active={false} label="Offline" />,
    },
  },
  "Segmented Measurement": {
    category: "Print",
    summary: "Quantize a reading against its maximum with a text equivalent.",
    variants: {
      Gain: <SegmentedMeasurement label="Input gain" value={76} unit="%" />,
    },
  },
  "Artifact Ticket": {
    category: "Print",
    surface: "plain",
    summary: "Display admission time, seat and booking reference.",
    variants: {
      Admission: (
        <ArtifactTicket
          event="Night studies"
          date="18 Jun · 19:30"
          seat="A / 03"
          code="PX-01028"
        />
      ),
    },
  },
  "Artifact Pass": {
    category: "Print",
    surface: "plain",
    summary: "Combine a holder portrait with access scope and expiry.",
    variants: {
      Staff: (
        <ArtifactPass
          holder="S. Ito"
          access="Print room"
          validUntil="Jun 2027"
          portrait={<HalftonePortrait {...portrait} />}
        />
      ),
    },
  },
  "Dot Matrix": {
    category: "Print",
    summary: "Encode a row-major array of normalized samples with dot size.",
    variants: { Signature: <FieldMark /> },
  },
  "Graphic Progress": {
    category: "Print",
    summary: "Show one dot for each completed percent.",
    variants: { Queue: <Monitor /> },
  },
  "Pigment Label": {
    category: "Print",
    summary: "Mark workflow states with a pigment and an explicit label.",
    variants: {
      Workflow: (
        <div className="am-line">
          <PigmentLabel>Review</PigmentLabel>
          <PigmentLabel tone="green">Approved</PigmentLabel>
        </div>
      ),
    },
  },
  "Editorial Empty": {
    category: "Print",
    summary: "Explain a missing record and offer the next action.",
    variants: { Archive: <Library /> },
  },
  "Abstract Loader": {
    category: "Print",
    summary:
      "Announce an indeterminate operation with a moving registration mark.",
    variants: { Sync: <AbstractLoader label="Synchronizing plates" /> },
  },
} satisfies Record<string, Spec>
