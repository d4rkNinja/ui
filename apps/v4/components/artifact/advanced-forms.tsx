"use client"

import {
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react"
import { Combobox } from "@base-ui/react/combobox"
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Minus,
  Pencil,
  Plus,
  Star,
  Upload,
  X,
} from "lucide-react"

import {
  Button,
  Directory,
  Finder,
  Input,
  Tick,
  type ControlSize,
} from "./controls"
import { DayPickerField } from "./data"
import { placement } from "./metrics"

type Binding<T> = {
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
}
type Control = {
  label: string
  name?: string
  disabled?: boolean
  size?: ControlSize
}

function useBinding<T>(
  { value, defaultValue, onValueChange }: Binding<T>,
  fallback: T
) {
  const [local, setLocal] = useState(defaultValue ?? fallback)
  return [
    value === undefined ? local : value,
    (next: T) => {
      if (value === undefined) setLocal(next)
      onValueChange?.(next)
    },
  ] as const
}

export function MultiSelect({
  items,
  label,
  size,
  disabledItems,
  ...props
}: Control &
  Binding<string[]> & {
    items: string[]
    disabledItems?: string[]
    required?: boolean
  }) {
  const anchor = useRef<HTMLDivElement>(null)
  return (
    <Combobox.Root<string, true> {...props} multiple items={items}>
      <div className="am-af" data-size={size}>
        <small>{label}</small>
        <Combobox.Chips className="am-af-tags" ref={anchor}>
          <Combobox.Value>
            {(values: string[]) =>
              values.map((value) => (
                <Combobox.Chip className="am-af-tag" key={value}>
                  {value}
                  <Combobox.ChipRemove aria-label={"Remove " + value}>
                    <X />
                  </Combobox.ChipRemove>
                </Combobox.Chip>
              ))
            }
          </Combobox.Value>
          <Combobox.Input placeholder="Find…" aria-label={label} />
          <Combobox.Trigger aria-label={"Browse " + label}>
            <ChevronDown />
          </Combobox.Trigger>
        </Combobox.Chips>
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
              {(item: string) => (
                <Combobox.Item
                  key={item}
                  value={item}
                  disabled={disabledItems?.includes(item)}
                  className="am-option"
                >
                  {item}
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

export function TagInput({
  label,
  name,
  size,
  disabled,
  ...binding
}: Control & Binding<string[]>) {
  const [tags, setTags] = useBinding(binding, [])
  const [draft, setDraft] = useState("")
  const input = useRef<HTMLInputElement>(null)
  const hint = useId()
  function add(text: string) {
    const tokens = text
      .split(/[,\n]/)
      .map((x) => x.trim())
      .filter(Boolean)
    if (tokens.length) setTags([...new Set([...tags, ...tokens])])
    setDraft("")
  }
  return (
    <div className="am-af" data-size={size}>
      <small>{label}</small>
      <div className="am-af-tags">
        {tags.map((tag) => (
          <span key={tag} className="am-af-tag">
            {tag}
            <button
              type="button"
              disabled={disabled}
              aria-label={"Remove " + tag}
              onClick={() => {
                setTags(tags.filter((x) => x !== tag))
                input.current?.focus()
              }}
            >
              <X />
            </button>
            {name && (
              <input
                type="hidden"
                name={name}
                disabled={disabled}
                value={tag}
              />
            )}
          </span>
        ))}
        <input
          ref={input}
          aria-label={label}
          aria-describedby={hint}
          disabled={disabled}
          value={draft}
          placeholder="Add tag…"
          onChange={(e) => setDraft(e.target.value)}
          onPaste={(e) => {
            const text = e.clipboardData.getData("text")
            if (/[,\n]/.test(text)) {
              e.preventDefault()
              add(draft + text)
            }
          }}
          onBlur={() => add(draft)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Backspace" && !draft && tags.length)
              setTags(tags.slice(0, -1))
            if ((e.key === "Enter" || e.key === ",") && draft) {
              e.preventDefault()
              add(draft)
            }
          }}
        />
      </div>
      <small id={hint}>Enter or comma to add</small>
    </div>
  )
}

type Numeric = Control &
  Binding<number | null> & {
    min?: number
    max?: number
    step?: number
    required?: boolean
    unit?: string
  }

export function NumberInput({
  size,
  label,
  min,
  max,
  step = 1,
  unit,
  name,
  required,
  disabled,
  ...binding
}: Numeric) {
  const [value, setValue] = useBinding(binding, null)
  const input = useRef<HTMLInputElement>(null)
  function adjust(up: boolean) {
    const node = input.current
    if (!node) return
    if (up) node.stepUp()
    else node.stepDown()
    if (Number.isFinite(node.valueAsNumber)) setValue(node.valueAsNumber)
    node.focus()
  }
  return (
    <Input
      label={label}
      type="number"
      ref={input}
      size={size}
      name={name}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      required={required}
      className="am-af-number"
      value={value ?? ""}
      onChange={(e) =>
        setValue(e.target.value === "" ? null : e.target.valueAsNumber)
      }
      leading={
        <Button
          kind="icon"
          aria-label={"Decrease " + label}
          disabled={disabled || (value != null && min != null && value <= min)}
          onClick={() => adjust(false)}
        >
          <Minus />
        </Button>
      }
      trailing={
        <>
          {unit && <small>{unit}</small>}
          <Button
            kind="icon"
            aria-label={"Increase " + label}
            disabled={
              disabled || (value != null && max != null && value >= max)
            }
            onClick={() => adjust(true)}
          >
            <Plus />
          </Button>
        </>
      }
    />
  )
}

export function CurrencyInput({
  currency,
  locale = "en-US",
  ...props
}: Omit<Numeric, "unit"> & { currency: string; locale?: string }) {
  const format = useMemo(
    () => new Intl.NumberFormat(locale, { style: "currency", currency }),
    [currency, locale]
  )
  const [value, setValue] = useBinding(props, null)
  return (
    <div className="am-af">
      <NumberInput
        step={10 ** -(format.resolvedOptions().maximumFractionDigits ?? 2)}
        {...props}
        value={value}
        onValueChange={setValue}
        unit={currency}
      />
      <output>{value == null ? "—" : format.format(value)}</output>
    </div>
  )
}

export function PasswordInput({
  minLength = 12,
  autoComplete = "new-password",
  ...props
}: Omit<ComponentProps<typeof Input>, "type" | "trailing">) {
  const [text, setText] = useState(String(props.defaultValue ?? ""))
  const length = String(props.value ?? text).length
  const hint = useId()
  return (
    <div className="am-af">
      <Input
        {...props}
        aria-describedby={[props["aria-describedby"], hint]
          .filter(Boolean)
          .join(" ")}
        type="password"
        minLength={minLength}
        autoComplete={autoComplete}
        onChange={(e) => {
          setText(e.target.value)
          props.onChange?.(e)
        }}
      />
      <small id={hint} aria-live="polite">
        {length >= minLength
          ? "Minimum length met"
          : minLength - length + " more characters required"}
      </small>
    </div>
  )
}

export function ColorPicker({
  label,
  size,
  name,
  disabled,
  swatches,
  ...binding
}: Control & Binding<string> & { swatches?: string[] }) {
  const [value, change] = useBinding(binding, "#000000")
  const [draft, setDraft] = useState<string | null>(null)
  function select(hex: string) {
    setDraft(null)
    change(hex)
  }
  return (
    <div className="am-af" data-size={size}>
      <Input
        label={label}
        value={draft ?? value}
        disabled={disabled}
        name={name}
        required
        maxLength={7}
        pattern="#[a-fA-F0-9]{6}"
        onChange={(e) => {
          const hex = e.target.value
          if (/^#[a-f\d]{6}$/i.test(hex)) select(hex)
          else setDraft(hex)
        }}
        onBlur={() => setDraft(null)}
        leading={
          <input
            type="color"
            className="am-af-color"
            aria-label={"Choose " + label}
            disabled={disabled}
            value={value}
            onChange={(e) => select(e.target.value)}
          />
        }
      />
      {swatches && (
        <div className="am-line" role="group" aria-label={label + " swatches"}>
          {swatches.map((hex) => (
            <Button
              key={hex}
              kind="icon"
              aria-label={hex}
              aria-pressed={value.toLowerCase() === hex.toLowerCase()}
              className="am-af-swatch"
              disabled={disabled}
              onClick={() => select(hex)}
            >
              <i
                aria-hidden
                style={{
                  backgroundColor: hex,
                  display: "block",
                  width: "100%",
                  height: "100%",
                  borderRadius: "inherit",
                }}
              />
            </Button>
          ))}
        </div>
      )}
    </div>
  )
}

type DateRange = { start: string; end: string }
export function DateTimeRangePicker({
  label,
  name,
  size,
  disabled,
  required,
  min,
  max,
  mode = "datetime-local",
  ...binding
}: Control &
  Binding<DateRange> & {
    required?: boolean
    min?: string
    max?: string
    mode?: "date" | "datetime-local" | "time"
  }) {
  const [range, change] = useBinding(binding, { start: "", end: "" })
  const reversed = range.start && range.end && range.start > range.end
  return (
    <fieldset data-size={size} className="am-af" disabled={disabled}>
      <legend>
        <small>{label}</small>
      </legend>
      <div className="am-af-range">
        <Input
          label="From"
          required={required}
          type={mode}
          name={name && name + ".start"}
          min={min}
          max={max}
          value={range.start}
          onChange={(e) => change({ ...range, start: e.target.value })}
        />
        <Input
          label="To"
          required={required}
          type={mode}
          name={name && name + ".end"}
          min={range.start || min}
          max={max}
          value={range.end}
          error={reversed ? "Choose an end after the start." : undefined}
          onChange={(e) => change({ ...range, end: e.target.value })}
        />
      </div>
    </fieldset>
  )
}

function accepts(file: File, accept: string) {
  return accept
    .toLowerCase()
    .split(",")
    .some((part) => {
      const format = part.trim()
      if (format.startsWith("."))
        return file.name.toLowerCase().endsWith(format)
      if (format.endsWith("/*"))
        return file.type.startsWith(format.slice(0, -1))
      return !format || file.type === format
    })
}

export function FileUpload({
  name,
  label,
  size,
  disabled,
  accept = "",
  multiple = false,
  maxBytes,
  onFilesChange,
  required,
}: Control & {
  accept?: string
  multiple?: boolean
  maxBytes?: number
  required?: boolean
  onFilesChange?: (files: File[]) => void
}) {
  const ref = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState("")
  const [over, setOver] = useState(false)
  const hint = useId()
  function commit(next: File[]) {
    const transfer = new DataTransfer()
    next.forEach((file) => transfer.items.add(file))
    if (ref.current) ref.current.files = transfer.files
    setFiles(next)
    setError("")
    onFilesChange?.(next)
  }
  function receive(incoming: FileList) {
    const entries = Array.from(incoming)
    if (!entries.length) return
    const rejected = entries.find(
      (file) =>
        !accepts(file, accept) || (maxBytes != null && file.size > maxBytes)
    )
    if (rejected || (!multiple && entries.length > 1)) {
      const transfer = new DataTransfer()
      files.forEach((file) => transfer.items.add(file))
      if (ref.current) ref.current.files = transfer.files
      setError(
        rejected
          ? "Check the format and size of " + rejected.name
          : "Choose only one file."
      )
      return
    }
    commit(multiple ? [...files, ...entries] : entries)
  }
  return (
    <div className="am-af" data-size={size}>
      <label
        className="am-af-drop"
        data-over={over}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(!disabled)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          if (!disabled) receive(e.dataTransfer.files)
        }}
      >
        <input
          className="am-sr"
          ref={ref}
          name={name}
          multiple={multiple}
          required={required}
          accept={accept}
          disabled={disabled}
          type="file"
          aria-label={label}
          aria-describedby={hint}
          onChange={(e) => {
            if (e.target.files) receive(e.target.files)
          }}
        />
        <Upload />
        {label}
        <small id={hint}>
          Drop or browse · {accept || "All files"}
          {maxBytes != null && " · " + Math.ceil(maxBytes / 1024) + " KiB max"}
        </small>
      </label>
      {error && <p role="alert">{error}</p>}
      {files.map((file, i) => (
        <div className="am-row" key={i}>
          <span>
            {file.name} <small>{Math.ceil(file.size / 1024)} KiB</small>
          </span>
          <Button
            kind="icon"
            disabled={disabled}
            aria-label={"Remove " + file.name}
            onClick={() => commit(files.filter((_, j) => j !== i))}
          >
            <X />
          </Button>
        </div>
      ))}
    </div>
  )
}

export function Stepper({
  steps,
  current,
  onStepChange,
  furthest = steps.length - 1,
  label = "Progress",
}: {
  steps: string[]
  current: number
  onStepChange?: (index: number) => void
  furthest?: number
  label?: string
}) {
  return (
    <ol className="am-af-steps" aria-label={label}>
      {steps.map((title, index) => {
        const content = (
          <>
            <small>{String(index + 1).padStart(2, "0")}</small> {title}
          </>
        )
        return (
          <li
            key={index}
            aria-current={current === index ? "step" : undefined}
            data-done={index < current}
          >
            {onStepChange && index <= furthest ? (
              <button type="button" onClick={() => onStepChange(index)}>
                {content}
              </button>
            ) : (
              <span>{content}</span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

export function MultiStepForm({
  steps,
  onComplete,
  submitLabel = "Submit",
  size,
}: {
  steps: { title: string; content: ReactNode }[]
  onComplete: (data: FormData) => void
  submitLabel?: string
  size?: ControlSize
}) {
  const [index, setIndex] = useState(0)
  const sections = useRef<(HTMLDivElement | null)[]>([])
  // Transfer focus during commit. A later animation frame can steal it back
  // from a field the user has already started editing.
  const previous = useRef(index)
  useLayoutEffect(() => {
    if (previous.current !== index) sections.current[index]?.focus()
    previous.current = index
  }, [index])
  const move = setIndex
  if (!steps.length) return null
  const last = index === steps.length - 1
  return (
    <form
      className="am-af"
      data-size={size}
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        // Keep prior values mounted, including uncontrolled inputs and selected files.
        for (let i = 0; i <= index; i++) {
          const invalid = sections.current[i]?.querySelector<HTMLInputElement>(
            "input:invalid,select:invalid,textarea:invalid"
          )
          if (invalid) {
            if (i !== index) move(i)
            requestAnimationFrame(() => invalid.reportValidity())
            return
          }
        }
        if (last) onComplete(new FormData(e.currentTarget))
        else move(index + 1)
      }}
    >
      <Stepper
        steps={steps.map((s) => s.title)}
        current={index}
        furthest={index}
        onStepChange={move}
      />
      {steps.map(({ title, content }, i) => (
        <div
          key={title}
          hidden={i !== index}
          role="group"
          aria-label={title}
          tabIndex={-1}
          ref={(node) => {
            sections.current[i] = node
          }}
        >
          <div className="am-stack">{content}</div>
        </div>
      ))}
      <div className="am-row">
        <Button kind="quiet" disabled={!index} onClick={() => move(index - 1)}>
          Back
        </Button>
        <Button type="submit">{last ? submitLabel : "Next"}</Button>
      </div>
    </form>
  )
}

// ISO 3166-1 alpha-2. Display names and collation come from the requested locale.
const regions =
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(
    " "
  )

export function CountrySelector({
  locale = "en",
  countries = regions,
  label,
  name,
  required,
  disabled,
  size,
  ...binding
}: Control &
  Binding<string> & {
    locale?: string
    countries?: string[]
    required?: boolean
  }) {
  const [code, change] = useBinding(binding, "")
  const items = useMemo(() => {
    const names = new Intl.DisplayNames(locale, { type: "region" })
    return countries
      .map((c) => (names.of(c) ?? c) + " · " + c)
      .sort(new Intl.Collator(locale).compare)
  }, [locale, countries])
  return (
    <div className="am-af" data-size={size}>
      <small>{label}</small>
      <Finder
        label={label}
        items={items}
        size={size}
        disabled={disabled}
        required={required}
        value={items.find((item) => item.endsWith(" · " + code)) ?? ""}
        onValueChange={(item) => change(item.slice(-2))}
      />
      {name && (
        <input type="hidden" name={name} disabled={disabled} value={code} />
      )}
    </div>
  )
}

export type DynamicField = {
  name: string
  label: string
  type: "text" | "number" | "email" | "date" | "url"
  required?: boolean
}
export function DynamicFormBuilder({
  size,
  editable = true,
  onSubmit,
  submitLabel = "Submit",
  ...binding
}: Binding<DynamicField[]> & {
  size?: ControlSize
  editable?: boolean
  onSubmit?: (data: FormData) => void
  submitLabel?: string
}) {
  const [fields, change] = useBinding(binding, [])
  const [editing, edit] = useState(editable)
  // Date fields are our Calendar picker; keep the ISO value here and
  // mirror it into the submitted FormData under the field name.
  const [dateValues, setDateValues] = useState<Record<string, string>>({})
  function add() {
    let n = fields.length + 1
    while (fields.some((f) => f.name === "field_" + n)) n++
    change([
      ...fields,
      { name: "field_" + n, label: "Field " + n, type: "text" },
    ])
  }
  function patch(i: number, values: Partial<DynamicField>) {
    change(
      fields.map((field, index) =>
        index === i ? { ...field, ...values } : field
      )
    )
  }
  function move(from: number, to: number) {
    const next = [...fields]
    next.splice(to, 0, ...next.splice(from, 1))
    change(next)
  }
  return (
    <div className="am-af" data-size={size}>
      {editable && (
        <div className="am-line">
          {editing && (
            <Button kind="quiet" onClick={add}>
              <Plus />
              Add field
            </Button>
          )}
          <Button
            disabled={!fields.length || fields.some((f) => !f.label.trim())}
            onClick={() => edit(!editing)}
          >
            {editing ? "Preview" : "Edit fields"}
          </Button>
        </div>
      )}
      {editable && editing ? (
        fields.map((field, i) => (
          <div className="am-af am-af-field" key={field.name}>
            <div className="am-af-range">
              <Input
                label={"Label " + (i + 1)}
                value={field.label}
                required
                onChange={(e) => patch(i, { label: e.target.value })}
              />
              <Directory
                label="Type"
                items={["text", "number", "email", "date", "url"]}
                value={field.type}
                onValueChange={(type) =>
                  patch(i, { type: type as DynamicField["type"] })
                }
              />
            </div>
            <div className="am-line">
              <label>
                <Tick
                  aria-label="Required"
                  checked={!!field.required}
                  onCheckedChange={(checked) =>
                    patch(i, { required: checked === true })
                  }
                />
                Required
              </label>
              <Button
                kind="icon"
                aria-label={"Move " + field.label + " up"}
                disabled={!i}
                onClick={() => move(i, i - 1)}
              >
                <ArrowUp />
              </Button>
              <Button
                kind="icon"
                aria-label={"Move " + field.label + " down"}
                disabled={i === fields.length - 1}
                onClick={() => move(i, i + 1)}
              >
                <ArrowDown />
              </Button>
              <Button
                kind="icon"
                aria-label={"Remove " + field.label}
                onClick={() => change(fields.filter((_, j) => i !== j))}
              >
                <X />
              </Button>
            </div>
          </div>
        ))
      ) : (
        <form
          className="am-af"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            for (const field of fields)
              if (field.type === "date")
                data.set(field.name, dateValues[field.name] ?? "")
            onSubmit?.(data)
          }}
        >
          {fields.map((field) =>
            field.type === "date" ? (
              <DayPickerField
                key={field.name}
                label={field.label}
                required={field.required}
                value={dateValues[field.name] ?? ""}
                onChange={(iso) =>
                  setDateValues((prev) => ({ ...prev, [field.name]: iso }))
                }
              />
            ) : (
              <Input key={field.name} {...field} />
            )
          )}
          {onSubmit && <Button type="submit">{submitLabel}</Button>}
        </form>
      )}
    </div>
  )
}

export function InlineEditable({
  label,
  size,
  name,
  disabled,
  required,
  ...binding
}: Control & Binding<string> & { required?: boolean }) {
  const [value, change] = useBinding(binding, "")
  const [draft, setDraft] = useState<string | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  function close() {
    setDraft(null)
    requestAnimationFrame(() => trigger.current?.focus())
  }
  function save() {
    if (!input.current?.reportValidity()) return
    change(input.current.value)
    close()
  }
  return (
    <div className="am-af" data-size={size}>
      {name && (
        <input name={name} type="hidden" value={value} disabled={disabled} />
      )}
      {draft === null ? (
        <>
          <small>{label}</small>
          <button
            ref={trigger}
            className="am-af-edit"
            type="button"
            aria-label={"Edit " + label + ": " + value}
            disabled={disabled}
            onClick={() => setDraft(value)}
          >
            {value || "Add value"}
            <Pencil />
          </button>
        </>
      ) : (
        <Input
          ref={input}
          label={label}
          value={draft}
          required={required}
          disabled={disabled}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === "Enter") {
              e.preventDefault()
              save()
            }
            if (e.key === "Escape") {
              e.stopPropagation()
              close()
            }
          }}
          trailing={
            <>
              <Button
                kind="icon"
                disabled={disabled}
                aria-label="Save"
                onClick={save}
              >
                <Check />
              </Button>
              <Button kind="icon" aria-label="Cancel" onClick={close}>
                <X />
              </Button>
            </>
          }
        />
      )}
    </div>
  )
}

export function Rating({
  label,
  name,
  max = 5,
  required,
  size,
  disabled,
  ...binding
}: Control & Binding<number> & { max?: number; required?: boolean }) {
  const id = useId()
  const [value, change] = useBinding(binding, 0)
  return (
    <fieldset className="am-af" data-size={size} disabled={disabled}>
      <legend>
        <small>{label}</small>
      </legend>
      <div className="am-af-stars" role="radiogroup" aria-label={label}>
        {Array.from({ length: max }, (_, i) => (
          <Button
            key={i}
            kind="icon"
            data-lit={i < value}
            aria-label={i + 1 + " of " + max}
            aria-pressed={i + 1 <= value}
            aria-checked={i + 1 === value}
            role="radio"
            disabled={disabled}
            onClick={() => change(i + 1)}
          >
            <Star fill={i < value ? "currentColor" : "none"} />
          </Button>
        ))}
        {name && (
          <input
            name={name ?? id}
            type="hidden"
            value={value || ""}
            disabled={disabled}
          />
        )}
        <output>
          {value} / {max}
        </output>
      </div>
    </fieldset>
  )
}
