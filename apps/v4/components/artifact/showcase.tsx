"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { ArrowUpRight, Code2, RotateCcw } from "lucide-react"

import { catalogue } from "./catalogue"
import { Button } from "./controls"
import { DevicePicker } from "./devices"
import { usePreviewMotion } from "./motion"
import { slug } from "./spec"

export const collectionNames = ["Motion lab", "Blocks", "Screens"] as const
export const library = catalogue.filter(
  (c) => c.category !== "Blocks" && c.category !== "Screens"
)
export function PreviewIndex({
  kind,
  active,
  choose,
}: {
  kind: string
  active: string
  choose: (name: string) => void
}) {
  const index = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const nav = index.current
    const current = nav?.querySelector('[aria-current="true"]')
    if (!nav || !current) return

    const revealSelection = () => {
      if (nav.scrollWidth <= nav.clientWidth) return
      const bounds = nav.getBoundingClientRect()
      const item = current.getBoundingClientRect()
      if (item.left < bounds.left) nav.scrollLeft += item.left - bounds.left
      else if (item.right > bounds.right)
        nav.scrollLeft += item.right - bounds.right
    }

    revealSelection()
    const observer = new ResizeObserver(revealSelection)
    observer.observe(nav)
    observer.observe(current)
    return () => observer.disconnect()
  }, [kind, active])
  const examples = catalogue.filter((c) => c.category === kind)
  return (
    <nav ref={index} aria-label={kind + " index"} className="am-px-index">
      {examples.map((c, i) => (
        <button
          type="button"
          key={c.id}
          aria-current={active === c.name ? "true" : undefined}
          onClick={() => choose(c.name)}
        >
          <small>{String(i + 1).padStart(2, "0")}</small>
          {c.name}
        </button>
      ))}
    </nav>
  )
}

export function Showcase({
  kind,
  route,
}: {
  kind: "Screens" | "Blocks"
  route: string
}) {
  const group = catalogue.filter((c) => c.category === kind)
  const item = group.find((c) => c.id === route.split("/")[1]) ?? group[0]
  const [device, resize] = useState("Desktop")
  const [revision, reset] = useState(0)
  const [variant, choose] = useState(0)
  const preview = usePreviewMotion(
    item?.id + ":" + revision + ":" + variant,
    device
  )
  if (!item) return null
  return (
    <div className="am-wrap am-px-page">
      <div className="am-row am-hero" data-index="false">
        <div>
          <h1>{kind}</h1>
          <p>{group.length} live previews</p>
        </div>
        <div className="am-px-tools">
          <a className="am-btn solid" href={"#studio/" + item.id}>
            Open in Studio <ArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
      <div className="am-px-layout">
        <PreviewIndex
          kind={kind}
          active={item.name}
          choose={(name) => {
            choose(0)
            location.assign("#" + kind.toLowerCase() + "/" + slug(name))
          }}
        />
        <div className="am-stack">
          <div className="am-row am-px-toolbar">
            <h2>{item.name}</h2>
            <div className="am-px-tools">
              {item.variants.length > 1 && (
                <select
                  aria-label="Example variant"
                  value={variant}
                  onChange={(e) => choose(Number(e.target.value))}
                >
                  {item.variants.map(([name], i) => (
                    <option key={name} value={i}>
                      {name}
                    </option>
                  ))}
                </select>
              )}
              <DevicePicker value={device} set={resize} />
              <Button
                kind="icon"
                aria-label="Restart preview"
                title="Restart preview"
                onClick={() => reset((v) => v + 1)}
              >
                <RotateCcw />
              </Button>
              <a className="am-btn quiet" href={"#" + item.id}>
                <Code2 />
                Usage
              </a>
            </div>
          </div>
          <p>{item.summary}</p>
          <div className="am-px-board">
            <div
              ref={preview}
              className="am-preview"
              data-device={device}
              data-kind={kind}
            >
              <div
                className="am-px-frame"
                key={item.id + ":" + revision + ":" + variant}
              >
                {(item.variants[variant] ?? item.variants[0])[1]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
