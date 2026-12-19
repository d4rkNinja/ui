"use client"

import { useRef, useState, type ReactNode } from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"

import { Button, Directory, Entry, Tick } from "./controls"
import { DayPickerField } from "./data"

export type FilterState = { query: string; values: Record<string, string[]> }
export const emptyFilters: FilterState = { query: "", values: {} }
type FieldBase = { id: string; label: string }
export type FilterField<T> = FieldBase &
  (
    | {
        type: "number"
        value: (item: T) => number | undefined
      }
    | { type: "date" | "text"; value: (item: T) => string | undefined }
    | { type: "boolean"; value: (item: T) => boolean | undefined }
    | {
        type: "select" | "multi"
        options: readonly string[]
        value: (item: T) => string | undefined
      }
    | {
        type: "custom"
        render: (values: string[], set: (values: string[]) => void) => ReactNode
        matches: (item: T, values: string[]) => boolean
        describe?: (values: string[]) => string
      }
  )

function invalidRange(type: string, [low, high]: string[]) {
  return (
    !!low &&
    !!high &&
    (type === "date"
      ? low > high
      : type === "number" && Number(low) > Number(high))
  )
}

/** Date values are ISO calendar days. Both ends are inclusive and either may be omitted. */
export function filterItems<T>(
  items: readonly T[],
  fields: readonly FilterField<T>[],
  state: FilterState,
  searchText: (item: T) => string
) {
  const words = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return items.filter((item) => {
    const text = searchText(item).toLowerCase()
    if (!words.every((word) => text.includes(word))) return false
    return fields.every((field) => {
      const values = state.values[field.id]
      if (!Array.isArray(values) || !values.some(Boolean)) return true
      if (field.type === "custom") return field.matches(item, values)
      const actual = field.value(item)
      if (actual === undefined) return false
      const [low, high] = values
      if (field.type === "number")
        return (
          (!low || Number(actual) >= Number(low)) &&
          (!high || Number(actual) <= Number(high))
        )
      if (field.type === "date")
        return (
          (!low || String(actual) >= low) && (!high || String(actual) <= high)
        )
      if (field.type === "text")
        return String(actual).toLowerCase().includes(low.trim().toLowerCase())
      return values.includes(String(actual))
    })
  })
}
function description<T>(field: FilterField<T>, values: string[]) {
  const [from, to] = values
  if (field.type === "custom" && field.describe) return field.describe(values)
  if (field.type === "number" || field.type === "date")
    return from && to ? from + " – " + to : from ? "≥ " + from : "≤ " + to
  if (field.type === "boolean") return from === "true" ? "Yes" : "No"
  return values.join(", ")
}

