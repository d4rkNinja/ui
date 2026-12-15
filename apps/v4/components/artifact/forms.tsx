"use client"

import { type ComponentProps, type ReactNode } from "react"
import { Toggle as Press } from "radix-ui"

import { ActionContent, type ControlSize } from "./controls"

export function ButtonGroup({
  size,
  label,
  orientation = "horizontal",
  className = "",
  ...props
}: ComponentProps<"div"> & {
  label: string
  size?: ControlSize
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <div
      data-size={size}
      {...props}
      role="group"
      aria-label={label}
      className={"am-group am-bank " + className}
      data-layout={orientation}
    />
  )
}

export function Label({
  children,
  annotation,
  className = "",
  ...props
}: ComponentProps<"label"> & { annotation?: ReactNode }) {
  return (
    <label {...props} className={"am-label " + className}>
      <span>{children}</span>
      {annotation && <small>{annotation}</small>}
    </label>
  )
}

export function Field({
  legend,
  help,
  children,
  className = "",
  ...props
}: ComponentProps<"fieldset"> & { legend: ReactNode; help?: ReactNode }) {
  return (
    <fieldset {...props} className={"am-field " + className}>
      <legend>{legend}</legend>
      {children}
      {help && <p>{help}</p>}
    </fieldset>
  )
}

export function Form({
  heading,
  folio,
  className = "",
  children,
  ...props
}: ComponentProps<"form"> & { heading: ReactNode; folio?: ReactNode }) {
  return (
    <form {...props} className={"am-stack am-form " + className}>
      <header>
        {folio && <small>{folio}</small>}
        <h3>{heading}</h3>
      </header>
      {children}
    </form>
  )
}

export function InputGroup({
  size,
  label,
  children,
  className = "",
  ...props
}: ComponentProps<"div"> & { size?: ControlSize; label: string }) {
  return (
    <div
      data-size={size}
      role="group"
      aria-label={label}
      className={"am-input-group " + className}
      {...props}
    >
      {children}
    </div>
  )
}

export function NativeSelect({
  size,
  label,
  className = "",
  children,
  ...props
}: Omit<ComponentProps<"select">, "size"> & {
  size?: ControlSize | number
  label: string
}) {
  return (
    <label
      data-size={typeof size === "string" ? size : undefined}
      className="am-native-select"
    >
      <small>{label}</small>
      <select
        size={typeof size === "number" ? size : undefined}
        {...props}
        className={"am-directory " + className}
      >
        {children}
      </select>
    </label>
  )
}

export function Toggle({
  size,
  className = "",
  children,
  ...props
}: ComponentProps<typeof Press.Root> & { size?: ControlSize }) {
  return (
    <Press.Root
      data-size={size}
      {...props}
      className={"am-toggle " + className}
    >
      <ActionContent>{children}</ActionContent>
    </Press.Root>
  )
}

export function Skeleton({
  shape = "text",
  label = "Loading",
}: {
  shape?: "text" | "plate" | "line"
  label?: string
}) {
  return (
    <div
      className="am-skeleton"
      role="status"
      aria-label={label}
      data-shape={shape}
    />
  )
}
