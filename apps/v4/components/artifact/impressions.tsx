"use client"

import { useEffect, useRef, type ReactNode } from "react"

type ImageProps = {
  src: string
  alt: string
  density?: number
  onError?: () => void
}
function ScreenImage({
  src,
  alt,
  density,
  onError,
  dither = false,
}: { dither?: boolean } & ImageProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const node = ref.current!,
      ctx = node.getContext("2d")
    if (!ctx) return
    node.style.background = "transparent"
    node.style.maskImage = "none"
    const image = new Image()
    image.crossOrigin = "anonymous"
    const render = () => {
      if (!image.naturalWidth) return
      const width =
        Math.max(
          4,
          Math.min(
            180,
            Math.round(
              density ||
                Number(getComputedStyle(node).getPropertyValue("--density")) ||
                24
            )
          )
        ) * (dither ? 3 : 1)
      const height = Math.max(
        1,
        Math.min(
          width * 4,
          Math.round((width * image.naturalHeight) / image.naturalWidth)
        )
      )
      const step = dither ? 1 : 10
      node.width = width * step
      node.height = height * step
      ctx.drawImage(image, 0, 0, width, height)
      const samples = ctx.getImageData(0, 0, width, height).data
      ctx.clearRect(0, 0, node.width, node.height)
      const dot = document.createElement("canvas")
      dot.width = node.width
      dot.height = node.height
      const mask = dot.getContext("2d")!
      for (let i = 0; i < width * height; i++) {
        const x = i % width,
          y = Math.floor(i / width)
        const amount =
          ((1 -
            (samples[i * 4] * 0.2126 +
              samples[i * 4 + 1] * 0.7152 +
              samples[i * 4 + 2] * 0.0722) /
              255) *
            samples[i * 4 + 3]) /
          255
        if (dither) {
          if (
            amount >
            ([0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][
              (x % 4) + 4 * (y % 4)
            ] +
              0.5) /
              16
          )
            mask.fillRect(x, y, 1, 1)
        } else {
          mask.beginPath()
          mask.arc(
            x * step + 5,
            y * step + 5,
            5.65 * Math.sqrt(amount),
            0,
            Math.PI * 2
          )
          mask.fill()
        }
      }

      node.style.background = ""
      node.style.maskImage = "url(" + dot.toDataURL() + ")"
    }
    image.onload = render
    image.onerror = () => {
      node.style.maskImage = "none"
      node.style.background = "transparent"
      onError?.()
    }
    image.src = src
    const observer = new ResizeObserver(render)
    observer.observe(node.nextElementSibling!)
    return () => {
      observer.disconnect()
      image.onload = image.onerror = null
    }
  }, [src, density, dither, onError])
  return (
    <span className="am-screen-image">
      <canvas ref={ref} role="img" aria-label={alt} />
      <i
        aria-hidden
        style={{
          position: "absolute",
          width: "calc(var(--density) * var(--hairline))",
          height: 0,
        }}
      />
    </span>
  )
}
export function HalftoneImage(props: ImageProps) {
  return <ScreenImage {...props} />
}
export function HalftonePortrait(props: ImageProps) {
  return (
    <div className="am-headshot">
      <HalftoneImage {...props} />
    </div>
  )
}
export function DitheredImage(props: ImageProps) {
  return <ScreenImage {...props} dither />
}
export function MicrographicStatus({
  label,
  active = true,
}: {
  label: string
  active?: boolean
}) {
  return (
    <span role="status" className="am-beacon" data-active={active}>
      <small>{label}</small>
    </span>
  )
}
function Facts({ facts }: { facts: Record<string, ReactNode> }) {
  return (
    <dl className="am-facts">
      {Object.entries(facts).map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}
export function GraphicIdentityCard({
  title,
  subtitle,
  facts,
  issuer,
  status,
}: {
  title: string
  subtitle: string
  facts: Record<string, ReactNode>
  issuer: string
  status: string
}) {
  return (
    <article className="am-slip am-identity-slip">
      <div className="am-row">
        <MicrographicStatus label={status} />
        <small>{issuer}</small>
      </div>
      <div>
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <Facts facts={facts} />
      <div className="am-registration" aria-hidden>
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </article>
  )
}
export function DotMatrix({
  values,
  label,
  columns = 12,
}: {
  values: number[]
  label: string
  columns?: number
}) {
  const width = Math.max(1, Math.floor(columns))
  return (
    <svg
      className="am-dot-field"
      role="img"
      aria-label={label}
      viewBox={`0 0 ${width} ${Math.max(1, Math.ceil(values.length / width))}`}
    >
      {values.map((v, i) => (
        <circle
          key={i}
          cx={(i % width) + 0.5}
          cy={Math.floor(i / width) + 0.5}
          r={0.08 + 0.44 * Math.min(1, Math.max(0, v))}
        />
      ))}
    </svg>
  )
}
export function SpecimenCard({
  name,
  code,
  description,
  art,
  edition,
}: {
  name: string
  code: string
  description: string
  art: ReactNode
  edition: string
}) {
  return (
    <article className="am-slip am-specimen">
      <div>{art}</div>
      <div>
        <div className="am-row">
          <small>{description}</small>
          <strong>{code}</strong>
        </div>
        <div className="am-hatch" />
        <div className="am-row">
          <small>{edition}</small>
          <small>{name}</small>
        </div>
      </div>
    </article>
  )
}
export function SegmentedMeasurement({
  value,
  max = 100,
  label,
  segments = 20,
  unit = "",
}: {
  value: number
  max?: number
  label: string
  segments?: number
  unit?: string
}) {
  const count = Math.max(1, Math.min(100, Math.floor(segments)))
  return (
    <div
      className="am-measure"
      role="meter"
      aria-label={label}
      aria-valuetext={value + unit}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(max, Math.max(0, value))}
    >
      <div className="am-measure-bars">
        {Array.from({ length: count }, (_, i) => (
          <i
            key={i}
            style={{ "--position": i / count } as React.CSSProperties}
            data-lit={i < Math.round((value / max) * count)}
          />
        ))}
      </div>
      <div className="am-row">
        <small>{label}</small>
        <output>
          {value}
          {unit}
        </output>
      </div>
    </div>
  )
}
export function TechnicalInformationCard({
  title,
  facts,
  readings,
  caption,
}: {
  title: string
  facts: Record<string, ReactNode>
  readings: Record<string, number>
  caption: string
}) {
  const points = Object.entries(readings)
  const xy = (i: number, r: number) => [
    50 + Math.cos((Math.PI * 2 * i) / points.length - Math.PI * 0.75) * r,
    50 + Math.sin((Math.PI * 2 * i) / points.length - Math.PI * 0.75) * r,
  ]
  return (
    <article className="am-slip am-technical">
      <div className="am-row">
        <b>{title}</b>
        <small>{caption}</small>
      </div>
      <div className="am-readings">
        {points.map(([k, v]) => (
          <small key={k}>
            {k} / {v}%
          </small>
        ))}
      </div>
      <svg aria-hidden viewBox="0 0 100 100">
        {[10, 20, 30, 40].map((r) => (
          <circle
            key={r}
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke="currentColor"
            opacity={r / 40}
            strokeWidth="2"
            strokeDasharray=".1 5"
            strokeLinecap="round"
          />
        ))}
        {points.map(([k, v], i) => {
          const [x, y] = xy(i, Math.min(100, Math.max(0, v)) * 0.4),
            [a, b] = xy(i, 58)
          return (
            <g key={k}>
              <line x1={a} y1={b} x2={x} y2={y} stroke="currentColor" />
              <circle cx={x} cy={y} r="2" />
            </g>
          )
        })}
        <circle cx="50" cy="50" r="4" fill="var(--coral)" />
      </svg>
      <Facts facts={facts} />
      <SegmentedMeasurement
        label="Mean signal"
        value={Math.round(
          points.reduce((s, [, n]) => s + n, 0) / Math.max(points.length, 1)
        )}
        unit="%"
      />
    </article>
  )
}
export function ArtifactTicket({
  event,
  seat,
  date,
  code,
  children,
}: {
  event: string
  seat: string
  date: string
  code: string
  children?: ReactNode
}) {
  return (
    <article className="am-slip am-ticket">
      <small>{date}</small>
      <h3>{event}</h3>
      <div className="am-hatch" />
      <div className="am-row">
        <strong>{seat}</strong>
        <small>{code}</small>
      </div>
      {children}
    </article>
  )
}
export function ArtifactPass({
  holder,
  access,
  validUntil,
  portrait,
}: {
  holder: string
  access: string
  validUntil: string
  portrait?: ReactNode
}) {
  return (
    <div className="am-slip am-pass">
      {portrait}
      <h3>{holder}</h3>
      <Facts facts={{ Access: access, Until: validUntil }} />
    </div>
  )
}
export function GraphicProgress({
  value,
  label,
}: {
  value: number
  label: string
}) {
  const n = Math.min(100, Math.max(0, Math.round(value)))
  return (
    <div
      className="am-progress-print"
      role="progressbar"
      aria-label={label}
      aria-valuenow={n}
    >
      <svg className="am-dot-field" aria-hidden viewBox="0 0 25 4">
        {Array.from({ length: 100 }, (_, i) => (
          <circle
            key={i}
            cx={(i % 25) + 0.5}
            cy={Math.floor(i / 25) + 0.5}
            r=".52"
            data-lit={i < n}
          />
        ))}
      </svg>
      <div className="am-row">
        <small>{label}</small>
        <output>{n}%</output>
      </div>
    </div>
  )
}
export function PigmentLabel({
  tone = "coral",
  children,
}: {
  tone?: "green" | "red" | "coral" | "warning" | "focus"
  children: ReactNode
}) {
  return (
    <small
      className="am-pigment"
      style={{ "--pigment": "var(--" + tone + ")" } as React.CSSProperties}
    >
      {children}
    </small>
  )
}
export function EditorialEmpty({
  title,
  message,
  children,
}: {
  title: string
  message: string
  children?: ReactNode
}) {
  return (
    <div className="am-vacant">
      <DotMatrix
        label="Empty"
        values={Array.from({ length: 96 }, (_, i) =>
          i % 13 === 0 ? 0.9 : 0.05
        )}
      />
      <h3>{title}</h3>
      <p>{message}</p>
      {children}
    </div>
  )
}
export function AbstractLoader({ label }: { label: string }) {
  return (
    <div role="status" className="am-loading-print">
      <div className="am-hatch" />
      <small>{label}</small>
    </div>
  )
}
