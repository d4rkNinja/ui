"use client"

import { useId, useState, type ReactNode } from "react"
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Mail,
  Minus,
  Search,
  Undo2,
} from "lucide-react"

import { Signal } from "./cards"
import {
  Button,
  Checkbox,
  Combobox,
  Input,
  InputOTP,
  Progress,
  RadioGroup,
  Select,
  Slider,
  Spinner,
  Switch,
  Textarea,
  ToggleGroup,
} from "./controls"
import {
  ButtonGroup,
  Field,
  Form,
  InputGroup,
  Label,
  NativeSelect,
  Skeleton,
  Toggle,
} from "./forms"
import type { Spec } from "./spec"

const inks = [
  "Ultramarine",
  "Vermilion",
  "Graphite",
  "Ochre",
  "Viridian",
  "Violet",
]
const formats = ["A3", "A4", "A5"]

function Actions({ sizes = false }: { sizes?: boolean }) {
  const [count, set] = useState(1)
  const add = () => set((n) => n + 1)
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Proof run</small>
        <output>
          {count} {count === 1 ? "plate" : "plates"}
        </output>
      </div>
      {sizes ? (
        (["small", "medium", "large"] as const).map((size) => (
          <div className="am-row" key={size}>
            <Button size={size} onClick={add}>
              Add plate
            </Button>
            <Button
              size={size}
              kind="icon"
              aria-label="Remove plate"
              disabled={!count}
              onClick={() => set(count - 1)}
            >
              <Minus />
            </Button>
          </div>
        ))
      ) : (
        <>
          <div className="am-line">
            <Button onClick={add}>Add plate</Button>
            <Button kind="quiet" disabled={count === 1} onClick={() => set(1)}>
              Reset
            </Button>
          </div>
          <div className="am-line">
            <Button kind="text" onClick={() => set(count + 5)}>
              Add five
            </Button>
            <Button kind="danger" disabled={!count} onClick={() => set(0)}>
              Clear
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
function RunGroup({ vertical = false }: { vertical?: boolean }) {
  const [history, update] = useState([1])
  const n = history[history.length - 1]
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Copies</small>
        <output>{String(n).padStart(2, "0")}</output>
      </div>
      <ButtonGroup
        label="Copy count"
        orientation={vertical ? "vertical" : "horizontal"}
      >
        <Button
          kind="icon"
          aria-label="One fewer"
          disabled={n === 0}
          onClick={() => update([...history, n - 1])}
        >
          <Minus />
        </Button>
        <Button kind="quiet" onClick={() => update([...history, n + 1])}>
          Add
        </Button>
        <Button
          kind="text"
          disabled={history.length === 1}
          onClick={() => update(history.slice(0, -1))}
        >
          Undo
        </Button>
      </ButtonGroup>
    </div>
  )
}
function Checks() {
  const [checks, set] = useState([true, false])
  const count = checks.filter(Boolean).length
  return (
    <Field legend="Print marks">
      <label>
        <Checkbox
          checked={count === 1 ? "indeterminate" : count === 2}
          onCheckedChange={(next) => set(checks.map(() => next === true))}
        />
        All marks
      </label>
      {["Registration", "Crop lines"].map((name, i) => (
        <label key={name}>
          <Checkbox
            checked={checks[i]}
            onCheckedChange={(v) =>
              set(checks.map((x, j) => (j === i ? v === true : x)))
            }
          />
          {name}
        </label>
      ))}
    </Field>
  )
}
function ProofForm({ notes = false }: { notes?: boolean }) {
  const [state, set] = useState<"idle" | "error" | "saved">("idle")
  return (
    <Form
      heading={notes ? "Proof notes" : "Print request"}
      folio="Studio / 01"
      noValidate
      onChange={() => set("idle")}
      onSubmit={(e) => {
        e.preventDefault()
        const input = e.currentTarget.elements.namedItem(
          "email"
        ) as HTMLInputElement
        if (!input.validity.valid) {
          set("error")
          input.focus()
          return
        }
        set("saved")
      }}
    >
      <Input
        label="Email address"
        name="email"
        type="email"
        required
        leading={<Mail />}
        placeholder="name@studio.design"
        error={state === "error" ? "Enter a valid email address." : undefined}
      />
      {notes ? (
        <Textarea
          label="Notes"
          name="notes"
          maxLength={120}
          placeholder="Print instructions…"
        />
      ) : (
        <>
          <NativeSelect label="Format" name="format">
            {formats.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </NativeSelect>
          <label>
            <Checkbox name="proof" defaultChecked />
            Include contact sheet
          </label>
        </>
      )}
      <Button type="submit">Save draft</Button>
      {state === "saved" && (
        <output className="am-form-status" data-success="true">
          Draft saved in this preview
        </output>
      )}
    </Form>
  )
}
function Registration({ short = false }: { short?: boolean }) {
  const [code, set] = useState("")
  const length = short ? 4 : 6
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Verification</small>
        <small>
          {code.length}/{length}
        </small>
      </div>
      <InputOTP maxLength={length} value={code} onChange={set} />
      <output className="am-form-status" data-success={code.length === length}>
        {code.length === length
          ? "Code entered"
          : "Enter " + length + " digits"}
      </output>
    </div>
  )
}
function LinkedLabel({ required = false }: { required?: boolean }) {
  const id = useId()
  return (
    <div>
      <Label htmlFor={id} annotation={required ? "Required" : "Optional"}>
        Edition title
      </Label>
      <input
        className="am-label-input"
        id={id}
        required={required}
        placeholder="Alpine studies"
      />
    </div>
  )
}
function StepProgress() {
  const [value, set] = useState(60)
  return (
    <div className="am-stack">
      <Progress label="Print run" value={value} />
      <ButtonGroup label="Advance or rewind">
        <Button
          kind="quiet"
          aria-label="Back ten percent"
          disabled={value === 0}
          onClick={() => set(value - 10)}
        >
          <ChevronLeft />
        </Button>
        <Button kind="quiet" onClick={() => set(0)}>
          Reset
        </Button>
        <Button
          kind="quiet"
          aria-label="Advance ten percent"
          disabled={value === 100}
          onClick={() => set(value + 10)}
        >
          <ChevronRight />
        </Button>
      </ButtonGroup>
    </div>
  )
}
function Pending({ children }: { children: ReactNode }) {
  const [loading, set] = useState(true)
  return (
    <div className="am-stack">
      {loading ? (
        children
      ) : (
        <div className="am-optical" role="status" key="ready">
          <Check />
          Proof ready
        </div>
      )}
      <Button kind="quiet" onClick={() => set(!loading)}>
        {loading ? "Finish preview" : "Load again"}
      </Button>
    </div>
  )
}
function Share() {
  const [value, set] = useState("plate-01")
  return (
    <div className="am-stack">
      <small>Archive reference</small>
      <InputGroup label="Archive path">
        <small>PX /</small>
        <input
          aria-label="Plate identifier"
          maxLength={20}
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        <Button
          kind="icon"
          aria-label="Reset identifier"
          onClick={() => set("plate-01")}
        >
          <Undo2 />
        </Button>
      </InputGroup>
      <output className="am-form-status">
        {value ? "PX / " + value : "Identifier required"}
      </output>
    </div>
  )
}
function ToggleView({ multiple = false }: { multiple?: boolean }) {
  const [guides, set] = useState(!multiple)
  return (
    <div className="am-stack">
      <Toggle pressed={guides} onPressedChange={set}>
        Registration grid
      </Toggle>
      {multiple ? (
        <Toggle defaultPressed>Show labels</Toggle>
      ) : (
        <div className="am-report-grid" data-guides={guides}>
          <small>Plate / 12</small>
          <h3>Field study</h3>
        </div>
      )}
    </div>
  )
}
function Interval() {
  const [value, set] = useState("Week")
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Interval</small>
        <output>{{ Day: 21, Week: 147, Month: 630 }[value]} views</output>
      </div>
      <ToggleGroup
        label="Interval"
        items={["Day", "Week", "Month"]}
        value={value}
        onValueChange={set}
      />
    </div>
  )
}
function Settings() {
  const [on, set] = useState(true)
  return (
    <Field
      legend="Monitor"
      help={on ? "The preview updates immediately." : "Updates are paused."}
    >
      <label className="am-row">
        Live proof
        <Switch checked={on} onCheckedChange={set} />
      </label>
      <label className="am-row">
        Auto balance
        <Switch disabled={!on} />
      </label>
    </Field>
  )
}
function Native({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  const [finish, set] = useState("Matte")
  return (
    <div className="am-stack">
      <NativeSelect
        size={size}
        label="Finish"
        value={finish}
        onChange={(e) => set(e.target.value)}
      >
        <option>Matte</option>
        <option>Gloss</option>
        <option disabled>Satin</option>
      </NativeSelect>
      <output className="am-form-status">Proof / {finish}</output>
    </div>
  )
}
function Choice({
  search = false,
  size = "medium",
}: {
  search?: boolean
  size?: "small" | "medium" | "large"
}) {
  const [ink, set] = useState(search ? "" : "Ultramarine")
  const Control = search ? Combobox : Select
  return (
    <div className="am-stack">
      <div className="am-row">
        <small>Ink register</small>
        <small>06 inks</small>
      </div>
      <Control
        label={search ? "Search pigments" : "Primary ink"}
        items={inks}
        defaultValue={search ? undefined : "Ultramarine"}
        onValueChange={set}
        size={size}
        disabledItems={["Ochre"]}
      />
      <output className="am-form-status">
        {ink ? "Selected / " + ink : "No ink selected"}
      </output>
    </div>
  )
}

export const formSpecs = {
  Button: {
    category: "Actions",
    surface: "plain",
    summary:
      "Add plates, increase the run or clear it. A spinner indicates a pending action.",
    variants: {
      Actions: <Actions />,
      Sizes: <Actions sizes />,
      Busy: (
        <Pending>
          <Button busy>Printing</Button>
        </Pending>
      ),
      Disabled: <Button disabled>Export</Button>,
    },
  },
  "Button Group": {
    category: "Actions",
    surface: "plain",
    summary:
      "A divided tool bank with independent actions. Increment the counter, reduce it, or undo the last change.",
    variants: { Horizontal: <RunGroup />, Vertical: <RunGroup vertical /> },
  },
  Checkbox: {
    category: "Forms",
    summary:
      "Toggle both print marks or set them independently. Partial selection changes the master check into a bar.",
    variants: {
      Mixed: <Checks />,
      Disabled: (
        <label>
          <Checkbox disabled defaultChecked />
          Locked layer
        </label>
      ),
    },
  },
  Combobox: {
    category: "Forms",
    summary:
      "Type an ink name, then use the arrow keys and Enter. Ochre is unavailable. Escape closes the list.",
    variants: {
      Search: <Choice search />,
      Small: <Choice search size="small" />,
      Large: <Choice search size="large" />,
      "Read only": (
        <Combobox label="Ink" items={inks} defaultValue="Graphite" readOnly />
      ),
      Disabled: <Combobox label="Ink" items={inks} disabled />,
    },
  },
  Field: {
    category: "Forms",
    surface: "plain",
    summary:
      "A ruled legend binds a set of related options to its shared instructions. Disable the entire fieldset for a locked record.",
    variants: {
      Options: (
        <Field legend="Sheet size" help="A3 sheets require a wide press.">
          <RadioGroup label="Sheet size" items={formats} defaultValue="A4" />
        </Field>
      ),
      Disabled: (
        <Field legend="Finishing" disabled>
          <label>
            <Checkbox defaultChecked />
            Trim edges
          </label>
        </Field>
      ),
    },
  },
  Form: {
    category: "Forms",
    surface: "plain",
    summary:
      "Submit an email and print preferences. Invalid input returns focus to the email field. Drafts stay in this preview.",
    variants: { Request: <ProofForm />, Notes: <ProofForm notes /> },
  },
  Input: {
    category: "Forms",
    surface: "stock",
    summary:
      "The baseline indicates focus. Use the eye to reveal the access key. Locked values remain selectable.",
    variants: {
      Contact: (
        <div className="am-stack">
          <Input
            label="Email"
            type="email"
            placeholder="name@studio.design"
            leading={<Mail />}
          />
          <Input
            label="Access key"
            type="password"
            autoComplete="off"
            placeholder="Enter password"
          />
        </div>
      ),
      Small: (
        <Input
          size="small"
          label="Search archive"
          type="search"
          leading={<Search />}
        />
      ),
      Large: (
        <Input
          size="large"
          label="Copies"
          type="number"
          min={1}
          defaultValue={12}
        />
      ),
      Locked: (
        <div className="am-stack">
          <Input readOnly label="Serial" value="PX–029" />
          <Input disabled label="Batch" defaultValue="Archived" />
        </div>
      ),
      Error: (
        <Input
          label="Email"
          type="email"
          defaultValue="incomplete"
          error="Include the address domain."
        />
      ),
    },
  },
  "Input Group": {
    category: "Forms",
    summary:
      "Combine a prefix, input and reset action on one baseline. The currency example keeps its unit fixed.",
    variants: {
      Identifier: <Share />,
      Price: (
        <InputGroup label="Unit price" size="large">
          <b>$</b>
          <input
            aria-label="Price"
            min={0}
            step={0.01}
            type="number"
            defaultValue="48.50"
          />
          <small>USD</small>
        </InputGroup>
      ),
      Small: (
        <InputGroup label="Copies" size="small">
          <input aria-label="Quantity" type="number" defaultValue="12" />
          <small>Copies</small>
        </InputGroup>
      ),
    },
  },
  "Input OTP": {
    category: "Forms",
    summary:
      "Type or paste a numeric code. The marked digit follows the caret. Completion only updates this local preview.",
    variants: {
      "Six digits": <Registration />,
      "Four digits": <Registration short />,
      Disabled: <InputOTP disabled value="123456" />,
    },
  },
  Label: {
    category: "Forms",
    surface: "plain",
    summary:
      "Activate the label to focus the linked input. The trailing annotation explains whether a value is required.",
    variants: { Optional: <LinkedLabel />, Required: <LinkedLabel required /> },
  },
  "Native Select": {
    category: "Forms",
    summary:
      "Choose a print finish using the operating system picker. Satin stays visible but unavailable.",
    variants: {
      Standard: <Native />,
      Small: <Native size="small" />,
      Large: <Native size="large" />,
      Disabled: (
        <NativeSelect label="Finish" disabled>
          <option>Matte</option>
        </NativeSelect>
      ),
    },
  },
  Progress: {
    category: "Feedback",
    summary:
      "The engraved strip and numerical readout track the same percentage. Step through the run or view an unknown duration.",
    variants: {
      Run: <StepProgress />,
      Indeterminate: (
        <Pending>
          <Progress label="Preparing plates" value={null} />
        </Pending>
      ),
      Complete: <Progress label="Complete" value={100} />,
    },
  },
  "Radio Group": {
    category: "Forms",
    surface: "plain",
    summary:
      "Choose one setting using arrow keys. The concentric indicator identifies the selected resolution.",
    variants: {
      Resolution: (
        <Field legend="Resolution">
          <RadioGroup
            label="Resolution"
            items={["1×", "2×", "3×"]}
            defaultValue="2×"
          />
        </Field>
      ),
      Restricted: (
        <RadioGroup
          label="Formats"
          items={formats}
          defaultValue="A3"
          disabledItems={["A4"]}
        />
      ),
      Disabled: (
        <RadioGroup
          label="Formats"
          items={formats}
          disabled
          defaultValue="A5"
        />
      ),
    },
  },
  Select: {
    category: "Forms",
    summary:
      "Open the numbered directory, then type a name or move with arrow keys. The selection carries a check mark.",
    variants: {
      Register: <Choice />,
      Small: <Choice size="small" />,
      Large: <Choice size="large" />,
      Disabled: (
        <Select label="Ink" items={inks} defaultValue="Violet" disabled />
      ),
    },
  },
  Skeleton: {
    category: "Feedback",
    summary:
      "Variable dot density indicates pending text or artwork. Finish the preview to replace the placeholder.",
    variants: {
      Text: (
        <Pending>
          <Skeleton />
        </Pending>
      ),
      Plate: (
        <Pending>
          <Skeleton shape="plate" />
        </Pending>
      ),
      Line: (
        <Pending>
          <Skeleton shape="line" />
        </Pending>
      ),
    },
  },
  Slider: {
    category: "Forms",
    surface: "full",
    summary:
      "Move the calibrated handle or use the arrow keys. Range controls use two handles. Aperture advances by tenths and print runs by five.",
    variants: {
      Signal: <Signal />,
      Range: (
        <Slider
          label="Exposure"
          defaultValue={[18, 72]}
          minStepsBetweenThumbs={1}
        />
      ),
      Continuous: (
        <Slider
          label="Aperture"
          unit=" mm"
          step={0.1}
          min={1}
          max={12}
          defaultValue={[4.5]}
        />
      ),
      Stepped: (
        <Slider
          label="Print runs"
          unit="×"
          step={5}
          min={5}
          max={50}
          defaultValue={[20]}
        />
      ),
      Disabled: <Slider label="Exposure" disabled />,
    },
  },
  Spinner: {
    category: "Feedback",
    summary:
      "A ring of graduated dots rotates during work. Reduced motion preserves the static optical mark and its accessible status.",
    variants: {
      Processing: (
        <Pending>
          <div className="am-optical">
            <Spinner size="large" />
            Rendering plates
          </div>
        </Pending>
      ),
      Inline: (
        <Pending>
          <div className="am-optical">
            <Spinner />
            Preparing export
          </div>
        </Pending>
      ),
    },
  },
  Switch: {
    category: "Forms",
    summary:
      "Enable live proofing to unlock auto balance. Each switch reports its state on the moving internal marker.",
    variants: {
      Monitor: <Settings />,
      Locked: (
        <label className="am-row">
          Color matching
          <Switch disabled defaultChecked />
        </label>
      ),
    },
  },
  Textarea: {
    category: "Forms",
    surface: "stock",
    summary:
      "Write on unruled paper. The counter tracks the character limit while the binding edge marks focus.",
    variants: {
      Notes: (
        <Textarea
          label="Description"
          maxLength={200}
          placeholder="Write a description…"
        />
      ),
      "Read only": (
        <Textarea
          label="Proof notes"
          readOnly
          value="Approved for the second run."
        />
      ),
      Disabled: <Textarea label="Notes" disabled />,
    },
  },
  Toggle: {
    category: "Actions",
    summary:
      "Press to expose a registration grid. The selected action stays tinted. Multiple toggles can stay active independently.",
    variants: {
      Grid: <ToggleView />,
      Independent: <ToggleView multiple />,
      Sizes: (
        <div className="am-stack">
          <Toggle size="small">Crop marks</Toggle>
          <Toggle defaultPressed>Labels</Toggle>
          <Toggle size="large">Guides</Toggle>
        </div>
      ),
      Disabled: (
        <Toggle disabled defaultPressed>
          Locked
        </Toggle>
      ),
    },
  },
  "Toggle Group": {
    category: "Actions",
    summary:
      "Select a reporting interval to update the count. The segmented rail keeps one choice active at all times.",
    variants: {
      Interval: <Interval />,
      Restricted: (
        <ToggleGroup label="Format" items={formats} disabledItems={["A5"]} />
      ),
      Disabled: <ToggleGroup label="Format" items={formats} disabled />,
    },
  },
} satisfies Record<string, Spec>
