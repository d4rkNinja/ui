"use client"

import { type ReactNode } from "react"
import { AspectRatio as Ratio } from "radix-ui"

export function AspectRatio({
  ratio = 16 / 9,
  caption,
  children,
}: {
  ratio?: number
  caption?: ReactNode
  children: ReactNode
}) {
  return (
    <figure className="am-ratio">
      <Ratio.Root ratio={ratio}>{children}</Ratio.Root>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export function Breadcrumb({
  items,
  variant = "index",
  label = "Breadcrumb",
}: {
  items: { label: string; href: string }[]
  variant?: "index" | "inline"
  label?: string
}) {
  return (
    <nav className={"am-path " + variant} aria-label={label}>
      <ol>
        {items.map(({ label, href }, i) => (
          <li key={href}>
            {i === items.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <a href={href}>{label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
export { Collection as Card, Stamp as Badge, Blank as Empty } from "./cards"
export { Trend as Chart, Ledger as Table } from "./data"
