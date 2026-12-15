"use client"

import { useState, type ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

import { Button, Lever, Scale } from "./controls"
import { RemoveRecord } from "./documents"
import { Colophon, Orbit, Print, Screen } from "./graphics"
import { Overlay, Portrait } from "./surfaces"

export function Collection({
  name,
  caption,
  children,
}: {
  name: string
  caption: string
  children: ReactNode
}) {
  return (
    <article className="am-collection">
      <header className="am-row">
        <small>Collection / 01</small>
        <small>46°31′ N</small>
      </header>
      <h3>{name}</h3>
      <span className="am-sun" aria-hidden />
      <Print />
      <footer className="am-row">
        <small>{caption}</small>
        <Overlay
          title={name}
          trigger={
            <Button kind="icon" aria-label={"View " + name}>
              <ArrowUpRight />
            </Button>
          }
        >
          {children}
        </Overlay>
      </footer>
    </article>
  )
}
export function Signal({ initial = 64 }: { initial?: number }) {
  const [volume, set] = useState([initial])
  const [live, toggle] = useState(true)
  return (
    <article className="am-signal" aria-label="Signal controls">
      <header className="am-row">
        <small>Signal / 001</small>
        <small>Ctrl.</small>
      </header>
      <div className="am-instrument">
        <Screen level={volume[0]} active={live} />
        <Scale label="Output level" value={volume} onValueChange={set} />
      </div>
      <label className="am-row">
        <span>
          <small>Monitor</small>Live signal
        </span>
        <Lever
          checked={live}
          onCheckedChange={toggle}
          aria-label="Live signal"
        />
      </label>
      <Colophon />
    </article>
  )
}
export function Identity({
  name,
  role,
  code,
}: {
  name: string
  role: string
  code: string
}) {
  return (
    <article className="am-id">
      <div className="am-row">
        <small>Studio access</small>
        <small>Personnel</small>
      </div>
      <div className="am-id-mark">
        <Portrait name={name} seed={3} />
        <small>
          Research
          <br />
          unit
        </small>
      </div>
      <h3>{name}</h3>
      <p>{role}</p>
      <footer className="am-row">
        <i />
        {code}
      </footer>
    </article>
  )
}
export function Feature({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <article className="am-feature">
      <small>Optics / 02</small>
      <Orbit />
      <h3>{title}</h3>
      {children}
    </article>
  )
}
export function Editorial({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <article className="am-editorial">
      <small>Field notes &nbsp; / &nbsp; Vol. 03</small>
      <h3>{title}</h3>
      <div className="am-groove" aria-hidden />
      {children}
    </article>
  )
}
export function Stamp({
  type,
  remove,
  removeLabel,
  children,
}: {
  type: "category" | "version" | "status" | "count" | "id"
  remove?: () => void
  removeLabel?: string
  children: ReactNode
}) {
  return (
    <span className={"am-stamp " + type} data-removable={!!remove}>
      {children}
      {remove && (
        <RemoveRecord
          label={
            removeLabel ??
            (typeof children === "string"
              ? "Remove " + children
              : "Remove badge")
          }
          remove={remove}
        />
      )}
    </span>
  )
}
export function Blank({
  title,
  children,
  error = false,
}: {
  title: string
  children: ReactNode
  error?: boolean
}) {
  return (
    <div className="am-blank" data-error={error}>
      {error ? (
        <small className="am-misprint">Missing plate</small>
      ) : (
        <small className="am-vacancy">00 / Plates</small>
      )}
      <h3>{title}</h3>
      {children}
    </div>
  )
}
