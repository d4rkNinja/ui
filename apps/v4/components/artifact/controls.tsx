"use client"

import {
  Children,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import { Combobox } from "@base-ui/react/combobox"
import { Select } from "@base-ui/react/select"
import { OTPInput } from "input-otp"
import { Check, ChevronDown, Eye, EyeOff, Search } from "lucide-react"
import {
  Checkbox,
  Progress,
  RadioGroup,
  Slider,
  Switch,
  ToggleGroup,
  Tooltip,
} from "radix-ui"

import { placement } from "./metrics"
import { bindActionText } from "./motion"

export function ActionText({ children }: { children: ReactNode }) {
  return (
    <span className="am-action-text" ref={bindActionText}>
      {children}
    </span>
  )
}

export function ActionContent({ children }: { children: ReactNode }) {
  // Preserve a single text run for labels such as "Print {count} copies".
  // Explicit icons and shortcut keys remain separate, stationary flex items.
  const parts = Children.toArray(children)
  const result: ReactNode[] = []
  for (let i = 0; i < parts.length; i++) {
    const child = parts[i]
    if (typeof child !== "string" && typeof child !== "number") {
      result.push(child)
      continue
    }
    const start = i
    while (typeof parts[i + 1] === "string" || typeof parts[i + 1] === "number")
      i++
    const text = parts.slice(start, i + 1).join("")
    if (text.trim()) result.push(<ActionText key={start}>{text}</ActionText>)
  }
  return result
}

export type ControlSize = "small" | "medium" | "large"
export function Button({
  kind = "solid",
  size,
  busy,
  children,
  className = "",
  ...props
}: ComponentProps<"button"> & {
  kind?: "solid" | "quiet" | "danger" | "icon" | "text"
  size?: ControlSize
  busy?: boolean
}) {
  return (
    <button
      type="button"
      {...props}
      className={"am-btn " + kind + " " + className}
      data-size={size}
      aria-busy={busy}
      disabled={busy || props.disabled}
    >
      {kind === "icon" ? children : <ActionContent>{children}</ActionContent>}
      {busy && <Spinner />}
    </button>
  )
}
export function Hint({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <Tooltip.Provider delayDuration={placement.delay}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            sideOffset={placement.sideOffset}
            collisionPadding={placement.collisionPadding}
            className="am am-hint"
          >
            {label}
            <Tooltip.Arrow />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}
export function Spinner({
  label = "Loading",
  size = "small",
}: {
  label?: string
  size?: "small" | "large"
}) {
  return (
    <span
      className="am-spinner"
      role="status"
      aria-label={label}
      data-size={size}
    >
      <svg viewBox="0 0 24 24" aria-hidden>
        {Array.from({ length: 8 }, (_, i) => (
          <circle
            key={i}
            cx="12"
            cy="3.5"
            r={1 + i * 0.22}
            transform={`rotate(${45 * i} 12 12)`}
            fill="currentColor"
          />
        ))}
      </svg>
    </span>
  )
}
export function Meter({
  value,
  label = "Process / 01",
}: {
  value: number | null
  label?: string
}) {
  const percent = value === null ? null : Math.max(0, Math.min(100, value))
  return (
    <div>
      <div className="am-row">
        <small>{label}</small>
        <output>{percent === null ? "…" : percent + "%"}</output>
      </div>
      <Progress.Root value={percent} aria-label={label} className="am-track">
        <Progress.Indicator
          style={
            percent === null
              ? undefined
              : { transform: "translateX(" + (percent - 100) + "%)" }
          }
        />
      </Progress.Root>
    </div>
  )
}
export function Scale({
  size,
  label,
  unit = "%",
  ...props
}: ComponentProps<typeof Slider.Root> & {
  size?: ControlSize
  label: string
  unit?: string
}) {
  const min = props.min ?? 0,
    max = props.max ?? 100
  const [reading, set] = useState(
    props.defaultValue ?? [Math.max(min, Math.min(max, 50))]
  )
  const values = props.value ?? reading
  const type =
    values.length > 1
      ? "range"
      : (props.step ?? 1) < 1
        ? "continuous"
        : (props.step ?? 1) > 1
          ? "stepped"
          : "discrete"
  const ticks =
    type === "stepped"
      ? Math.min(100, Math.floor((max - min) / props.step!) + 1)
      : 31
  return (
    <div data-size={size} className="am-scale" data-track={type}>
      <output>
        <span>{values.join("–")}</span>
        {unit}
      </output>
      <small>{label}</small>
      <Slider.Root
        {...props}
        value={values}
        onValueChange={(v) => {
          set(v)
          props.onValueChange?.(v)
        }}
        className={"am-slider " + (props.className ?? "")}
        data-inverted={props.inverted}
      >
        <Slider.Track className="am-track">
          <Slider.Range />
          <div className="am-ticks" aria-hidden>
            {Array.from({ length: ticks }, (_, i) => {
              const at = min + (i * (max - min)) / Math.max(1, ticks - 1)
              return (
                <i
                  key={i}
                  data-ink={
                    at <= values[values.length - 1] &&
                    at >= (values.length > 1 ? values[0] : min)
                  }
                />
              )
            })}
          </div>
        </Slider.Track>
        {values.map((_, i) => (
          <Slider.Thumb
            key={i}
            aria-label={label + (values.length > 1 ? " " + (i + 1) : "")}
            aria-valuetext={values[i] + unit}
            className="am-thumb"
          />
        ))}
      </Slider.Root>
    </div>
  )
}
export function Lever({
  size,
  onClick,
  ...props
}: ComponentProps<typeof Switch.Root> & { size?: ControlSize }) {
  return (
    <Switch.Root
      data-size={size}
      {...props}
      onClick={(event) => {
        onClick?.(event)
        // A direct tap chooses a side. Keyboard, label and center clicks toggle.
        if (!event.detail || event.defaultPrevented) return
        const button = event.currentTarget
        const { left, width } = button.getBoundingClientRect()
        const offset = event.clientX - left - width / 2
        if (Math.abs(offset) < 1) return
        const chooseOn = button.matches(":dir(rtl)") ? offset > 0 : offset < 0
        if (chooseOn === (button.dataset.state === "checked"))
          event.preventDefault()
      }}
      className={"am-lever " + (props.className ?? "")}
    >
      <Switch.Thumb aria-hidden className="am-lever-thumb" />
      <span aria-hidden data-choice="checked">
        On
      </span>
      <span aria-hidden data-choice="unchecked">
        Off
      </span>
    </Switch.Root>
  )
}
export function Tick(props: ComponentProps<typeof Checkbox.Root>) {
  return (
    <Checkbox.Root {...props} className={"am-tick " + (props.className ?? "")}>
      <Checkbox.Indicator forceMount aria-hidden>
        <i aria-hidden />
      </Checkbox.Indicator>
    </Checkbox.Root>
  )
}
type Choice = {
  size?: ControlSize
  label: string
  items: string[]
  value?: string
  defaultValue?: string
  disabled?: boolean
  disabledItems?: string[]
  onValueChange?: (v: string) => void
}
type NamedChoice = Choice & { name?: string; required?: boolean }
export function Radios({
  size,
  label,
  items,
  disabledItems,
  ...props
}: NamedChoice) {
  return (
    <RadioGroup.Root
      data-size={size}
      aria-label={label}
      className="am-flex"
      {...props}
    >
      {items.map((x) => (
        <label key={x}>
          <RadioGroup.Item
            className="am-radio"
            value={x}
            disabled={props.disabled || disabledItems?.includes(x)}
          >
            <RadioGroup.Indicator forceMount aria-hidden />
          </RadioGroup.Item>
          {x}
        </label>
      ))}
    </RadioGroup.Root>
  )
}
export function Segments({
  size,
  label,
  items,
  value,
  defaultValue,
  onValueChange,
  disabled,
  disabledItems,
}: Choice) {
  const [local, set] = useState(defaultValue ?? items[0])
  return (
    <ToggleGroup.Root
      data-size={size}
      className="am-segments"
      aria-label={label}
      type="single"
      disabled={disabled}
      value={value ?? local}
      onValueChange={(v) => {
        if (v) {
          set(v)
          onValueChange?.(v)
        }
      }}
    >
      {items.map((x) => (
        <ToggleGroup.Item
          value={x}
          key={x}
          disabled={disabled || disabledItems?.includes(x)}
        >
          <ActionText>{x}</ActionText>
          <span className="am-segment-face" aria-hidden data-label={x} />
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  )
}
export function Entry({
  label,
  size,
  leading,
  trailing,
  error,
  ...props
}: Omit<ComponentProps<"input">, "size"> & {
  size?: number | ControlSize
  label: string
  leading?: ReactNode
  trailing?: ReactNode
  error?: string
}) {
  const id = useId()
  const [visible, reveal] = useState(false)
  return (
    <div
      className="am-entry"
      data-size={typeof size === "string" ? size : undefined}
      data-type={props.type}
      data-error={!!error}
    >
      <label htmlFor={props.id ?? id}>
        <small>{label}</small>
      </label>
      <span>
        {leading}
        <input
          size={typeof size === "number" ? size : undefined}
          {...props}
          id={props.id ?? id}
          type={props.type === "password" && visible ? "text" : props.type}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={
            [props["aria-describedby"], error ? id + "-error" : undefined]
              .filter(Boolean)
              .join(" ") || undefined
          }
        />
        {trailing}
        {props.type === "password" && (
          <button
            type="button"
            disabled={props.disabled}
            aria-label={visible ? "Hide password" : "Show password"}
            className="am-swap"
            data-confirmed={visible}
            onClick={() => reveal(!visible)}
          >
            <Eye />
            <EyeOff />
          </button>
        )}
      </span>
      {error && (
        <em id={id + "-error"} role="alert">
          {error}
        </em>
      )}
    </div>
  )
}
export function Paper({
  label,
  maxLength = 160,
  ...props
}: ComponentProps<"textarea"> & { label: string }) {
  const [len, set] = useState(String(props.defaultValue ?? "").length)
  return (
    <label className="am-entry">
      <span className="am-row">
        <small>{label}</small>
        <span className="am-counter" aria-hidden>
          {props.value === undefined ? len : String(props.value).length}/
          {maxLength}
        </span>
      </span>
      <textarea
        {...props}
        maxLength={maxLength}
        onChange={(e) => {
          set(e.target.value.length)
          props.onChange?.(e)
        }}
      />
    </label>
  )
}
type DirectoryProps = NamedChoice & { swatches?: Record<string, string> }
export function Directory({
  size,
  items,
  label,
  swatches,
  disabledItems,
  ...props
}: DirectoryProps) {
  return (
    <Select.Root<string>
      {...props}
      onValueChange={(next) => {
        if (next !== null) props.onValueChange?.(next)
      }}
    >
      <div className="am-select" data-size={size}>
        <small>{label}</small>
        <Select.Trigger className="am-directory" aria-label={label}>
          <span>
            <Select.Value placeholder="Choose…" />
          </span>
          <ChevronDown />
        </Select.Trigger>
      </div>
      <Select.Portal>
        <Select.Positioner
          className="am am-combobox-layer"
          alignItemWithTrigger={false}
          align="start"
          sideOffset={placement.sideOffset}
          collisionPadding={placement.collisionPadding}
        >
          <Select.Popup className="am am-popup" data-size={size}>
            <Select.List>
              <Select.Group>
                <Select.GroupLabel>{label}</Select.GroupLabel>
                {items.map((x, i) => (
                  <Select.Item
                    className="am-option"
                    value={x}
                    key={x}
                    disabled={disabledItems?.includes(x)}
                  >
                    {swatches?.[x] ? (
                      <i style={{ color: swatches[x] }} />
                    ) : (
                      <small>{String(i + 1).padStart(2, "0")}</small>
                    )}
                    <Select.ItemText
                      className="am-action-text"
                      ref={bindActionText}
                    >
                      {x}
                    </Select.ItemText>
                    {swatches?.[x] && <small>{swatches[x]}</small>}
                    <Select.ItemIndicator>
                      <Check />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
export function Finder({
  size,
  items,
  label,
  swatches,
  value,
  defaultValue,
  onValueChange,
  disabledItems,
  ...props
}: DirectoryProps & { readOnly?: boolean }) {
  const anchor = useRef<HTMLDivElement>(null)
  return (
    <Combobox.Root
      {...props}
      items={items}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => onValueChange?.(v ?? "")}
    >
      <div data-size={size} className="am-directory am-find" ref={anchor}>
        <Search />
        <Combobox.Input aria-label={label} placeholder={label} />
        <Combobox.Trigger aria-label="Browse options">
          <ChevronDown />
        </Combobox.Trigger>
      </div>
      <Combobox.Portal>
        <Combobox.Positioner
          anchor={anchor}
          sideOffset={placement.sideOffset}
          collisionPadding={placement.collisionPadding}
          className="am am-combobox-layer"
        >
          <Combobox.Popup data-size={size} className="am am-popup">
            <Combobox.Empty>No matches</Combobox.Empty>
            <Combobox.List>
              {(x: string) => (
                <Combobox.Item
                  key={x}
                  value={x}
                  className="am-option"
                  disabled={disabledItems?.includes(x)}
                >
                  <i style={{ color: swatches?.[x] }} />
                  <ActionText>{x}</ActionText>
                  {swatches?.[x] && <small>{swatches[x]}</small>}
                  <Combobox.ItemIndicator>
                    <Check />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}
export function Passcode({
  onComplete,
  label = "Verification code",
  maxLength = 6,
  size,
  ...props
}: {
  onComplete?: (code: string) => void
  label?: string
  maxLength?: 4 | 6
  /** Slot height follows the shared control sizes; omit for the ambient
   *  --control-height of the surrounding [data-size] context. */
  size?: "small" | "medium" | "large"
} & Pick<
  ComponentProps<typeof OTPInput>,
  | "name"
  | "value"
  | "onChange"
  | "disabled"
  | "readOnly"
  | "required"
  | "aria-invalid"
  | "aria-describedby"
>) {
  return (
    <OTPInput
      {...props}
      pushPasswordManagerStrategy="none"
      aria-label={label}
      maxLength={maxLength}
      inputMode="numeric"
      pattern="^[0-9]*$"
      onComplete={onComplete}
      render={({ slots }) => (
        <div
          className="am-otp"
          data-size={size}
          data-length={maxLength}
          data-complete={slots.every((slot) => slot.char !== null)}
          data-disabled={props.disabled}
          aria-hidden
        >
          {slots.map((s, i) => (
            <span key={i} data-active={s.isActive}>
              {s.char ?? "·"}
            </span>
          ))}
        </div>
      )}
    />
  )
}

export {
  Tick as Checkbox,
  Finder as Combobox,
  Entry as Input,
  Passcode as InputOTP,
  Meter as Progress,
  Radios as RadioGroup,
  Directory as Select,
  Scale as Slider,
  Lever as Switch,
  Paper as Textarea,
  Segments as ToggleGroup,
}
