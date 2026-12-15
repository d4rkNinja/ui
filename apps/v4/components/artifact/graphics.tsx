"use client"

import { useEffect, useRef } from "react"

import { screen } from "./metrics"

const width = screen.pitch * screen.columns,
  height = screen.pitch * screen.rows
// Canvas backing store keeps the metrics.ts pitch; density still follows
// --pitch, read at runtime in the effect below.
function noise(x: number, y: number) {
  const hash = (a: number, b: number) => {
    const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
    return n - Math.floor(n)
  }
  const i = Math.floor(x),
    j = Math.floor(y),
    u = x - i,
    v = y - j
  return (
    (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) +
    (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v
  )
}
function relief(x: number, y: number) {
  let sum = 0
  for (let f = 1; f <= 64; f *= 2)
    sum += Math.abs(noise(x * f, y * f) - 0.5) / Math.pow(f, 0.74)
  return sum
}
export function Print({ scene = 0 }: { scene?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const node = ref.current!
    const ctx = node.getContext("2d")!
    const style = getComputedStyle(node)
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = style.getPropertyValue("--print-ink").trim()
    // Ink density follows --pitch: a wider screen pitch thins the dots.
    // Backing-store size stays fixed so attribute strings remain valid pre-mount.
    const pitch = parseFloat(style.getPropertyValue("--pitch")) || screen.pitch
    const scale = Math.min(2, Math.max(0.5, screen.pitch / pitch))
    for (let j = 0; j <= screen.rows; j++) {
      for (let i = 0; i <= screen.columns; i++) {
        const x = (i + (j % 2) / 2) / screen.columns,
          y = j / screen.rows
        let ink = 0
        if (scene === 0) {
          for (let k = 0; k < 3; k++) {
            const a = x * 5 + k * 12
            const h =
              0.22 +
              k * 0.27 +
              Math.abs(x - [0.63, 0.27, 0.92][k]) * [1.14, 0.96, 0.85][k] +
              0.32 * (relief(a, 3) - 0.45)
            if (y < h) continue
            const b = a + (y - h) * 0.95
            const r = relief(b, 3 + y * 0.85)
            const light = relief(b + 0.025, 3 + y * 0.85) - r
            ink =
              0.36 + k * 0.24 + light * 4.5 + (y - h) * 0.98 + (r - 0.52) * 1.3
          }
        } else {
          const dx = (x - 0.5) * 2.22,
            dy = y - 0.5,
            d = Math.hypot(dx, dy)
          ink =
            scene === 1
              ? 0.47 + 0.43 * Math.cos(21 * d + Math.atan2(dy, dx) * 3 + 4 * x)
              : d < 0.455
                ? 0.55 + dx * 0.85 + dy * 0.56 + 0.26 * Math.sin(d * 65)
                : 0
        }
        if (ink <= screen.threshold) continue
        ctx.beginPath()
        ctx.arc(
          x * width,
          y * height,
          Math.min(
            screen.maximum * scale,
            Math.sqrt(ink) * screen.radius * scale
          ),
          0,
          Math.PI * 2
        )
        ctx.fill()
      }
    }
  }, [scene])
  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      className="am-print"
      role="img"
      aria-label={
        ["Alpine ridge in black ink", "Interference spiral", "Optical sphere"][
          scene
        ]
      }
    />
  )
}
// A folded ribbon printed with a changing screen density.
export function Wave() {
  return (
    <svg className="am-wave" viewBox="0 0 320 116" aria-hidden>
      {Array.from({ length: 48 }, (_, i) => {
        const t = i / 47
        const x = 11 + t * 296
        const y = 56 - 26 * Math.sin(t * 7.2)
        const length = 13 + 31 * Math.sin(t * 5.6) ** 2
        return (
          <path
            key={i}
            d={`M${(x - 8).toFixed(2)} ${(y + length * 0.73).toFixed(2)}l16 ${(-length * 1.5).toFixed(2)}`}
            stroke="currentColor"
            strokeWidth={(1 + 4.6 * Math.cos(t * 7) ** 2).toFixed(2)}
            strokeLinecap="round"
          />
        )
      })}
    </svg>
  )
}

export function Screen({
  level = 64,
  active = true,
}: {
  level?: number
  active?: boolean
}) {
  return (
    <svg
      className="am-screen"
      data-active={active}
      viewBox="0 0 96 64"
      aria-hidden
    >
      {[0, 1, 2].map((band) => (
        <g key={band}>
          {Array.from({ length: 32 }, (_, offset) => {
            const i = band * 32 + offset
            const x = i % 12,
              y = Math.floor(i / 12)
            const d = Math.hypot(x - 5.4, y - 1.8)
            return (
              <circle
                key={i}
                cx={4 + x * 8}
                cy={4 + y * 8}
                r={(active
                  ? Math.max(0.56, 2.4 + level * 0.024 - 0.57 * d)
                  : 0.8
                ).toFixed(2)}
                fill="currentColor"
              />
            )
          })}
        </g>
      ))}
    </svg>
  )
}
export function Colophon() {
  return (
    <svg className="am-colophon" viewBox="0 0 290 22" aria-hidden>
      <path
        d="M4 4H122 M140 4h.1 M158 4h54 M4 18h282"
        stroke="currentColor"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
export function Orbit() {
  return (
    <svg className="am-orbit" viewBox="0 0 360 160" aria-hidden>
      {Array.from({ length: 48 }, (_, i) => (
        <ellipse
          key={i}
          cx="180"
          cy="80"
          rx="139"
          ry="43"
          transform={`rotate(${i * 0.85 - 24} 180 80)`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      ))}
    </svg>
  )
}
export function Signature({ seed = 1 }: { seed?: number }) {
  return (
    <svg
      viewBox="0 0 36 36"
      style={{
        width: "calc(var(--control-height) * 1.06)",
        height: "calc(var(--control-height) * 1.06)",
      }}
      aria-hidden
    >
      {/* The seed controls the angle and length of each cut. */}
      <g fill="currentColor" transform={`rotate(${(seed % 4) * 90} 18 18)`}>
        {Array.from({ length: 8 }, (_, i) => {
          const inset = ((seed * 3 + i * 5) % 7) * 1.5
          const depth = ((seed + i * 3) % 5) * 2
          return (
            <path
              key={i}
              d={`M${i * 4.5} ${inset + 3}l3.25 -3V${33 - depth}l-3.25 3Z`}
            />
          )
        })}
      </g>
    </svg>
  )
}
