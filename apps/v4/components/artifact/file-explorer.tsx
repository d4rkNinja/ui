"use client"

import { useEffect, useId, useRef, useState, type DragEvent } from "react"
import {
  ArrowLeft,
  ChevronRight,
  File as FileIcon,
  Folder,
  FolderInput,
  FolderOpen,
  FolderPlus,
  PanelLeft,
  Search,
  Upload,
} from "lucide-react"

import { Button, Directory, Entry } from "./controls"
import { useReorderMotion } from "./motion"

export type ExplorerEntry = {
  /** Unique across the tree. The empty string represents the root. */
  id: string
  name: string
  metadata?: string
  children?: readonly ExplorerEntry[]
  file?: File
}
type Location = { item: ExplorerEntry; parent: string; path: string[] }
function indexTree(items: readonly ExplorerEntry[]) {
  const index = new Map<string, Location>()
  function walk(entries: readonly ExplorerEntry[], path: string[]) {
    for (const item of entries) {
      index.set(item.id, { item, parent: path.at(-1) ?? "", path })
      if (item.children) walk(item.children, [...path, item.id])
    }
  }
  walk(items, [])
  return index
}
function insert(
  entries: readonly ExplorerEntry[],
  target: string,
  add: ExplorerEntry[],
  remove?: string
): ExplorerEntry[] {
  function rebuild(
    list: readonly ExplorerEntry[],
    parent: string
  ): ExplorerEntry[] {
    const next = list
      .filter((item) => item.id !== remove)
      .map((item) =>
        item.children
          ? { ...item, children: rebuild(item.children, item.id) }
          : item
      )
    return parent === target ? [...next, ...add] : next
  }
  return rebuild(entries, "")
}
function canMove(index: Map<string, Location>, id: string, target: string) {
  const src = index.get(id),
    dest = index.get(target)
  return (
    !!src &&
    src.parent !== target &&
    id !== target &&
    (!target || (!!dest?.item.children && !dest.path.includes(id)))
  )
}
function localFile(file: File): ExplorerEntry {
  return {
    id: crypto.randomUUID(),
    name: file.name,
    file,
    metadata:
      file.size < 1024 ? file.size + " B" : Math.ceil(file.size / 1024) + " KB",
  }
}
async function fromDisk(entry: FileSystemEntry): Promise<ExplorerEntry> {
  if (entry.isFile)
    return localFile(
      await new Promise<File>((resolve, reject) =>
        (entry as FileSystemFileEntry).file(resolve, reject)
      )
    )
  const reader = (entry as FileSystemDirectoryEntry).createReader()
  const children: ExplorerEntry[] = []
  // Directory readers may split a folder into several batches.
  while (true) {
    const batch = await new Promise<FileSystemEntry[]>((resolve, reject) =>
      reader.readEntries(resolve, reject)
    )
    if (!batch.length) break
    for (const child of batch) children.push(await fromDisk(child))
  }
  return { id: crypto.randomUUID(), name: entry.name, children }
}
async function droppedFiles(data: DataTransfer) {
  const entries = Array.from(data.items ?? []).filter((i) => i.kind === "file")
  if (!entries.length) return Array.from(data.files).map(localFile)
  return Promise.all(
    entries.map(async (item) => {
      const entry = item.webkitGetAsEntry?.()
      if (entry) return fromDisk(entry)
      const file = item.getAsFile()
      if (!file) throw new Error("Unreadable entry")
      return localFile(file)
    })
  )
}

