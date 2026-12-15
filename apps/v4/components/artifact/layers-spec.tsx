"use client"

import { useId, useState } from "react"
import { ChevronDown, Info, MoreHorizontal, Plus, Star } from "lucide-react"

import { Button, Entry, Lever, Radios } from "./controls"
import { Print } from "./graphics"
import {
  Accordion,
  Alert,
  AlertDialog,
  Avatar,
  Carousel,
  Collapsible,
  Command,
  ContextMenu,
  Dialog,
  Drawer,
  DropdownMenu,
  HoverCard,
  Menubar,
  notify,
  Popover,
  Resizable,
  ScrollArea,
  Sheet,
  Sonner,
  Tabs,
  Toast,
  Tooltip,
} from "./layers"
import type { Spec } from "./spec"
import { Sidebar } from "./surfaces"

const paper = {
  Materials: "Cotton rag, 240 gsm. Grain runs parallel to the binding.",
  Process: "Two impressions, first carbon black and then vermilion.",
  Edition: "Twenty-four numbered copies.",
}
const catalogue = ["North face", "Interference", "Orbit"]
const people = ["Mira Chen", "Ali Soto", "Teo Reed", "Noa Ellis"]
const sections = ["Overview", "Collections", "Plates", "Notes"]

function EditionMenu({
  kind,
  compact = false,
}: {
  kind: "menu" | "context" | "bar"
  compact?: boolean
}) {
  const [marked, mark] = useState(false)
  const [proof, setProof] = useState(1)
  const options = {
    "Next proof": () => setProof((p) => p + 1),
    "Reset counter": () => setProof(1),
  }
  const edit = {
    [marked ? "Remove mark" : "Mark for review"]: () => mark(!marked),
  }
  return (
    <div className="am-stack">
      {kind === "bar" && (
        <Menubar
          groups={
            compact
              ? { Proof: options, Mark: edit }
              : {
                  File: {
                    ...options,
                    "Go to proof": {
                      "First proof": () => setProof(1),
                      "Last proof": () => setProof(24),
                    },
                  },
                  Edit: edit,
                  View: { "Last proof": () => setProof(24) },
                }
          }
        />
      )}
      <div className="am-row">
        <output className="am-print-counter" aria-live="polite">
          <small>Proof</small>
          {String(proof).padStart(2, "0")}
          {marked && <Star aria-label="Marked" />}
        </output>
        {kind === "menu" && (
          <DropdownMenu
            options={{ ...options, ...edit }}
            trigger={
              compact ? (
                <Button kind="quiet" aria-label="More options">
                  <MoreHorizontal />
                </Button>
              ) : (
                <Button kind="quiet">
                  Actions <ChevronDown />
                </Button>
              )
            }
          />
        )}
      </div>
      {kind === "context" && (
        <ContextMenu
          label={compact ? "Proof details" : "Edition / 01"}
          options={compact ? edit : { ...options, ...edit }}
        />
      )}
    </div>
  )
}

function CommandDemo({ empty = false }: { empty?: boolean }) {
  const [open, setOpen] = useState(false)
  const [chosen, choose] = useState("North face")
  const actions = (empty ? [] : catalogue).map((name) => ({
    name,
    group: "Plates",
    run: () => choose(name),
    key: "↵",
  }))
  return (
    <div className="am-stack am-command-index">
      <div className="am-row">
        <small>Plate commands</small>
        <kbd>↵</kbd>
      </div>
      <h3>{empty ? "Empty index" : chosen}</h3>
      <Button kind="quiet" onClick={() => setOpen(true)}>
        Find a plate
      </Button>
      <Command open={open} setOpen={setOpen} actions={actions} />
    </div>
  )
}

function DialogDemo() {
  const [name, setName] = useState("Alpine Studies")
  const [saved, save] = useState("")
  return (
    <div className="am-stack">
      <small>Collection / 01</small>
      <h3>{saved || "Alpine Studies"}</h3>
      <Dialog title="Edit collection" trigger={<Button>Edit details</Button>}>
        <form
          className="am-stack"
          onSubmit={(e) => {
            e.preventDefault()
            save(name.trim())
          }}
        >
          <Entry
            label="Collection name"
            required
            pattern={".*\\S.*"}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Button type="submit">Save name</Button>
          {saved && saved === name.trim() && (
            <Alert tone="success">Name saved</Alert>
          )}
        </form>
      </Dialog>
    </div>
  )
}

