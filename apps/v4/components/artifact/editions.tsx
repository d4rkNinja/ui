"use client"

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  ZoomIn,
  ZoomOut,
} from "lucide-react"

import { Button, Directory, Entry } from "./controls"
import { Print } from "./graphics"
import { AnimatedCounter, EmptyState } from "./interactions"

export type EditionPaper = "Natural" | "Blush" | "Sage"
export type EditionFormat = "A4" | "A3" | "A2"
// All prices are integer US cents.
export type EditionProduct = {
  id: string
  title: string
  artist: string
  scene: 0 | 1 | 2
  price: number
}
export type EditionLine = {
  product: EditionProduct
  paper: EditionPaper
  format: EditionFormat
  quantity: number
}
export type EditionShipping = "Pickup" | "Standard" | "Express"

const finishes: EditionPaper[] = ["Natural", "Blush", "Sage"]
const sizes = { A4: 0, A3: 1500, A2: 3600 }
const shipping = { Pickup: 0, Standard: 600, Express: 1600 }
const stamp = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
})
const usd = (cents: number) => stamp.format(cents / 100)
function cost(line: EditionLine) {
  return (
    (line.product.price +
      sizes[line.format] +
      (line.paper === "Natural" ? 0 : 400)) *
    line.quantity
  )
}
function keyOf(line: EditionLine) {
  return JSON.stringify([line.product.id, line.format, line.paper])
}

export function PaperSwatches({
  value,
  onChange,
  label = "Paper",
}: {
  value: EditionPaper
  onChange: (paper: EditionPaper) => void
  label?: string
}) {
  return (
    <fieldset className="am-ed-paper">
      <legend>
        <small>{label}</small>
      </legend>
      <div role="radiogroup" aria-label={label} className="am-line">
        {finishes.map((paper) => (
          <Button
            key={paper}
            kind="quiet"
            role="radio"
            aria-checked={value === paper}
            aria-pressed={value === paper}
            data-paper={paper}
            onClick={() => onChange(paper)}
          >
            <span>{paper}</span>
            {value === paper && <Check aria-hidden />}
          </Button>
        ))}
      </div>
    </fieldset>
  )
}

export function QuantityStepper({
  label = "Quantity",
  value,
  onChange,
  min = 1,
  max = 99,
}: {
  label?: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}) {
  return (
    <div className="am-ed-step" role="group" aria-label={label}>
      <Button
        aria-label={"Decrease " + label}
        kind="icon"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
      >
        <Minus />
      </Button>
      <output aria-label={label}>
        <AnimatedCounter value={value} />
      </output>
      <Button
        aria-label={"Increase " + label}
        kind="icon"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        <Plus />
      </Button>
    </div>
  )
}

function Plate({
  product,
  paper,
}: {
  product: EditionProduct
  paper: EditionPaper
}) {
  return (
    <span
      className="am-ed-plate"
      aria-hidden
      data-paper={paper}
      data-scene={product.scene}
    >
      <span>
        <small>{product.id}</small>
        <i />
      </span>
      <Print scene={product.scene} />
      <span>
        <small>{product.artist}</small>
        <b />
      </span>
    </span>
  )
}