export function FileExplorer({
  items,
  label = "Files",
  onOpen,
  selected,
  onChange,
}: {
  items: readonly ExplorerEntry[]
  label?: string
  onOpen: (file: ExplorerEntry) => void
  selected?: string
  onChange?: (items: ExplorerEntry[]) => void
}) {
  const [current, visit] = useState("")
  const [query, search] = useState("")
  const [expanded, expand] = useState<string[]>([])
  const [tree, showTree] = useState(true)
  const [moving, move] = useState<string>()
  const [creating, create] = useState(false)
  const [name, rename] = useState("")
  const [message, notify] = useState("")
  const [over, highlight] = useState<string>()
  const dragging = useRef<string | null>(null)
  const picker = useRef<HTMLInputElement>(null)
  const root = useRef<HTMLElement>(null)
  const treeId = useId()
  const latest = useRef({ items, onChange })
  useEffect(() => {
    latest.current = { items, onChange }
  }, [items, onChange])
  const index = indexTree(items)
  const folder = index.get(current)
  const here = folder?.item.children ? current : ""
  const entries = folder?.item.children ?? items
  const path = here ? [...folder!.path, here] : []
  const visible = entries.filter((i) =>
    i.name.toLowerCase().includes(query.trim().toLowerCase())
  )
  const title = (id: string) => index.get(id)?.item.name ?? label
  const targets = [
    "",
    ...[...index.values()].filter((v) => v.item.children).map((v) => v.item.id),
  ]
  const capture = useReorderMotion(root, "[data-motion-id]")
  useEffect(() => {
    if (moving || creating)
      root.current
        ?.querySelector<HTMLElement>(
          ".am-file-editor :is(input,textarea,[role=combobox])"
        )
        ?.focus()
  }, [moving, creating])
  function go(id: string) {
    visit(id)
    search("")
    move(undefined)
    create(false)
    notify("")
    if (id)
      expand((old) => [
        ...new Set([...old, ...(index.get(id)?.path ?? []), id]),
      ])
  }
  function finish(id: string, target: string) {
    if (!onChange || !canMove(index, id, target)) {
      notify("Choose a different folder outside this branch.")
      return
    }
    const item = index.get(id)!.item
    capture()
    onChange(insert(items, target, [item], id))
    move(undefined)
    if (target) expand((old) => [...new Set([...old, target])])
    notify("Moved " + item.name + " to " + title(target))
  }
  async function add(target: string, pending: Promise<ExplorerEntry[]>) {
    notify("Adding items…")
    try {
      const added = await pending
      const source = latest.current
      if (
        !added.length ||
        !source.onChange ||
        (target && !indexTree(source.items).get(target)?.item.children)
      )
        throw new Error()
      const next = insert(source.items, target, added)
      latest.current = { ...source, items: next }
      source.onChange(next)
      search("")
      notify("Added " + added.length + " to " + title(target))
    } catch {
      notify(
        "Could not add these items. Check the folder and file permissions."
      )
    }
  }
  function drag(id: string) {
    return {
      draggable: !!onChange,
      onDragStart: (e: DragEvent) => {
        if (!onChange) return
        dragging.current = id
        e.dataTransfer.effectAllowed = "move"
        e.dataTransfer.setData("application/x-pixelcn-entry", id)
      },
      onDragEnd: () => {
        dragging.current = null
        highlight(undefined)
      },
    }
  }
  function drop(target: string) {
    if (!onChange) return {}
    return {
      "data-drop": over === target || undefined,
      onDragOver: (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        const id = dragging.current
        const ok = id
          ? canMove(index, id, target)
          : Array.from(e.dataTransfer.types).includes("Files")
        e.dataTransfer.dropEffect = ok ? (id ? "move" : "copy") : "none"
        highlight(ok ? target : undefined)
      },
      onDragLeave: (e: DragEvent) => {
        if (
          !(e.relatedTarget instanceof Node) ||
          !e.currentTarget.contains(e.relatedTarget)
        )
          highlight(undefined)
      },
      onDrop: (e: DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        highlight(undefined)
        const id = dragging.current
        dragging.current = null
        if (id) finish(id, target)
        else if (Array.from(e.dataTransfer.types).includes("Files"))
          void add(target, droppedFiles(e.dataTransfer))
      },
    }
  }
  function branches(
    list: readonly ExplorerEntry[],
    depth = 0
  ): React.ReactNode {
    return list.map((i) => {
      const open = expanded.includes(i.id)
      const nested = !!i.children?.length
      if (!i.children)
        return (
          <div
            className="am-folder-line am-file-leaf"
            key={i.id}
            {...drop(index.get(i.id)!.parent)}
          >
            <button
              type="button"
              {...drag(i.id)}
              aria-current={selected === i.id}
              onClick={() => {
                go(index.get(i.id)!.parent)
                onOpen(i)
              }}
            >
              <FileIcon />
              {i.name}
            </button>
          </div>
        )
      return (
        <div
          key={i.id}
          style={{
            paddingInlineStart:
              depth && depth < 6 ? "var(--tree-indent)" : undefined,
          }}
        >
          <div className="am-folder-line" {...drop(i.id)}>
            {nested && (
              <Button
                kind="icon"
                size="small"
                aria-label={"Toggle " + i.name}
                aria-expanded={open}
                onClick={() =>
                  expand(
                    open
                      ? expanded.filter((k) => k !== i.id)
                      : [...expanded, i.id]
                  )
                }
              >
                <ChevronRight />
              </Button>
            )}
            <button
              type="button"
              {...drag(i.id)}
              aria-current={here === i.id ? "location" : undefined}
              onClick={() => go(i.id)}
            >
              {here === i.id ? <FolderOpen /> : <Folder />}
              {i.name}
            </button>
          </div>
          {nested && open && (
            <div className="am-folder-children">
              {branches(i.children!, depth + 1)}
            </div>
          )}
        </div>
      )
    })
  }
  return (
    <section
      aria-label={label}
      className="am-explorer"
      ref={root}
      onDragOver={drop(here).onDragOver}
      onDragLeave={drop(here).onDragLeave}
      onDrop={drop(here).onDrop}
    >
      <div className="am-file-tools">
        <Button
          size="small"
          kind="quiet"
          aria-controls={treeId}
          aria-expanded={tree}
          onClick={() => showTree(!tree)}
        >
          <PanelLeft />
          Folders
        </Button>
        {onChange && (
          <>
            <Button
              size="small"
              kind="quiet"
              aria-expanded={creating}
              onClick={() => {
                create(!creating)
                rename("")
                move(undefined)
              }}
            >
              <FolderPlus />
              New folder
            </Button>
            <Button
              size="small"
              kind="quiet"
              onClick={() => picker.current?.click()}
            >
              <Upload />
              Add files
            </Button>
            <input
              ref={picker}
              hidden
              type="file"
              multiple
              aria-label="Choose local files"
              onChange={(e) => {
                const files = Array.from(e.target.files ?? [])
                if (files.length)
                  void add(here, Promise.resolve(files.map(localFile)))
                e.target.value = ""
              }}
            />
          </>
        )}
      </div>
      {creating && (
        <div className="am-data-line am-file-editor">
          <Entry
            size="small"
            label="Folder name"
            value={name}
            onChange={(e) => rename(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") create(false)
            }}
          />
          <Button
            size="small"
            disabled={!name.trim()}
            onClick={() => {
              void add(
                here,
                Promise.resolve([
                  { id: crypto.randomUUID(), name: name.trim(), children: [] },
                ])
              )
              create(false)
            }}
          >
            Create
          </Button>
        </div>
      )}
      {moving && index.has(moving) && (
        <div className="am-data-line am-file-editor">
          <Directory
            size="small"
            label={"Move " + title(moving) + " to"}
            items={targets
              .filter((id) => canMove(index, moving, id))
              .map((id) =>
                id
                  ? [label, ...index.get(id)!.path.map(title), title(id)].join(
                      " / "
                    )
                  : label
              )}
            value="Choose folder"
            onValueChange={(choice) => {
              const target = targets.find(
                (id) =>
                  (id
                    ? [
                        label,
                        ...index.get(id)!.path.map(title),
                        title(id),
                      ].join(" / ")
                    : label) === choice
              )
              if (target !== undefined) finish(moving, target)
            }}
          />
          <Button size="small" kind="text" onClick={() => move(undefined)}>
            Cancel
          </Button>
        </div>
      )}
      <div className="am-file-layout">
        <aside hidden={!tree} id={treeId} aria-label="Files and folders">
          <div className="am-folder-line" {...drop("")}>
            <button
              type="button"
              aria-current={!here ? "location" : undefined}
              onClick={() => go("")}
            >
              <FolderOpen />
              {label}
            </button>
          </div>
          {branches(items)}
        </aside>
        <div className="am-ws-files" {...drop(here)}>
          <nav aria-label="Folder path">
            <Button
              size="small"
              kind="icon"
              disabled={!here}
              aria-label="Up one folder"
              onClick={() => go(folder?.parent ?? "")}
            >
              <ArrowLeft />
            </Button>
            {["", ...path].map((id) => (
              <button
                key={id}
                type="button"
                {...drop(id)}
                aria-current={id === here ? "location" : undefined}
                onClick={() => go(id)}
              >
                {id && <ChevronRight />}
                {title(id)}
              </button>
            ))}
          </nav>
          <Entry
            size="small"
            type="search"
            label="Search this folder"
            value={query}
            onChange={(e) => search(e.target.value)}
            leading={<Search />}
          />
          {visible.map((item) => (
            <div
              className="am-file-line"
              key={item.id}
              data-motion-id={item.id}
              {...(item.children ? drop(item.id) : {})}
            >
              <button
                type="button"
                {...drag(item.id)}
                aria-current={!item.children && item.id === selected}
                onClick={() => (item.children ? go(item.id) : onOpen(item))}
              >
                {item.children ? <Folder /> : <FileIcon />}
                <span>{item.name}</span>
                <small>{item.metadata ?? item.children?.length}</small>
                {item.children && <ChevronRight />}
              </button>
              {onChange && (
                <Button
                  kind="icon"
                  size="small"
                  aria-label={"Move " + item.name}
                  title="Move to folder"
                  disabled={!targets.some((id) => canMove(index, item.id, id))}
                  aria-expanded={moving === item.id}
                  onClick={() => {
                    move(moving === item.id ? undefined : item.id)
                    create(false)
                  }}
                >
                  <FolderInput />
                </Button>
              )}
            </div>
          ))}
          {!visible.length && (
            <p role="status">
              {entries.length ? "No matches" : "Folder empty"}
            </p>
          )}
        </div>
      </div>
      <small role="status">
        {message ||
          (onChange ? "Drop files or folders here, or use Move." : "")}
      </small>
    </section>
  )
}
