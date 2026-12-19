"use client"

import {
  Fragment,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Folder,
  FolderOpen,
  Plus,
  Search,
  X,
} from "lucide-react"

import { Button, Entry, Tick } from "./controls"
import { NativeSelect } from "./forms"
import { EmptyState } from "./interactions"
import { useReorderMotion } from "./motion"

type Option = { id: string; label: string }
const operators = {
  contains: "Contains",
  equals: "Equals",
  excludes: "Excludes",
  gt: "Greater than",
  lt: "Less than",
}
export type FilterRule = {
  field: string
  op: keyof typeof operators
  value: string
}
export function matchesFilter(value: unknown, rule: FilterRule) {
  const term = rule.value.trim().toLowerCase()
  if (!term) return true
  const text = String(value ?? "").toLowerCase()
  switch (rule.op) {
    case "contains":
      return text.includes(term)
    case "excludes":
      return !text.includes(term)
    case "equals":
      return text === term
    case "gt":
      return !!text && Number(text) > Number(term)
    case "lt":
      return !!text && Number(text) < Number(term)
  }
}

export function FilterBuilder({
  fields,
  rules,
  onChange,
}: {
  fields: readonly Option[]
  rules: readonly FilterRule[]
  onChange: (rules: FilterRule[]) => void
}) {
  return (
    <div className="am-stack">
      {rules.map((rule, i) => {
        const update = (patch: Partial<FilterRule>) =>
          onChange(rules.map((r, j) => (i === j ? { ...r, ...patch } : r)))
        return (
          <div className="am-data-line" key={i}>
            <NativeSelect
              label={i ? "And" : "Where"}
              value={rule.field}
              onChange={(e) => update({ field: e.target.value })}
            >
              {fields.map((f) => (
                <option value={f.id} key={f.id}>
                  {f.label}
                </option>
              ))}
            </NativeSelect>
            <NativeSelect
              label="Condition"
              value={rule.op}
              onChange={(e) =>
                update({ op: e.target.value as FilterRule["op"] })
              }
            >
              {Object.entries(operators).map(([id, label]) => (
                <option value={id} key={id}>
                  {label}
                </option>
              ))}
            </NativeSelect>
            <Entry
              label="Value"
              value={rule.value}
              onChange={(e) => update({ value: e.target.value })}
            />
            <Button
              kind="icon"
              aria-label={"Remove rule " + (i + 1)}
              onClick={() => onChange(rules.filter((_, j) => i !== j))}
            >
              <X />
            </Button>
          </div>
        )
      })}
      <div className="am-data-line">
        <Button
          kind="quiet"
          disabled={!fields.length}
          onClick={() =>
            onChange([
              ...rules,
              { field: fields[0].id, op: "contains", value: "" },
            ])
          }
        >
          <Plus />
          Condition
        </Button>
        {!!rules.length && (
          <Button kind="text" onClick={() => onChange([])}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  )
}

export function SearchToolbar({
  query,
  onQueryChange,
  fields,
  rules,
  onRulesChange,
  children,
}: {
  query: string
  onQueryChange: (query: string) => void
  fields: readonly Option[]
  rules: readonly FilterRule[]
  onRulesChange: (rules: FilterRule[]) => void
  children?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="am-stack">
      <div className="am-data-line">
        <Entry
          label="Search"
          type="search"
          leading={<Search />}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Find records"
        />
        <Button
          kind="quiet"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Filter{rules.length ? " · " + rules.length : ""}
        </Button>
        {children}
      </div>
      {open && (
        <FilterBuilder fields={fields} rules={rules} onChange={onRulesChange} />
      )}
    </div>
  )
}

export type DataColumn<T> = Option & {
  value: (record: T) => string | number
  render?: (record: T) => ReactNode
  /** Higher priority fields stay visible on narrower screens. */
  priority?: number
  /** Initial width in em. */
  width?: number
  mobile?: "summary" | "details"
  /** Secondary in the tablet (compact) tier even when the column budget fits. */
  hideTablet?: boolean
  mobileRender?: (record: T) => ReactNode
}
export type DataTableProps<T> = {
  label: string
  columns: readonly DataColumn<T>[]
  rows: readonly T[]
  /** Stable and unique across all levels. */
  rowId: (row: T) => string
  primary?: string
  pageSize?: number
  pageSizes?: readonly number[]
  bulkActions?: (ids: readonly string[], clear: () => void) => ReactNode
  /** Group filtered root records before paging. Each page contains whole groups. */
  groupBy?: (row: T) => string
  groupSummary?: (rows: readonly T[]) => ReactNode
  defaultExpanded?: readonly string[]
  mode?: "auto" | "scroll" | "cards"
  /** Container width in em below which the tablet (compact) tier engages. Defaults to 64. */
  compactBelow?: number
  actions?: (row: T) => ReactNode
  details?: (row: T) => ReactNode
  childrenOf?: (row: T) => readonly T[] | undefined
  selected?: readonly string[]
  onSelectionChange?: (ids: string[]) => void
}
type Branch<T> = { id: string; row: T; children: Branch<T>[] }
function useMeasure() {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, em: 1 })
  useEffect(() => {
    const node = ref.current!
    const observer = new ResizeObserver(([entry]) =>
      setSize({
        width: entry.contentRect.width,
        em: parseFloat(getComputedStyle(node).fontSize),
      })
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return { ref, ...size }
}
function toggle(ids: readonly string[], id: string) {
  return ids.includes(id) ? ids.filter((v) => v !== id) : [...ids, id]
}
export function DataTable<T>({
  rows,
  columns,
  label,
  rowId,
  pageSize = 10,
  pageSizes,
  bulkActions,
  groupBy,
  groupSummary,
  defaultExpanded = [],
  primary,
  actions,
  details,
  childrenOf,
  selected,
  onSelectionChange,
  mode = "auto",
  compactBelow: rawCompactBelow = 64,
}: DataTableProps<T>) {
  const { ref, width, em } = useMeasure()
  const captureRows = useReorderMotion(
    ref,
    ":scope > .am-record-window > table > tbody > tr[data-motion-id], :scope > .am-record-window > .am-data-cards > [data-motion-id]"
  )
  const [query, search] = useState("")
  const [rules, filter] = useState<FilterRule[]>([])
  const [sort, order] = useState({ id: "", desc: false })
  const [hidden, hide] = useState<string[]>([])
  const [config, configure] = useState(false)
  const [local, select] = useState<string[]>([])
  const [open, expand] = useState<string[]>(() => [...defaultExpanded])
  const [folded, fold] = useState<string[]>([])
  const [perPage, setPerPage] = useState<number>()
  const [closedMatches, collapseMatch] = useState<string[]>([])
  const [widths, resize] = useState<Record<string, number>>({})
  const [page, go] = useState(0)
  const drag = useRef({ x: 0, width: 0 })
  const selection = selected ?? local
  function update(ids: string[]) {
    select(ids)
    onSelectionChange?.(ids)
  }
  const key = columns.find((c) => c.id === primary) ?? columns[0]
  const visible = columns.filter((c) => c === key || !hidden.includes(c.id))
  const columnSize = (c: DataColumn<T>) =>
    Math.max(7, widths[c.id] ?? c.width ?? 10)
  const available = width / em
  const cards = mode === "cards" || (mode === "auto" && available < 38)
  const compactBelow = Math.max(39, rawCompactBelow || 64)
  // Tablet tier: below compactBelow, hideTablet columns are always secondary.
  const tablet =
    !cards && mode === "auto" && width > 0 && available < compactBelow
  // Reserve space for selection, disclosure and the contextual action.
  const overhead = 8 + (actions ? 9 : 0)
  let budget = available - overhead - (key ? columnSize(key) : 0)
  const kept = new Set([key])
  for (const c of visible
    .slice()
    .sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0))) {
    if (
      c !== key &&
      !(tablet && c.hideTablet && c !== key) &&
      (mode === "scroll" || budget >= columnSize(c))
    ) {
      kept.add(c)
      budget -= columnSize(c)
    }
  }
  const shown = [
    key,
    ...visible.filter(
      (c) => c !== key && (cards ? c.mobile !== "details" : kept.has(c))
    ),
  ]
  const secondary = visible.filter((c) => !shown.includes(c))
  const layout: "table" | "compact" | "cards" = cards
    ? "cards"
    : mode === "scroll" || (!tablet && !secondary.length)
      ? "table"
      : "compact"
  // Below compactBelow the tablet tier engages even when every column fits.
  const sorted = visible.find((c) => c.id === sort.id)
  function changeSort(id: string) {
    order({ id, desc: id === sort.id && !sort.desc })
    go(0)
  }
  const records = useMemo(() => {
    const sortColumn = columns.find(
      (c) => c.id === sort.id && !hidden.includes(c.id)
    )
    const term = query.toLowerCase().trim()
    const build = (items: readonly T[], includeAll = false): Branch<T>[] => {
      const result: Branch<T>[] = []
      for (const row of items) {
        const match =
          includeAll ||
          ((!term ||
            columns.some((c) =>
              String(c.value(row)).toLowerCase().includes(term)
            )) &&
            rules.every((rule) => {
              const field = columns.find((c) => c.id === rule.field)
              return !field || matchesFilter(field.value(row), rule)
            }))
        const children = childrenOf ? build(childrenOf(row) ?? [], match) : []
        if (match || children.length)
          result.push({ row, id: rowId(row), children })
      }
      if (sortColumn)
        result.sort((a, b) => {
          const x = sortColumn.value(a.row),
            y = sortColumn.value(b.row)
          return (
            (sort.desc ? -1 : 1) *
            (typeof x === "number" && typeof y === "number"
              ? x - y
              : String(x).localeCompare(String(y), undefined, {
                  numeric: true,
                }))
          )
        })
      return result
    }
    return build(rows)
  }, [rows, columns, rowId, query, rules, childrenOf, hidden, sort])
  if (!key) return <p role="status">No columns configured</p>
  const sizes = [...new Set([pageSize, ...(pageSizes ?? [])])].filter(
    (n) => Number.isInteger(n) && n > 0
  )
  const limit =
    perPage && sizes.includes(perPage)
      ? perPage
      : Math.max(1, Math.floor(pageSize) || 1)
  const groups = new Map<string, Branch<T>[]>()
  if (groupBy)
    for (const node of records) {
      const key = groupBy(node.row)
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key)!.push(node)
    }
  const count = Math.max(
    1,
    Math.ceil((groupBy ? groups.size : records.length) / limit)
  )
  const current = Math.min(page, count - 1)
  const totalWidth = shown.reduce((n, c) => n + columnSize(c), overhead)
  const searching = !!query.trim() || rules.some((r) => !!r.value.trim())
  const isOpen = (id: string, branch: boolean) =>
    searching && branch ? !closedMatches.includes(id) : open.includes(id)
  const displayed: Array<Branch<T> & { depth: number }> = []
  function visit(nodes: Branch<T>[], depth: number) {
    for (const node of nodes) {
      displayed.push({ ...node, depth })
      if (node.children.length && isOpen(node.id, true))
        visit(node.children, depth + 1)
    }
  }
  const start = current * limit
  const sections = groupBy
    ? [...groups].slice(start, start + limit).map(([name, items]) => {
        const at = displayed.length
        if (!folded.includes(name)) visit(items, 0)
        return { name, items, rows: displayed.slice(at) }
      })
    : []
  if (!groupBy) visit(records.slice(start, start + limit), 0)
  const branches: string[] = []
  function collect(nodes: Branch<T>[]) {
    for (const node of nodes)
      if (node.children.length) {
        branches.push(node.id)
        collect(node.children)
      }
  }
  if (childrenOf) collect(records)
  const expandedAll = branches.every((id) => isOpen(id, true))
  function content() {
    if (!groupBy) return displayed.map(record)
    return sections.map(({ name, items, rows }) => {
      const heading = (
        <button
          type="button"
          className="am-section-toggle"
          aria-expanded={!folded.includes(name)}
          onClick={(e) => {
            if (e.detail) captureRows()
            fold(toggle(folded, name))
          }}
        >
          <ChevronRight />
          <strong>{name}</strong>
          <small>{items.length}</small>
          <span>{groupSummary?.(items.map((item) => item.row))}</span>
        </button>
      )
      return (
        <Fragment key={name}>
          {cards ? (
            <div
              className="am-section-heading"
              data-motion-id={"group:" + name}
            >
              {heading}
            </div>
          ) : (
            <tr data-motion-id={"group:" + name}>
              <th colSpan={shown.length + 1 + Number(!!actions)}>{heading}</th>
            </tr>
          )}
          {rows.map(record)}
        </Fragment>
      )
    })
  }
  const ids = displayed.map((n) => n.id)
  const checked = ids.filter((id) => selection.includes(id)).length
  const all = (
    <Tick
      aria-label="Select visible rows"
      disabled={!ids.length}
      checked={
        checked === 0 ? false : checked === ids.length ? true : "indeterminate"
      }
      onCheckedChange={(yes) =>
        update(
          yes
            ? [...new Set([...selection, ...ids])]
            : selection.filter((id) => !ids.includes(id))
        )
      }
    />
  )
  function setWidth(id: string, w: number) {
    resize((old) => ({ ...old, [id]: Math.max(7, Math.min(60, w)) }))
  }
  function heading(c: DataColumn<T>) {
    return (
      <th
        key={c.id}
        scope="col"
        aria-sort={
          sorted === c ? (sort.desc ? "descending" : "ascending") : "none"
        }
      >
        <button
          type="button"
          onClick={(event) => {
            if (event.detail) captureRows()
            changeSort(c.id)
          }}
        >
          {c.label}
          {sorted === c && (sort.desc ? <ArrowDown /> : <ArrowUp />)}
        </button>
        <span
          tabIndex={0}
          role="separator"
          aria-label={"Resize " + c.label}
          aria-orientation="vertical"
          aria-valuemin={7}
          aria-valuemax={60}
          aria-valuenow={columnSize(c)}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, width: columnSize(c) }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              setWidth(
                c.id,
                drag.current.width + (e.clientX - drag.current.x) / em
              )
          }}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault()
              setWidth(c.id, columnSize(c) + (e.key === "ArrowRight" ? 1 : -1))
            }
          }}
        />
      </th>
    )
  }
  function record({ id, row, children, depth }: (typeof displayed)[number]) {
    const name = String(key.value(row))
    const cell = (c: DataColumn<T>) =>
      cards && c.mobileRender
        ? c.mobileRender(row)
        : c.render
          ? c.render(row)
          : c.value(row)
    const metadata = (cols: DataColumn<T>[]) =>
      cols.length > 0 && (
        <DescriptionList
          items={cols.map((c) => ({ label: c.label, value: cell(c) }))}
        />
      )
    const check = (
      <Tick
        aria-label={"Select " + name}
        checked={selection.includes(id)}
        onCheckedChange={() => update(toggle(selection, id))}
      />
    )
    const expandable = !!(children.length || details || secondary.length)
    const expanded = expandable && isOpen(id, !!children.length)
    const disclosure = expandable && (
      <Button
        kind="icon"
        aria-label={"Details for " + name}
        aria-expanded={expanded}
        onClick={(e) => {
          if (e.detail) captureRows()
          if (searching && children.length)
            collapseMatch(toggle(closedMatches, id))
          else expand(toggle(open, id))
        }}
      >
        <ChevronRight />
      </Button>
    )
    const extra =
      expanded && (secondary.length || details) ? (
        <div className="am-stack am-record-detail">
          {metadata(secondary)}
          {details?.(row)}
        </div>
      ) : null
    const title = (
      <div
        className="am-data-name"
        style={{
          paddingInlineStart:
            "calc(" + Math.min(depth, 3) + " * var(--tree-indent))",
        }}
      >
        {disclosure}
        {children.length > 0 &&
          (expanded ? (
            <FolderOpen aria-hidden="true" />
          ) : (
            <Folder aria-hidden="true" />
          ))}
        <strong>{cell(key)}</strong>
        {children.length > 0 && <small>({children.length})</small>}
      </div>
    )
    if (cards)
      return (
        <article
          data-depth={childrenOf ? depth : undefined}
          data-motion-id={"row:" + id}
          key={id}
          aria-label={name}
          data-checked={selection.includes(id)}
        >
          <div className="am-data-line">
            {check}
            {title}
            {actions?.(row)}
          </div>
          {metadata(shown.slice(1))}
          {extra}
        </article>
      )
    return (
      <Fragment key={id}>
        <tr
          data-depth={childrenOf ? depth : undefined}
          data-motion-id={"row:" + id}
          data-checked={selection.includes(id)}
        >
          <td>{check}</td>
          <th scope="row">{title}</th>
          {shown.slice(1).map((c) => (
            <td key={c.id}>{cell(c)}</td>
          ))}
          {actions && <td>{actions(row)}</td>}
        </tr>
        {extra && (
          <tr data-motion-id={"detail:" + id}>
            <td colSpan={shown.length + 1 + (actions ? 1 : 0)}>{extra}</td>
          </tr>
        )}
      </Fragment>
    )
  }
  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      className="am-stack am-records"
      data-layout={layout}
    >
      <SearchToolbar
        fields={columns}
        query={query}
        onQueryChange={(q) => {
          fold([])
          search(q)
          collapseMatch([])
          go(0)
        }}
        rules={rules}
        onRulesChange={(r) => {
          fold([])
          filter(r)
          collapseMatch([])
          go(0)
        }}
      >
        {layout !== "table" && (
          <NativeSelect
            label="Sort by"
            value={sorted?.id ?? ""}
            onChange={(e) => {
              if (!e.target.matches(":focus-visible")) captureRows()
              changeSort(e.target.value)
            }}
          >
            <option value="">Original</option>
            {visible.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </NativeSelect>
        )}
        {layout !== "table" && sorted && (
          <Button
            kind="icon"
            aria-label="Reverse sort"
            onClick={(e) => {
              if (e.detail) captureRows()
              changeSort(sorted.id)
            }}
          >
            {sort.desc ? <ArrowDown /> : <ArrowUp />}
          </Button>
        )}
        <Button
          kind="icon"
          aria-label="Columns"
          aria-expanded={config}
          onClick={() => configure(!config)}
        >
          <Columns3 />
        </Button>
        {branches.length > 0 && (
          <Button
            kind="quiet"
            onClick={(e) => {
              if (e.detail) captureRows()
              if (searching) collapseMatch(expandedAll ? branches : [])
              else
                expand(
                  expandedAll
                    ? open.filter((id) => !branches.includes(id))
                    : [...new Set([...open, ...branches])]
                )
            }}
          >
            {expandedAll ? "Collapse all" : "Expand all"}
          </Button>
        )}
      </SearchToolbar>
      {selection.length > 0 && (
        <div className="am-data-line am-selection-bar">
          <small>{selection.length} selected</small>
          {bulkActions?.(selection, () => update([]))}
          <Button kind="text" onClick={() => update([])}>
            Clear selection
          </Button>
        </div>
      )}
      {config && (
        <div className="am-data-line am-column-settings">
          {columns.map((c) => (
            <label key={c.id}>
              <Tick
                disabled={c === key}
                checked={visible.includes(c)}
                onCheckedChange={() => {
                  hide(toggle(hidden, c.id))
                  if (sorted === c) changeSort("")
                }}
              />
              {c.label}
            </label>
          ))}
          <Button
            kind="text"
            onClick={() => {
              hide([])
              resize({})
            }}
          >
            Reset columns
          </Button>
        </div>
      )}
      <div className="am-record-window" key={current}>
        {cards ? (
          <>
            <label className="am-data-select">
              {all}
              <small>Select visible</small>
            </label>
            <div className="am-data-cards">{content()}</div>
          </>
        ) : (
          <table
            aria-label={label}
            style={{
              minWidth: mode === "scroll" ? totalWidth + "em" : undefined,
            }}
          >
            <colgroup>
              <col style={{ width: "3em" }} />
              {shown.map((c) => (
                <col
                  key={c.id}
                  style={{
                    // Mixed percentage and length calculations on <col> are
                    // treated as auto by fixed-layout tables in Chromium.
                    width:
                      columnSize(c) *
                        Math.max(
                          1,
                          (available - overhead) / (totalWidth - overhead)
                        ) +
                      "em",
                  }}
                />
              ))}
              {actions && <col style={{ width: "8em" }} />}
            </colgroup>
            <thead>
              <tr>
                <th>{all}</th>
                {shown.map(heading)}
                {actions && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>{content()}</tbody>
          </table>
        )}
        {!records.length &&
          (query || rules.length ? (
            <EmptyState
              kind="search"
              title="No matching records"
              description="Clear the search and filters to see all records."
              action={
                <Button
                  kind="quiet"
                  onClick={() => {
                    search("")
                    filter([])
                    collapseMatch([])
                    go(0)
                    ref.current
                      ?.querySelector<HTMLInputElement>('input[type="search"]')
                      ?.focus()
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <EmptyState
              title="No records yet"
              description="New records will appear here."
            />
          ))}
      </div>
      <div className="am-data-line">
        <small role="status">
          {records.length} records / {selection.length} selected
        </small>
        <div className="am-data-line">
          {sizes.length > 1 && (
            <NativeSelect
              label={groupBy ? "Groups per page" : "Rows per page"}
              value={limit}
              onChange={(e) => {
                setPerPage(Number(e.target.value))
                go(0)
              }}
            >
              {sizes.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </NativeSelect>
          )}
          <Button
            kind="icon"
            aria-label="Previous page"
            disabled={!current}
            onClick={() => go(current - 1)}
          >
            <ChevronLeft />
          </Button>
          <small>
            {current + 1} / {count}
          </small>
          <Button
            kind="icon"
            aria-label="Next page"
            disabled={current + 1 === count}
            onClick={() => go(current + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function GroupedTable<T>(
  props: DataTableProps<T> & Required<Pick<DataTableProps<T>, "groupBy">>
) {
  return <DataTable {...props} />
}

export function TreeTable<T>(
  props: DataTableProps<T> & Required<Pick<DataTableProps<T>, "childrenOf">>
) {
  return <DataTable {...props} />
}

export type TreeNode = {
  id: string
  label: string
  children?: readonly TreeNode[]
}
export function TreeView({
  nodes,
  label,
  value,
  onSelect,
  defaultExpanded = [],
}: {
  nodes: readonly TreeNode[]
  label: string
  value?: string
  onSelect?: (id: string) => void
  defaultExpanded?: string[]
}) {
  const [open, expand] = useState(defaultExpanded)
  const [local, choose] = useState("")
  const [active, activate] = useState("")
  const selected = value ?? local
  const refs = useRef(new Map<string, HTMLLIElement>())
  const items: Array<{ node: TreeNode; level: number; parent?: string }> = []
  function walk(list: readonly TreeNode[], level = 1, parent?: string) {
    for (const node of list) {
      items.push({ node, level, parent })
      if (node.children && open.includes(node.id))
        walk(node.children, level + 1, node.id)
    }
  }
  walk(nodes)
  const focusId =
    [active, selected].find((id) => items.some((i) => i.node.id === id)) ??
    nodes[0]?.id
  return (
    <ul className="am-data-tree" role="tree" aria-label={label}>
      {items.map(({ node, level, parent }, i) => {
        const { id, label, children } = node
        const expanded = open.includes(id)
        const branch = !!children?.length
        function pick() {
          choose(id)
          onSelect?.(id)
        }
        function focus(target?: string) {
          if (target) refs.current.get(target)?.focus()
        }
        const siblings = parent
          ? (items.find((i) => i.node.id === parent)?.node.children ?? [])
          : nodes
        return (
          <li
            role="treeitem"
            aria-level={level}
            aria-posinset={siblings.indexOf(node) + 1}
            aria-setsize={siblings.length}
            aria-selected={selected === id}
            aria-expanded={branch ? expanded : undefined}
            key={id}
            tabIndex={focusId === id ? 0 : -1}
            ref={(el) => {
              if (el) refs.current.set(id, el)
              else refs.current.delete(id)
            }}
            style={{
              paddingInlineStart:
                "calc(" + Math.min(level, 6) + " * var(--tree-indent))",
            }}
            onFocus={() => activate(id)}
            onClick={() => {
              focus(id)
              pick()
              if (branch) expand(toggle(open, id))
            }}
            onKeyDown={(e) => {
              switch (e.key) {
                case "ArrowDown":
                  focus(items[i + 1]?.node.id)
                  break
                case "ArrowUp":
                  focus(items[i - 1]?.node.id)
                  break
                case "Home":
                  focus(nodes[0]?.id)
                  break
                case "End":
                  focus(items.at(-1)?.node.id)
                  break
                case "ArrowRight":
                  if (branch) {
                    if (expanded) focus(children[0].id)
                    else expand(toggle(open, id))
                  }
                  break
                case "ArrowLeft":
                  if (expanded) expand(toggle(open, id))
                  else focus(parent)
                  break
                case "Enter":
                case " ":
                  pick()
                  break
                default:
                  return
              }
              e.preventDefault()
            }}
          >
            {branch ? <ChevronRight /> : <span aria-hidden>·</span>}
            {label}
          </li>
        )
      })}
    </ul>
  )
}

export function VirtualizedList<T>({
  items,
  rowKey,
  render,
  label,
  visibleRows = 7,
  overscan = 3,
}: {
  items: readonly T[]
  rowKey: (item: T) => string
  render: (item: T, index: number) => ReactNode
  label: string
  visibleRows?: number
  overscan?: number
}) {
  const [offset, scroll] = useState(0)
  const [height, measure] = useState(0)
  const ruler = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const resize = new ResizeObserver(([entry]) =>
      measure(entry.contentRect.height)
    )
    resize.observe(ruler.current!)
    return () => resize.disconnect()
  }, [])
  const count = Math.max(1, Math.floor(visibleRows))
  const index = height
    ? Math.min(Math.floor(offset / height), Math.max(0, items.length - count))
    : 0
  const start = Math.max(0, index - overscan)
  const end = index + count + overscan
  return (
    <div
      className="am-data-list"
      tabIndex={0}
      role="list"
      aria-label={label}
      onScroll={(e) => scroll(e.currentTarget.scrollTop)}
      style={{ maxHeight: "calc(" + count + " * var(--control-height))" }}
    >
      <div ref={ruler} aria-hidden />
      <div
        role="presentation"
        style={{
          height: "calc(" + items.length + " * var(--control-height))",
          paddingTop: "calc(" + start + " * var(--control-height))",
        }}
      >
        {items.slice(start, end).map((item, i) => (
          <div
            role="listitem"
            aria-posinset={start + i + 1}
            aria-setsize={items.length}
            key={rowKey(item)}
          >
            {render(item, start + i)}
          </div>
        ))}
      </div>
    </div>
  )
}

export type HistoryEvent = {
  id: string
  title: ReactNode
  time: string
  description?: ReactNode
  action?: ReactNode
  marker?: ReactNode
}
export function Timeline({
  events,
  label = "Event history",
}: {
  events: readonly HistoryEvent[]
  label?: string
}) {
  return (
    <ol className="am-event-log" aria-label={label}>
      {events.map((event) => (
        <li key={event.id}>
          <small>
            <time dateTime={event.time}>{event.time}</time>
          </small>
          <div>
            <strong>{event.title}</strong>
            {event.description && <div>{event.description}</div>}
          </div>
          {event.action}
        </li>
      ))}
    </ol>
  )
}
export function ActivityFeed({
  events,
  label = "Activity",
  limit = 5,
}: {
  events: readonly HistoryEvent[]
  label?: string
  limit?: number
}) {
  const [extra, more] = useState(0)
  const step = Math.max(1, limit)
  return (
    <div className="am-stack">
      <ol className="am-activity-log" aria-label={label} aria-live="polite">
        {events.slice(0, step + extra).map((event) => (
          <li key={event.id}>
            <span>{event.marker ?? "●"}</span>
            <div>
              <small>
                <time dateTime={event.time}>{event.time}</time>
              </small>
              <div>{event.title}</div>
              {event.description}
            </div>
            {event.action}
          </li>
        ))}
      </ol>
      {events.length > step + extra && (
        <Button kind="quiet" onClick={() => more(extra + step)}>
          Show earlier activity
        </Button>
      )}
    </div>
  )
}

type Pair = { label: string; value: ReactNode }
export function DescriptionList({ items }: { items: readonly Pair[] }) {
  return (
    <dl className="am-data-pairs">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt>
            <small>{label}</small>
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
export function KeyValuePanel({
  title,
  items,
  actions,
}: {
  title: string
  items: readonly Pair[]
  actions?: ReactNode
}) {
  return (
    <section className="am-data-panel am-stack">
      <div className="am-data-line">
        <strong>{title}</strong>
        {actions}
      </div>
      <hr />
      <DescriptionList items={items} />
    </section>
  )
}

export type InspectorField = Option & {
  options?: readonly string[]
  readOnly?: boolean
}
export function PropertyInspector({
  fields,
  value,
  onChange,
}: {
  fields: readonly InspectorField[]
  value: Record<string, string | boolean | number>
  onChange: (next: Record<string, string | boolean | number>) => void
}) {
  return (
    <div className="am-stack am-inspect">
      {fields.map((field) => {
        const v = value[field.id]
        function set(next: string | number | boolean) {
          onChange({ ...value, [field.id]: next })
        }
        if (field.readOnly)
          return (
            <DescriptionList
              key={field.id}
              items={[{ label: field.label, value: String(v) }]}
            />
          )
        if (typeof v === "boolean")
          return (
            <label key={field.id}>
              <Tick
                checked={v}
                onCheckedChange={(checked) => set(checked === true)}
              />
              {field.label}
            </label>
          )
        if (field.options)
          return (
            <NativeSelect
              key={field.id}
              label={field.label}
              value={v}
              onChange={(e) => set(e.target.value)}
            >
              {field.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </NativeSelect>
          )
        return (
          <Entry
            key={field.id}
            type={typeof v === "number" ? "number" : "text"}
            value={v}
            label={field.label}
            onChange={(e) =>
              set(
                typeof v === "number" ? Number(e.target.value) : e.target.value
              )
            }
          />
        )
      })}
    </div>
  )
}

export function ComparisonTable<T>({
  items,
  fields,
  name,
  label,
}: {
  items: readonly T[]
  fields: readonly DataColumn<T>[]
  name: (item: T) => string
  label: string
}) {
  const { ref, width, em } = useMeasure()
  const [difference, setDifference] = useState(false)
  const visible = fields.filter(
    (f) => !difference || new Set(items.map((item) => f.value(item))).size > 1
  )
  const cell = (item: T, f: DataColumn<T>) =>
    f.render ? f.render(item) : f.value(item)
  return (
    <div ref={ref} className="am-stack am-data-compare">
      <label>
        <Tick
          checked={difference}
          onCheckedChange={(v) => setDifference(v === true)}
        />
        Differences only
      </label>
      {!visible.length ? (
        <p role="status">No differences</p>
      ) : width / em < 9 * (items.length + 1) ? (
        <div role="group" aria-label={label}>
          {visible.map((f) => (
            <KeyValuePanel
              title={f.label}
              key={f.id}
              items={items.map((item) => ({
                label: name(item),
                value: cell(item, f),
              }))}
            />
          ))}
        </div>
      ) : (
        <table aria-label={label}>
          <thead>
            <tr>
              <th scope="col">{label}</th>
              {items.map((item) => (
                <th scope="col" key={name(item)}>
                  {name(item)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((f) => (
              <tr key={f.id}>
                <th scope="row">{f.label}</th>
                {items.map((item) => (
                  <td key={name(item)}>{cell(item, f)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

type Series = { values: readonly number[]; label: string }
export function Sparkline({ values, label }: Series) {
  const min = Math.min(...values),
    max = Math.max(...values)
  const points = values.map((v, i) => [
    values.length === 1 ? 50 : (i * 100) / (values.length - 1),
    max === min ? 15 : 28 - (26 * (v - min)) / (max - min),
  ])
  return (
    <svg
      className="am-microplot"
      viewBox="-3 -2 106 34"
      role="img"
      aria-label={label + ": " + values.join(", ")}
    >
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="var(--stroke)"
        strokeLinejoin="round"
      />
      {points.length > 0 && (
        <circle
          cx={points.at(-1)![0]}
          cy={points.at(-1)![1]}
          r="2.5"
          fill="var(--coral)"
        />
      )}
    </svg>
  )
}
export function Microchart({ values, label }: Series) {
  const floor = Math.min(...values, 0),
    range = Math.max(...values, 0) - floor || 1
  const step = 100 / values.length
  return (
    <svg
      className="am-microplot"
      viewBox="0 0 100 30"
      role="img"
      aria-label={label + ": " + values.join(", ")}
    >
      {values.map((v, i) => (
        <rect
          key={i}
          x={i * step}
          y={30 - (30 * (Math.max(0, v) - floor)) / range}
          width={step * 0.72}
          height={(30 * Math.abs(v)) / range}
          fill={v < 0 ? "var(--error)" : "currentColor"}
        />
      ))}
    </svg>
  )
}
export function MetricCard({
  label,
  value,
  change,
  children,
}: {
  label: string
  value: ReactNode
  change?: number
  children?: ReactNode
}) {
  return (
    <section className="am-data-panel am-stack am-stat">
      <div className="am-data-line">
        <small>{label}</small>
        {change !== undefined && (
          <small data-sign={Math.sign(change)}>
            {change > 0 ? "+" : ""}
            {change}%
          </small>
        )}
      </div>
      <div className="am-data-line">
        <output>{value}</output>
        {children}
      </div>
    </section>
  )
}

export function Heatmap({
  values,
  label,
  columns = 7,
  labels,
}: {
  values: readonly number[]
  label: string
  columns?: number
  labels?: readonly string[]
}) {
  const [active, highlight] = useState(0)
  const index = Math.min(active, values.length - 1)
  const min = Math.min(...values, 0),
    max = Math.max(...values)
  const id = useId()
  const size = Math.max(1, Math.round(columns))
  const describe = (i: number) =>
    (labels?.[i] ?? "Cell " + (i + 1)) + ": " + values[i]
  return (
    <div className="am-stack">
      <div className="am-data-line">
        <small>{label}</small>
        <output id={id}>
          {index < 0 ? "No observations" : describe(index)}
        </output>
      </div>
      <div
        className="am-data-heat"
        role="group"
        aria-label={label}
        style={{ gridTemplateColumns: "repeat(" + size + ", minmax(0,1fr))" }}
      >
        {values.map((v, i) => (
          <button
            type="button"
            key={i}
            aria-label={describe(i)}
            tabIndex={i === index ? 0 : -1}
            aria-pressed={i === index}
            onFocus={() => highlight(i)}
            onClick={() => highlight(i)}
            onKeyDown={(e) => {
              const delta: Record<string, number> = {
                ArrowLeft: -1,
                ArrowRight: 1,
                ArrowDown: size,
                ArrowUp: -size,
                Home: -i,
                End: values.length - 1 - i,
              }
              if (Object.hasOwn(delta, e.key)) {
                e.preventDefault()
                const next = e.currentTarget.parentElement?.children[
                  i + delta[e.key]
                ] as HTMLElement | undefined
                next?.focus()
              }
            }}
          >
            <span
              style={{ opacity: 0.1 + (0.9 * (v - min)) / (max - min || 1) }}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

/** Controlled leaf selection. Searching narrows branch actions to matching leaves. */
export function TreePicker({
  nodes,
  label,
  value,
  onChange,
  defaultExpanded = [],
}: {
  nodes: readonly TreeNode[]
  label: string
  value: readonly string[]
  onChange: (ids: string[]) => void
  defaultExpanded?: readonly string[]
}) {
  const [open, setOpen] = useState<readonly string[]>(defaultExpanded)
  const [closed, setClosed] = useState<string[]>([])
  const [query, search] = useState("")
  const prefix = useId()
  const term = query.trim().toLowerCase()
  const chosen = new Set(value)
  type Item = { node: TreeNode; children: Item[]; ids: string[] }
  function build(nodes: readonly TreeNode[], include = false): Item[] {
    const items: Item[] = []
    for (const node of nodes) {
      const hit = include || node.label.toLowerCase().includes(term)
      const children = build(node.children ?? [], hit)
      if (!hit && !children.length) continue
      items.push({
        node,
        children,
        ids: children.length ? children.flatMap((c) => c.ids) : [node.id],
      })
    }
    return items
  }
  function list(items: Item[]): ReactNode {
    return (
      <ul>
        {items.map(({ node, children, ids }) => {
          const count = ids.filter((id) => chosen.has(id)).length
          const expanded = term
            ? !closed.includes(node.id)
            : open.includes(node.id)
          return (
            <li key={node.id}>
              <div className="am-branch">
                <Tick
                  id={prefix + encodeURIComponent(node.id)}
                  aria-label={"Select " + node.label}
                  checked={
                    count === ids.length
                      ? true
                      : count
                        ? "indeterminate"
                        : false
                  }
                  onCheckedChange={(yes) => {
                    const next = new Set(value)
                    for (const id of ids)
                      if (yes) next.add(id)
                      else next.delete(id)
                    onChange([...next])
                  }}
                />
                {children.length ? (
                  <button
                    type="button"
                    className="am-section-toggle"
                    aria-expanded={expanded}
                    onClick={() =>
                      term
                        ? setClosed(toggle(closed, node.id))
                        : setOpen(toggle(open, node.id))
                    }
                  >
                    <ChevronRight />
                    <strong>{node.label}</strong>
                    <small>
                      {count} / {ids.length}
                    </small>
                  </button>
                ) : (
                  <label htmlFor={prefix + encodeURIComponent(node.id)}>
                    {node.label}
                  </label>
                )}
              </div>
              {children.length > 0 && expanded && list(children)}
            </li>
          )
        })}
      </ul>
    )
  }
  const items = build(nodes)
  return (
    <div role="group" aria-label={label} className="am-tree-picker am-stack">
      <Entry
        label={"Search " + label}
        type="search"
        value={query}
        leading={<Search />}
        onChange={(e) => {
          search(e.target.value)
          setClosed([])
        }}
      />
      {items.length ? list(items) : <p role="status">No matching items</p>}
      <div className="am-data-line">
        <small role="status">{chosen.size} selected</small>
        <Button
          kind="text"
          disabled={!chosen.size}
          onClick={() => onChange([])}
        >
          Clear selection
        </Button>
      </div>
    </div>
  )
}

export type BlogPost = {
  id: string
  title: string
  category: string
  byline: string
  summary: string
  cover?: ReactNode
} & ({ href: string; body?: never } | { body: ReactNode; href?: never })

export function BlogGrid({
  posts,
  label,
}: {
  posts: readonly BlogPost[]
  label: string
}) {
  const [category, choose] = useState<string>()
  const [reading, read] = useState<string>()
  const ref = useRef<HTMLDivElement>(null)
  const capture = useReorderMotion(ref, ":scope > article")
  const categories = [...new Set(posts.map((post) => post.category))]
  const active =
    category && categories.includes(category) ? category : undefined
  const shown = posts.filter(
    (post) => active === undefined || post.category === active
  )
  return (
    <section className="am-stack" aria-label={label}>
      <div className="am-data-line" role="group" aria-label="Filter articles">
        {[undefined, ...categories].map((tag) => (
          <Button
            key={tag === undefined ? "all" : "tag:" + tag}
            kind={active === tag ? "solid" : "quiet"}
            aria-pressed={active === tag}
            onClick={(e) => {
              if (tag === active) return
              if (e.detail) capture()
              choose(tag)
              read(undefined)
            }}
          >
            {tag ?? "All posts"}
          </Button>
        ))}
      </div>
      <div className="am-blog-grid" ref={ref}>
        {shown.map((post) => (
          <article data-motion-id={post.id} key={post.id}>
            {post.cover && <div className="am-post-cover">{post.cover}</div>}
            <div className="am-stack">
              <small>
                {post.category} · {post.byline}
              </small>
              <h3>{post.title}</h3>
              <p>{post.summary}</p>
              {reading === post.id && (
                <div className="am-post-body">{post.body}</div>
              )}
              {post.href !== undefined ? (
                <a href={post.href} aria-label={"Read article " + post.title}>
                  Read article
                </a>
              ) : (
                <Button
                  kind="text"
                  aria-label={
                    (reading === post.id ? "Show less of " : "Read article ") +
                    post.title
                  }
                  aria-expanded={reading === post.id}
                  onClick={() =>
                    read(reading === post.id ? undefined : post.id)
                  }
                >
                  {reading === post.id ? "Show less" : "Read article"}
                </Button>
              )}
            </div>
          </article>
        ))}
      </div>
      {!shown.length && <p role="status">No articles yet</p>}
    </section>
  )
}