export function PrintLoupe({
  product,
  paper = "Natural",
}: {
  product: EditionProduct
  paper?: EditionPaper
}) {
  const [zoom, setZoom] = useState(false)
  const point = useRef({ x: 50, y: 50 })
  const frame = useRef<HTMLSpanElement>(null)
  const id = useId()
  function position(x: number, y: number) {
    const bound = (v: number) => Math.min(100, Math.max(0, v))
    point.current = { x: bound(x), y: bound(y) }
    if (frame.current)
      frame.current.style.transformOrigin =
        point.current.x + "% " + point.current.y + "%"
  }
  function pan(e: PointerEvent<HTMLButtonElement>) {
    if (!zoom && e.type !== "pointerdown") return
    const r = e.currentTarget.getBoundingClientRect()
    position(
      (100 * (e.clientX - r.left)) / r.width,
      (100 * (e.clientY - r.top)) / r.height
    )
  }
  function keys(e: KeyboardEvent<HTMLButtonElement>) {
    if (!zoom) return
    const { x, y } = point.current
    switch (e.key) {
      case "ArrowLeft":
        position(x - 10, y)
        break
      case "ArrowRight":
        position(x + 10, y)
        break
      case "ArrowUp":
        position(x, y - 10)
        break
      case "ArrowDown":
        position(x, y + 10)
        break
      case "Escape":
        setZoom(false)
        break
      default:
        return
    }
    e.preventDefault()
  }
  return (
    <div className="am-ed-loupe">
      <button
        type="button"
        aria-pressed={zoom}
        aria-label={"Magnify " + product.title}
        aria-describedby={id}
        onKeyDown={keys}
        onPointerDown={pan}
        onPointerMove={pan}
        onClick={(e) => {
          if (!e.detail && !zoom) position(50, 50)
          setZoom(!zoom)
        }}
      >
        <span ref={frame}>
          <Plate product={product} paper={paper} />
        </span>
        <span className="am-ed-zoom">{zoom ? <ZoomOut /> : <ZoomIn />}</span>
      </button>
      <small id={id}>
        {zoom ? "3× / Move pointer or use arrows" : "1× / Select to magnify"}
      </small>
    </div>
  )
}

export type DeliveryStage = { title: string; detail: string }
export function DeliveryTracker({
  stages,
  current,
  label = "Delivery",
}: {
  stages: readonly DeliveryStage[]
  current: number
  label?: string
}) {
  const [choice, inspect] = useState<number>()
  const stage = Math.max(0, Math.min(current, stages.length - 1))
  const shown = choice !== undefined && stages[choice] ? choice : stage
  const id = useId()
  if (!stages.length) return null
  return (
    <div className="am-ed-track am-stack" role="group" aria-label={label}>
      <div className="am-row">
        <small>{label}</small>
        <small>
          {stage + 1} / {stages.length}
        </small>
      </div>
      <ol>
        {stages.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => inspect(i)}
              aria-current={i === stage ? "step" : undefined}
              aria-controls={id}
              aria-pressed={shown === i}
              data-past={i < stage}
            >
              <i>{i < stage ? <Check /> : i + 1}</i>
              {s.title}
            </button>
          </li>
        ))}
      </ol>
      <div id={id} aria-live="polite">
        <p key={shown}>{stages[shown].detail}</p>
      </div>
    </div>
  )
}

export function EditionConfigurator({
  product,
  onAdd,
}: {
  product: EditionProduct
  onAdd: (line: EditionLine) => void
}) {
  const [paper, choose] = useState<EditionPaper>("Natural")
  const [format, setFormat] = useState<EditionFormat>("A4")
  const [quantity, setQuantity] = useState(1)
  const line = { product, format, paper, quantity }
  return (
    <div className="am-ed-config">
      <PrintLoupe product={product} paper={paper} />
      <div className="am-stack">
        <div>
          <small>
            {product.artist} / {product.id}
          </small>
          <h3>{product.title}</h3>
        </div>
        <PaperSwatches value={paper} onChange={choose} />
        <div className="am-ed-pair">
          <Directory
            label="Format"
            items={Object.keys(sizes)}
            value={format}
            onValueChange={(next) => setFormat(next as EditionFormat)}
          />
          <div>
            <small>Copies</small>
            <QuantityStepper
              label="copies"
              value={quantity}
              onChange={setQuantity}
            />
          </div>
        </div>
        <div className="am-row">
          <small>Unit price</small>
          <span>{usd(cost(line) / quantity)}</span>
        </div>
        <Button onClick={() => onAdd(line)}>
          Add to bag · {usd(cost(line))}
        </Button>
      </div>
    </div>
  )
}