function Decision({ archive = false }: { archive?: boolean }) {
  const [acted, act] = useState(false)
  return (
    <div className="am-draft">
      <div className="am-row">
        <small>Plate / 03</small>
        <small>{acted ? (archive ? "Archived" : "Original") : "Draft"}</small>
      </div>
      <h3>Optical studies</h3>
      <div className="am-row">
        <span aria-hidden className="am-perforation" />
        {acted ? (
          <Button kind="text" onClick={() => act(false)}>
            Restore
          </Button>
        ) : (
          <AlertDialog
            title={archive ? "Archive this plate?" : "Discard edits?"}
            onConfirm={() => act(true)}
            trigger={
              <Button kind={archive ? "quiet" : "danger"}>
                {archive ? "Archive" : "Discard edits"}
              </Button>
            }
          >
            {archive
              ? "Move this draft out of the active set. You can restore it later."
              : "Restore the original plate and remove your unsaved changes."}
          </AlertDialog>
        )}
      </div>
    </div>
  )
}

function ExportDrawer({ details = false }: { details?: boolean }) {
  const [format, choose] = useState("PDF")
  const [marks, set] = useState(true)
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Export</small>
        <small>{marks ? "With marks" : "No marks"}</small>
      </div>
      <h3>{format}</h3>
      <Drawer
        title={details ? "Print marks" : "Export format"}
        trigger={<Button kind="quiet">Open drawer</Button>}
      >
        <div className="am-stack">
          <small>Output / {format}</small>
          <Radios
            label="Format"
            items={["PDF", "SVG", "PNG"]}
            value={format}
            onValueChange={choose}
          />
          <p aria-live="polite">
            {
              {
                PDF: "Preserve the original page size and type for print.",
                SVG: "Keep paths editable for vector production.",
                PNG: "Render a flat image for screen review.",
              }[format]
            }
          </p>
          <label className="am-row">
            Crop marks <Lever checked={marks} onCheckedChange={set} />
          </label>
          {details && (
            <label className="am-row">
              Registration marks <Lever defaultChecked />
            </label>
          )}
        </div>
      </Drawer>
    </div>
  )
}

function Tool({ icon = false }: { icon?: boolean }) {
  const [n, set] = useState(0)
  return (
    <div className="am-row">
      <output aria-live="polite">
        {n} {n === 1 ? "copy" : "copies"}
      </output>
      <Tooltip label="Increment print run">
        <Button
          kind={icon ? "icon" : "quiet"}
          aria-label="Add copy"
          onClick={() => set(n + 1)}
        >
          {icon ? <Plus /> : "Add copy"}
        </Button>
      </Tooltip>
    </div>
  )
}

function Dispatch({
  queue = false,
  warning = false,
}: {
  queue?: boolean
  warning?: boolean
}) {
  const [count, set] = useState(0)
  const id = useId()
  const tone = warning ? "warning" : "success"
  const text = warning
    ? "Low ink on press " + (count + 1)
    : "Proof " + (count + 1) + " ready"
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>{queue ? "Queue" : "Notification"}</small>
        <output>{String(count).padStart(2, "0")}</output>
      </div>
      <h3>{warning ? "Ink monitor" : "Proof station"}</h3>
      <Button
        kind="quiet"
        onClick={() => {
          set(count + 1)
          if (queue) notify(id, text, tone)
        }}
      >
        {queue ? "Queue notice" : "Show toast"}
      </Button>
      {queue ? (
        <Sonner id={id} />
      ) : (
        count > 0 && (
          <Toast
            message={{
              id: count,
              text: warning
                ? "Low ink on press " + count
                : "Proof " + count + " ready",
              tone,
            }}
          />
        )
      )}
    </div>
  )
}

function ArchiveList({ peopleOnly = false }: { peopleOnly?: boolean }) {
  const items = peopleOnly ? people : catalogue
  return (
    <div className="am-index-list">
      <ScrollArea label={peopleOnly ? "Contributors" : "Proof register"}>
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i}>
            <small>{String(i + 1).padStart(2, "0")}</small>
            {items[i % items.length]}
          </p>
        ))}
      </ScrollArea>
    </div>
  )
}

