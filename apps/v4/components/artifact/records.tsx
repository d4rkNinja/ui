"use client"

import { useRef, useState, type ReactNode } from "react"
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Paperclip,
} from "lucide-react"
import { NavigationMenu } from "radix-ui"

import { Stamp } from "./cards"
import { ActionText, Button, Entry, Radios, type ControlSize } from "./controls"
import { Bubble, Direction, RemoveRecord } from "./documents"
import { prefersReducedMotion } from "./motion"
import { Portrait } from "./surfaces"

export function Information({
  title,
  fields,
}: {
  title: string
  fields: Record<string, string>
}) {
  return (
    <article className="am-stack am-record">
      <div className="am-row">
        <h3>{title}</h3>
        <Stamp type="id">ISO A</Stamp>
      </div>
      <dl>
        {Object.entries(fields).map(([k, v]) => (
          <div key={k} className="am-row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
export function CodeBlock({
  code,
  language,
}: {
  code: string
  language: string
}) {
  const [status, set] = useState("Copy")
  const lines = code.split("\n")
  return (
    <div className="am-code">
      <div className="am-row">
        <small>{language}</small>
        <small>
          {lines.length} {lines.length === 1 ? "line" : "lines"}
        </small>
        <Button
          kind="icon"
          className="am-swap"
          data-confirmed={status === "Copied"}
          aria-label={"Copy " + language + " code"}
          onBlur={() => set("Copy")}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code)
              set("Copied")
            } catch {
              set("Select the code to copy")
            }
          }}
        >
          <Copy />
          <Check />
        </Button>
      </div>
      <pre tabIndex={0} aria-label={language + " source"}>
        {lines.map((line, i) => (
          <div key={i}>
            <small aria-hidden>{String(i + 1).padStart(2, "0")}</small>
            <code>{line}</code>
          </div>
        ))}
      </pre>
      <span className="am-code-feedback" role="status">
        {status === "Copy" ? "" : status}
      </span>
    </div>
  )
}
export function Trace({
  steps,
}: {
  steps: { name: string; ms: number; details: string }[]
}) {
  const total = steps.reduce((n, s) => n + s.ms, 0)
  return (
    <div className="am-stack am-trace">
      <div className="am-row">
        <h3>Execution trace</h3>
        <output>{total} ms</output>
      </div>
      {!steps.length && <p>Waiting for the first event</p>}
      {steps.map((s, i) => (
        <details key={i}>
          <summary>
            <span>{s.name}</span>
            <output>{s.ms} ms</output>
            <span className="am-interval" aria-hidden>
              <i style={{ width: total ? (s.ms / total) * 100 + "%" : "0%" }} />
            </span>
          </summary>
          <p>{s.details}</p>
        </details>
      ))}
    </div>
  )
}
export function Questionnaire({
  questions,
  onFinish,
}: {
  questions: { prompt: string; choices: string[] }[]
  onFinish?: (answers: string[]) => void
}) {
  const [step, go] = useState(0),
    [answers, set] = useState<string[]>([]),
    [turn, setTurn] = useState(false)
  const current = questions[step]
  const heading = useRef<HTMLHeadingElement>(null)
  function visit(next: number, pointer: boolean) {
    setTurn(pointer)
    go(next)
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  }
  if (!questions.length) return <p>No questions in this edition.</p>
  return (
    <div className="am-stack am-question" data-turn={turn}>
      <div className="am-row">
        <small>Questionnaire</small>
        <small>
          {current
            ? String(step + 1).padStart(2, "0") +
              " / " +
              String(questions.length).padStart(2, "0")
            : "Filed"}
        </small>
      </div>
      {current ? (
        <>
          <h3 key={"prompt-" + current.prompt} ref={heading} tabIndex={-1}>
            {current.prompt}
          </h3>
          <Radios
            key={current.prompt}
            items={current.choices}
            label={current.prompt}
            value={answers[step] ?? ""}
            onValueChange={(v) => {
              const next = answers.slice()
              next[step] = v
              set(next)
            }}
          />
          <div className="am-row">
            <Button
              kind="quiet"
              disabled={!step}
              onClick={(e) => visit(step - 1, e.detail > 0)}
            >
              Back
            </Button>
            <Button
              disabled={!answers[step]}
              onClick={(e) => {
                if (step === questions.length - 1) onFinish?.(answers)
                visit(step + 1, e.detail > 0)
              }}
            >
              {step === questions.length - 1 ? "Finish" : "Next"}
            </Button>
          </div>
        </>
      ) : (
        <>
          <h3 ref={heading} tabIndex={-1}>
            {answers.join(" / ")}
          </h3>
          <Button kind="quiet" onClick={(e) => visit(0, e.detail > 0)}>
            Edit answers
          </Button>
        </>
      )}
    </div>
  )
}
export function Navigation({
  size,
  groups,
  onSelect,
}: {
  size?: ControlSize
  groups: Record<string, string[]>
  onSelect: (v: string) => void
}) {
  return (
    <NavigationMenu.Root
      data-size={size}
      className="am-navigation"
      orientation="vertical"
    >
      <NavigationMenu.List>
        {Object.entries(groups).map(([name, items]) => (
          <NavigationMenu.Item key={name}>
            <NavigationMenu.Trigger>
              <small aria-hidden>{String(items.length).padStart(2, "0")}</small>
              <ActionText>{name}</ActionText>
              <ChevronDown />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className="am-nav-layer">
              <div className="am-popup">
                {items.map((x) => (
                  <NavigationMenu.Link asChild key={x}>
                    <button
                      type="button"
                      className="am-option"
                      onClick={() => onSelect(x)}
                    >
                      <ActionText>{x}</ActionText>
                    </button>
                  </NavigationMenu.Link>
                ))}
              </div>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  )
}
export { Navigation as NavigationMenu }
export function Attachment({
  name,
  size,
  remove,
}: {
  name: string
  size: number
  remove?: () => void
}) {
  const suffix = name.includes(".") ? name.split(".").at(-1) : null
  return (
    <div className="am-attachment am-file-record">
      <small className="am-file-tag">{suffix?.slice(0, 5) || "File"}</small>
      <div className="am-file-description">
        <bdi>{name}</bdi>
        <small>
          {size < 1024 ? size + " B" : Math.ceil(size / 1024) + " KiB"}
        </small>
      </div>
      {remove && <RemoveRecord label={"Remove " + name} remove={remove} />}
    </div>
  )
}
export function Message({
  children,
  author,
  self = false,
}: {
  children: ReactNode
  author: string
  self?: boolean
}) {
  return (
    <div className="am-message" data-self={self}>
      {!self && <Portrait name={author} seed={3} />}
      <div>
        <small>{author}</small>
        <Bubble variant="ghost">{children}</Bubble>
      </div>
    </div>
  )
}
export function Thread() {
  const [items, set] = useState<{ text: string; file?: File }[]>([]),
    [file, attach] = useState<File>(),
    [value, write] = useState("")
  const feed = useRef<HTMLDivElement>(null)
  const scroll = (pointer = false) => {
    feed.current?.scrollTo({
      top: feed.current.scrollHeight,
      behavior:
        pointer && !prefersReducedMotion(feed.current) ? "smooth" : "instant",
    })
  }
  return (
    <Direction dir="ltr">
      <div className="am-stack">
        <header className="am-row">
          <small>Proof notes</small>
          <small>
            {String(items.length + 1).padStart(2, "0")}{" "}
            {items.length ? "entries" : "entry"}
          </small>
        </header>
        <div
          className="am-feed"
          ref={feed}
          role="log"
          aria-label="Local notes"
          tabIndex={0}
        >
          <Message author="Noa">Which plate should we proof?</Message>
          {items.map((item, i) => (
            <Message key={i} author="You" self>
              {item.text}
              {item.file && (
                <Attachment name={item.file.name} size={item.file.size} />
              )}
            </Message>
          ))}
        </div>
        {file && (
          <Attachment
            name={file.name}
            size={file.size}
            remove={() =>
              attach((current) => (current === file ? undefined : current))
            }
          />
        )}
        <form
          className="am-row am-message-compose"
          onSubmit={(e) => {
            e.preventDefault()
            if (!file && !value.trim()) return
            set([...items, { text: value, file }])
            write("")
            attach(undefined)
            requestAnimationFrame(() => scroll())
          }}
        >
          <Entry
            label="Local note"
            placeholder="Write a reply"
            value={value}
            onChange={(e) => write(e.target.value)}
          />
          <label className="am-upload">
            <Paperclip />
            <input
              type="file"
              className="am-sr"
              aria-label="Attach file"
              onChange={(e) => {
                attach(e.target.files?.[0])
                e.target.value = ""
              }}
            />
          </label>
          <Button
            kind="icon"
            type="submit"
            aria-label="Add note"
            disabled={!value.trim() && !file}
          >
            <ArrowUp />
          </Button>
          <Button
            kind="icon"
            onClick={(e) => scroll(e.detail > 0)}
            aria-label="Scroll to latest"
          >
            <ArrowDown />
          </Button>
        </form>
      </div>
    </Direction>
  )
}
export function Comparison({
  series,
}: {
  series: { name: string; values: [number, number] }[]
}) {
  const [selected, set] = useState(0)
  return (
    <div className="am-stack am-comparison">
      <div className="am-row">
        <h3>Ink coverage</h3>
        <small>0 — 100%</small>
      </div>
      <div className="am-flex">
        {["Proof", "Final"].map((name, i) => (
          <button
            className="am-legend"
            data-index={i}
            aria-pressed={selected === i}
            key={name}
            onClick={() => set(i)}
          >
            {name}
          </button>
        ))}
      </div>
      {series.length ? (
        series.map((s) => (
          <div key={s.name} className="am-row am-bars">
            <small>{s.name}</small>
            <div>
              {s.values.map((v, i) => (
                <div
                  data-current={selected === i}
                  key={i}
                  style={{ width: v + "%" }}
                  title={v + "%"}
                />
              ))}
            </div>
            <output>{s.values[selected]}%</output>
          </div>
        ))
      ) : (
        <p>No proofs in this edition.</p>
      )}
    </div>
  )
}
