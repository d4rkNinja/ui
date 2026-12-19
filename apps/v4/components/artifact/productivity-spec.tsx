"use client"

import { useState } from "react"
import { Expand, Files, NotebookPen } from "lucide-react"

import { Button, Entry } from "./controls"
import { ExpandableScreen } from "./expandable-screen"
import {
  emptyFilters,
  FilterBar,
  filterItems,
  type FilterField,
} from "./filter-bar"
import type { Spec } from "./spec"

const projects = [
  {
    name: "North pier",
    stage: "Proof",
    owner: "Ava",
    date: "2026-05-08",
    copies: 120,
    rush: true,
  },
  {
    name: "Sea wall",
    stage: "Ready",
    owner: "Noa",
    date: "2026-05-12",
    copies: 400,
    rush: false,
  },
  {
    name: "Breakwater",
    stage: "Draft",
    owner: "Ali",
    date: "2026-05-17",
    copies: 75,
    rush: true,
  },
  {
    name: "Harbour lights",
    stage: "Proof",
    owner: "Noa",
    date: "2026-06-01",
    copies: 250,
    rush: false,
  },
  {
    name: "North atlas",
    stage: "Ready",
    owner: "Ava",
    date: "2026-06-03",
    copies: 40,
    rush: false,
  },
]
type Job = (typeof projects)[number]
const fields: FilterField<Job>[] = [
  { id: "date", label: "Due date", type: "date", value: (j) => j.date },
  {
    id: "stage",
    label: "Stage",
    type: "multi",
    options: ["Draft", "Proof", "Ready"],
    value: (j) => j.stage,
  },
  {
    id: "owner",
    label: "Owner",
    type: "select",
    options: ["Ava", "Noa", "Ali"],
    value: (j) => j.owner,
  },
  { id: "copies", label: "Copies", type: "number", value: (j) => j.copies },
  { id: "rush", label: "Rush order", type: "boolean", value: (j) => j.rush },
  { id: "name", label: "Title", type: "text", value: (j) => j.name },
  {
    id: "batch",
    label: "Batch size",
    type: "custom",
    render: ([size], set) => (
      <div className="am-data-line">
        {["Short run", "Large run"].map((v) => (
          <Button
            key={v}
            size="small"
            kind="quiet"
            aria-pressed={size === v}
            onClick={() => set(size === v ? [] : [v])}
          >
            {v}
          </Button>
        ))}
      </div>
    ),
    matches: (j, [size]) =>
      size === "Short run" ? j.copies < 100 : j.copies >= 100,
    describe: ([size]) => (size === "Short run" ? "Under 100" : "100 or more"),
  },
]
function Register() {
  const [value, set] = useState(emptyFilters)
  const shown = filterItems(projects, fields, value, (j) =>
    [j.name, j.stage, j.owner, j.date].join(" ")
  )
  return (
    <div className="am-stack">
      <FilterBar
        label="Search projects"
        fields={fields}
        value={value}
        onChange={set}
        count={shown.length}
      />
      <ul className="am-project-list">
        {shown.map((j) => (
          <li key={j.name}>
            <div>
              <strong>{j.name}</strong>
              <small>
                {j.owner} · {j.stage}
                {j.rush ? " · Rush" : ""}
              </small>
            </div>
            <div>
              <time dateTime={j.date}>{j.date}</time>
              <small>{j.copies} copies</small>
            </div>
          </li>
        ))}
      </ul>
      {!shown.length && <p>No projects match. Try removing a filter.</p>}
    </div>
  )
}
function ProjectScreen() {
  return (
    <ExpandableScreen
      title="Production schedule"
      trigger={
        <button type="button" className="am-expand-card">
          <Files />
          <span>
            <small>Studio · May – June</small>
            <strong>Production schedule</strong>
            <small>{projects.length} active projects</small>
          </span>
          <Expand />
        </button>
      }
    >
      <Register />
    </ExpandableScreen>
  )
}
function NoteScreen() {
  const [text, write] = useState("")
  const [title, name] = useState("")
  const [open, set] = useState(false)
  return (
    <ExpandableScreen
      title="Project notebook"
      open={open}
      onOpenChange={set}
      trigger={
        <Button>
          <NotebookPen />
          {text || title ? "Resume draft" : "Write a note"}
        </Button>
      }
    >
      <div className="am-stack am-notebook">
        <Entry
          label="Title"
          value={title}
          onChange={(e) => name(e.target.value)}
        />
        <label>
          Notes
          <textarea
            rows={8}
            value={text}
            onChange={(e) => write(e.target.value)}
          />
        </label>
        <div className="am-data-line">
          <small>Draft stays here until you leave this example.</small>
          <Button onClick={() => set(false)}>Done</Button>
        </div>
      </div>
    </ExpandableScreen>
  )
}
export const productivitySpecs = {
  "Filter Bar": {
    category: "Forms",
    summary:
      "Search projects and combine inclusive date and number ranges, multiple stages, owner, text, yes or no and custom batch sizes. Edit or remove applied filters.",
    surface: "plain",
    variants: { "Production search": <Register /> },
  },
  "Expandable Screen": {
    category: "Overlays",
    summary:
      "Expand a card or button into a full-screen workspace. Close with Escape or the minimize control. The notebook preserves a draft between openings.",
    surface: "plain",
    variants: {
      "Schedule card": <ProjectScreen />,
      "Draft button": <NoteScreen />,
    },
  },
} satisfies Record<string, Spec>