export const layerSpecs = {
  Accordion: {
    category: "Navigation",
    summary:
      "Open one numbered chapter at a time. Arrow keys move between headings and Enter unfolds the text.",
    surface: "plain",
    variants: {
      "First open": <Accordion items={paper} />,
      Collapsed: <Accordion items={paper} defaultOpen={false} />,
    },
  },
  Alert: {
    category: "Feedback",
    surface: "plain",
    summary:
      "An indexed status line pairs each severity with a symbol and a named edge. Errors announce immediately.",
    variants: {
      Status: (
        <div className="am-stack">
          <Alert tone="success">Edition saved</Alert>
          <Alert tone="info">New proof ready</Alert>
        </div>
      ),
      Attention: (
        <div className="am-stack">
          <Alert tone="warning">Low ink level</Alert>
          <Alert tone="error">Source missing</Alert>
        </div>
      ),
    },
  },
  "Alert Dialog": {
    category: "Overlays",
    surface: "stock",
    summary:
      "A confirmation sheet gives Cancel initial focus. Confirm edits the draft and Restore reverses the action.",
    variants: {
      Discard: <Decision />,
      Archive: <Decision archive />,
    },
  },
  Avatar: {
    category: "Data display",
    surface: "plain",
    summary:
      "A photograph or a seeded engraving identifies each contributor. Small, medium and large formats share the same crop.",
    variants: {
      Contributors: (
        <div className="am-stack">
          <small>Contributors / 04</small>
          <div className="am-avatars">
            {people.map((name, i) => (
              <Avatar name={name} key={name} seed={i} />
            ))}
          </div>
        </div>
      ),
      Sizes: (
        <div className="am-flex">
          {(["small", "medium", "large"] as const).map((size, i) => (
            <Avatar name={people[i]} key={size} seed={i} size={size} />
          ))}
        </div>
      ),
      Photo: (
        <div className="am-flex">
          <Avatar
            name="shadcn"
            photo="/avatars/shadcn.jpg"
            seed={1}
            size="large"
          />
          <span>shadcn</span>
        </div>
      ),
    },
  },
  Carousel: {
    category: "Data display",
    summary:
      "Drag a plate or focus the controls and use the arrow keys. In a finite sequence the end controls disable.",
    variants: {
      Loop: <Carousel titles={catalogue} />,
      Finite: <Carousel titles={catalogue} loop={false} />,
    },
  },
  Collapsible: {
    category: "Navigation",
    summary:
      "Open the record to reveal its production notes. The sign changes orientation when expanded.",
    variants: {
      Closed: (
        <Collapsible title="Production notes">{paper.Materials}</Collapsible>
      ),
      Open: (
        <Collapsible title="Production notes" defaultOpen>
          {paper.Process}
        </Collapsible>
      ),
      Disabled: (
        <Collapsible title="Restricted notes" disabled>
          {paper.Edition}
        </Collapsible>
      ),
    },
  },
  Command: {
    category: "Overlays",
    summary:
      "Filter commands, move with arrow keys and press Enter to choose a plate. Escape returns to the index.",
    variants: {
      Search: <CommandDemo />,
      Empty: <CommandDemo empty />,
    },
  },
  "Context Menu": {
    category: "Overlays",
    summary:
      "Right-click, hold or activate the proof area by keyboard. The menu operates on the current proof.",
    variants: {
      Proof: <EditionMenu kind="context" />,
      Mark: <EditionMenu kind="context" compact />,
    },
  },
  Dialog: {
    category: "Overlays",
    summary:
      "Open a focused working sheet. Edit the collection name or examine the plate. Escape returns to the trigger.",
    variants: {
      Form: <DialogDemo />,
      Preview: (
        <Dialog title="North face" trigger={<Button>Preview plate</Button>}>
          <Print />
        </Dialog>
      ),
    },
  },
  Drawer: {
    category: "Overlays",
    summary:
      "Adjust the export format or print marks in a bottom drawer. Select Done or drag the handle to dismiss.",
    variants: {
      Format: <ExportDrawer />,
      Marks: <ExportDrawer details />,
    },
  },
  "Dropdown Menu": {
    category: "Overlays",
    summary:
      "The edition menu indexes its actions. Select one to update the counter or add a review mark.",
    variants: {
      Label: <EditionMenu kind="menu" />,
      Icon: <EditionMenu kind="menu" compact />,
    },
  },
  "Hover Card": {
    category: "Overlays",
    surface: "plain",
    summary:
      "Hover, focus or tap a contributor to view their engraved identifier and credit.",
    variants: {
      Research: <HoverCard name={people[3]} role="Visual research" seed={3} />,
      Print: <HoverCard name={people[1]} role="Print production" seed={1} />,
    },
  },
  Menubar: {
    category: "Navigation",
    summary:
      "A document menu groups proof actions. Use Left and Right to change groups, then Enter to choose.",
    variants: {
      Workspace: <EditionMenu kind="bar" />,
      Compact: <EditionMenu kind="bar" compact />,
    },
  },
  Popover: {
    category: "Overlays",
    summary:
      "Open an anchored note from a text or icon trigger. Focus stays available to the rest of the page.",
    variants: {
      Details: (
        <Popover
          title="Print details"
          trigger={<Button kind="quiet">Specifications</Button>}
        >
          <p>{paper.Process}</p>
        </Popover>
      ),
      Icon: (
        <Popover
          title="Edition"
          trigger={
            <Button kind="icon" aria-label="Edition details">
              <Info />
            </Button>
          }
        >
          <p>{paper.Edition}</p>
        </Popover>
      ),
    },
  },
  Resizable: {
    category: "Data display",
    summary:
      "Drag the perforated divider or focus it and press arrow keys. Each panel keeps a minimum share.",
    variants: {
      Register: (
        <Resizable first={<Print scene={1} />} second={<ArchiveList />} />
      ),
      Compare: <Resizable first={<Print />} second={<Print scene={2} />} />,
    },
  },
  "Scroll Area": {
    category: "Navigation",
    summary:
      "A marked scrollbar tracks your position. Focus the register for keyboard scrolling.",
    variants: {
      Proofs: <ArchiveList />,
      Contributors: <ArchiveList peopleOnly />,
    },
  },
  Sheet: {
    category: "Overlays",
    summary:
      "An edge sheet places specifications beside the current record. Close the sheet or press Escape to return.",
    variants: {
      Plate: (
        <Sheet
          title="Plate record"
          trigger={<Button kind="quiet">Open sheet</Button>}
        >
          <Print />
          <p>{paper.Materials}</p>
        </Sheet>
      ),
      Index: (
        <Sheet
          title="Contributor index"
          trigger={<Button kind="quiet">Contributors</Button>}
        >
          <ArchiveList peopleOnly />
        </Sheet>
      ),
    },
  },
  Sidebar: {
    category: "Navigation",
    summary:
      "Choose a section by its icon or label. Collapse the index into a compact rail while retaining its active mark.",
    variants: {
      Expanded: <Sidebar items={sections} counts={{ Plates: 24, Notes: 6 }} />,
      Compact: <Sidebar items={sections} defaultCompact />,
    },
  },
  Sonner: {
    category: "Feedback",
    summary:
      "Queue independent print notifications. Alt + N focuses the stack. Each item has its own dismiss control.",
    variants: {
      Success: <Dispatch queue />,
      Warning: <Dispatch queue warning />,
    },
  },
  Tabs: {
    category: "Navigation",
    surface: "plain",
    summary:
      "Move the active index with Left and Right. A printed underline marks the selected panel.",
    variants: {
      Production: (
        <Tabs items={{ Stock: paper.Materials, Press: paper.Process }} />
      ),
      Edition: <Tabs items={{ Proof: paper.Process, Run: paper.Edition }} />,
    },
  },
  Toast: {
    category: "Feedback",
    summary:
      "An individual notice briefly confirms an action. F8 focuses its viewport. Dismiss it before expiry with Escape.",
    variants: {
      Success: <Dispatch />,
      Warning: <Dispatch warning />,
    },
  },
  Tooltip: {
    category: "Overlays",
    surface: "plain",
    summary:
      "Hover or focus the control to read its instruction. Dismiss with Escape or activate the control to add a copy.",
    variants: {
      Label: <Tool />,
      Icon: <Tool icon />,
    },
  },
} satisfies Record<string, Spec>