export function OrderSummary({
  lines,
  onChange,
  onConfirm,
}: {
  lines: readonly EditionLine[]
  onChange: (next: EditionLine[]) => void
  onConfirm: (shipping: EditionShipping, total: number) => void
}) {
  const [method, setMethod] = useState<EditionShipping>("Standard")
  const subtotal = lines.reduce((sum, line) => sum + cost(line), 0)
  const total = subtotal + shipping[method]
  if (!lines.length)
    return (
      <EmptyState
        kind="inbox"
        title="Your bag is empty"
        description="Choose an edition and paper to start an order."
      />
    )
  return (
    <div className="am-ed-order">
      <div className="am-stack">
        {lines.map((line, i) => (
          <div className="am-ed-item" key={keyOf(line)}>
            <Plate product={line.product} paper={line.paper} />
            <div className="am-stack">
              <div className="am-row">
                <strong>{line.product.title}</strong>
                <span>{usd(cost(line))}</span>
              </div>
              <small>
                {line.format} / {line.paper}
              </small>
              <div className="am-row">
                <QuantityStepper
                  label={
                    line.product.title + " " + line.format + " " + line.paper
                  }
                  value={line.quantity}
                  max={Number.MAX_SAFE_INTEGER}
                  onChange={(quantity) =>
                    onChange(
                      lines.map((l, j) => (j === i ? { ...line, quantity } : l))
                    )
                  }
                />
                <Button
                  kind="icon"
                  aria-label={
                    "Remove " +
                    line.product.title +
                    " " +
                    line.format +
                    " " +
                    line.paper
                  }
                  onClick={() => onChange(lines.filter((_, j) => j !== i))}
                >
                  <Trash2 />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="am-ed-bill am-stack">
        <small>Order summary</small>
        <div className="am-row">
          <span>Prints</span>
          <span>{usd(subtotal)}</span>
        </div>
        <Directory
          label="Delivery"
          items={Object.entries(shipping).map(
            ([name, fee]) => name + " · " + usd(fee)
          )}
          value={
            Object.entries(shipping).find(([name]) => name === method)?.[0] +
            " · " +
            usd(shipping[method])
          }
          onValueChange={(choice) => {
            const name = Object.keys(shipping).find((key) =>
              choice.startsWith(key)
            )
            if (name) setMethod(name as EditionShipping)
          }}
        />
        <hr />
        <div className="am-row">
          <strong>Total</strong>
          <output>{usd(total)}</output>
        </div>
        <Button onClick={() => onConfirm(method, total)}>
          Confirm demo order
        </Button>
        <small>Simulation only · No payment or delivery</small>
      </div>
    </div>
  )
}

export function EditionShop({
  products,
  title = "Offset Press",
}: {
  products: readonly EditionProduct[]
  title?: string
}) {
  const [view, setView] = useState<"browse" | "item" | "bag" | "receipt">(
    "browse"
  )
  const [id, select] = useState("")
  const [bag, setBag] = useState<EditionLine[]>([])
  const [search, query] = useState("")
  const [sort, order] = useState("Series")
  const [receipt, confirm] = useState<{
    method: EditionShipping
    total: number
    copies: number
  }>()
  const target = useRef<HTMLDivElement>(null)
  const item = products.find((p) => p.id === id)
  const hits = products.filter((p) =>
    (p.title + " " + p.artist + " " + p.id)
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )
  if (sort === "Price") hits.sort((a, b) => a.price - b.price)
  if (sort === "Title") hits.sort((a, b) => a.title.localeCompare(b.title))
  const copies = bag.reduce((n, line) => n + line.quantity, 0)
  function change(next: typeof view) {
    setView(next)
    requestAnimationFrame(() => target.current?.focus({ preventScroll: true }))
  }
  function add(line: EditionLine) {
    const index = bag.findIndex((l) => keyOf(l) === keyOf(line))
    setBag(
      index < 0
        ? [...bag, line]
        : bag.map((l, i) =>
            i === index ? { ...l, quantity: l.quantity + line.quantity } : l
          )
    )
    change("bag")
  }
  return (
    <section className="am-ed-shop" aria-label={title}>
      <header className="am-row">
        <strong>{title}</strong>
        <div className="am-row">
          <Button
            kind="text"
            aria-current={view === "browse" ? "page" : undefined}
            onClick={() => change("browse")}
          >
            Editions
          </Button>
          <Button
            kind="quiet"
            aria-current={view === "bag" ? "page" : undefined}
            onClick={() => change("bag")}
          >
            <ShoppingBag />
            Bag <AnimatedCounter value={copies} />
          </Button>
        </div>
      </header>
      <div
        ref={target}
        tabIndex={-1}
        className="am-stack"
        key={view}
        role="group"
        aria-label={view === "item" ? item?.title : view}
      >
        {view === "browse" ? (
          <>
            <div className="am-ed-intro">
              <div>
                <small>Series 01 / Numbered prints</small>
                <h2>Field studies</h2>
              </div>
              <div className="am-ed-bars" aria-hidden />
            </div>
            <div className="am-ed-tools">
              <Entry
                type="search"
                label="Find an edition"
                placeholder="Title or artist"
                leading={<Search />}
                value={search}
                onChange={(e) => query(e.target.value)}
              />
              <Directory
                label="Sort by"
                items={["Series", "Price", "Title"]}
                value={sort}
                onValueChange={(next) => order(next)}
              />
            </div>
            {hits.length ? (
              <div className="am-ed-grid">
                {hits.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => {
                      select(p.id)
                      change("item")
                    }}
                    aria-label={"View " + p.title + ", from " + usd(p.price)}
                  >
                    <Plate product={p} paper="Natural" />
                    <span className="am-row">
                      <strong>{p.title}</strong>
                      <ArrowUpRight />
                    </span>
                    <span className="am-row">
                      <small>{p.artist}</small>
                      <span>From {usd(p.price)}</span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <EmptyState
                kind="search"
                title="No editions"
                description="Try another title or artist."
                action={
                  search ? (
                    <Button onClick={() => query("")}>Clear search</Button>
                  ) : null
                }
              />
            )}
          </>
        ) : view === "item" && item ? (
          <>
            <Button kind="text" onClick={() => change("browse")}>
              <ArrowLeft />
              All prints
            </Button>
            <EditionConfigurator product={item} onAdd={add} />
          </>
        ) : view === "bag" ? (
          <>
            <div className="am-row">
              <h2>Print bag</h2>
              <Button kind="text" onClick={() => change("browse")}>
                Keep browsing
              </Button>
            </div>
            <OrderSummary
              lines={bag}
              onChange={setBag}
              onConfirm={(method, total) => {
                confirm({ method, total, copies })
                setBag([])
                change("receipt")
              }}
            />
          </>
        ) : receipt ? (
          <div className="am-ed-receipt am-stack">
            <EmptyState
              kind="complete"
              title="Demo order complete"
              description={
                receipt.copies +
                " prints · " +
                receipt.method +
                " · " +
                usd(receipt.total) +
                ". No payment was taken."
              }
            />
            <DeliveryTracker
              current={0}
              label="Simulated progress"
              stages={[
                {
                  title: "Confirmed",
                  detail: "Edition list recorded in this preview.",
                },
                {
                  title: "Printing",
                  detail: "Each plate is printed on the selected stock.",
                },
                {
                  title: receipt.method === "Pickup" ? "Pickup" : "Delivery",
                  detail:
                    "The prints are packed flat for collection or shipping.",
                },
              ]}
            />
            <Button onClick={() => change("browse")}>Browse editions</Button>
          </div>
        ) : (
          <Button onClick={() => change("browse")}>Back to editions</Button>
        )}
      </div>
    </section>
  )
}