export function FilterBar<T>({
  fields,
  value,
  onChange,
  label = "Search",
  count,
}: {
  fields: readonly FilterField<T>[]
  value: FilterState
  onChange: (next: FilterState) => void
  label?: string
  count?: number
}) {
  const [editing, edit] = useState<string>()
  const trigger = useRef<HTMLButtonElement>(null)
  const field = fields.find((f) => f.id === editing)
  const active = fields.filter(
    (f) => Array.isArray(value.values[f.id]) && value.values[f.id].some(Boolean)
  )
  function update(id: string, values: string[]) {
    const next = { ...value.values }
    if (values.some(Boolean)) next[id] = values
    else delete next[id]
    onChange({ ...value, values: next })
  }
  function close() {
    edit(undefined)
    trigger.current?.focus()
  }
  function editor(f: FilterField<T>) {
    const values = Array.isArray(value.values[f.id]) ? value.values[f.id] : []
    const set = (next: string[]) => update(f.id, next)
    if (f.type === "custom") return f.render(values, set)
    if (f.type === "date") {
      return (
        <>
          {["From", "To"].map((name, i) => (
            <DayPickerField
              key={name}
              label={name}
              size="small"
              value={values[i] ?? ""}
              onChange={(iso) =>
                set(i ? [values[0] ?? "", iso] : [iso, values[1] ?? ""])
              }
            />
          ))}
          {invalidRange(f.type, values) && (
            <small role="alert">End date must be on or after start date.</small>
          )}
        </>
      )
    }
    if (f.type === "number") {
      return (
        <>
          {["Minimum", "Maximum"].map((name, i) => (
            <Entry
              key={name}
              label={name}
              type="number"
              step="any"
              size="small"
              value={values[i] ?? ""}
              onChange={(e) =>
                set(
                  i
                    ? [values[0] ?? "", e.target.value]
                    : [e.target.value, values[1] ?? ""]
                )
              }
            />
          ))}
          {invalidRange(f.type, values) && (
            <small role="alert">Maximum must be at least the minimum.</small>
          )}
        </>
      )
    }
    if (f.type === "multi")
      return (
        <div className="am-facet-options" role="group" aria-label={f.label}>
          {f.options.map((option) => (
            <label key={option}>
              <Tick
                aria-label={option}
                checked={values.includes(option)}
                onCheckedChange={(yes) =>
                  set(
                    yes
                      ? [...values, option]
                      : values.filter((v) => v !== option)
                  )
                }
              />
              {option}
            </label>
          ))}
        </div>
      )
    if (f.type === "select" || f.type === "boolean")
      return (
        <Directory
          size="small"
          label={f.label}
          items={[
            "Any",
            ...(f.type === "boolean"
              ? ["Yes", "No"]
              : (f.options as readonly string[])),
          ]}
          value={
            values[0] === "true"
              ? "Yes"
              : values[0] === "false"
                ? "No"
                : (values[0] ?? "Any")
          }
          onValueChange={(v) =>
            set([
              v === "Yes"
                ? "true"
                : v === "No"
                  ? "false"
                  : v === "Any"
                    ? ""
                    : v,
            ])
          }
        />
      )
    return (
      <Entry
        label="Contains"
        size="small"
        value={values[0] ?? ""}
        onChange={(e) => set([e.target.value])}
      />
    )
  }
  return (
    <div
      className="am-facets"
      role="search"
      aria-label={label}
      onKeyDown={(e) => {
        if (field && e.key === "Escape") {
          e.stopPropagation()
          e.preventDefault()
          close()
        }
      }}
    >
      <div className="am-data-line">
        <Entry
          label={label}
          size="small"
          leading={<Search />}
          type="search"
          value={value.query}
          onChange={(e) => onChange({ ...value, query: e.target.value })}
        />
        {!!fields.length && (
          <Button
            ref={trigger}
            size="small"
            kind="quiet"
            aria-expanded={!!field}
            onClick={() => edit(field ? undefined : fields[0].id)}
          >
            <SlidersHorizontal />
            Filters{active.length ? " (" + active.length + ")" : ""}
          </Button>
        )}
        {count !== undefined && (
          <small role="status">
            {count} {count === 1 ? "result" : "results"}
          </small>
        )}
        {(active.length > 0 || value.query) && (
          <Button
            size="small"
            kind="text"
            onClick={() => onChange(emptyFilters)}
          >
            Clear all
          </Button>
        )}
      </div>
      {field && (
        <div className="am-facet-editor am-data-line">
          <Directory
            label="Filter by"
            size="small"
            items={fields.map((f) => f.label)}
            value={field.label}
            onValueChange={(label) => {
              const next = fields.find((f) => f.label === label)
              if (next) edit(next.id)
            }}
          />
          <div key={field.id} className="am-facet-values am-data-line">
            {editor(field)}
          </div>
          <Button size="small" kind="quiet" onClick={close}>
            Done
          </Button>
        </div>
      )}
      {!!active.length && (
        <div className="am-facet-chips">
          {active.map((f) => (
            <div key={f.id}>
              <button type="button" onClick={() => edit(f.id)}>
                {f.label} · {description(f, value.values[f.id])}
              </button>
              <Button
                kind="icon"
                size="small"
                aria-label={"Remove " + f.label}
                onClick={() => update(f.id, [])}
              >
                <X />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
