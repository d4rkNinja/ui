"use client"

import { useState } from "react"

import {
  ColorPicker,
  CountrySelector,
  CurrencyInput,
  DateTimeRangePicker,
  DynamicFormBuilder,
  FileUpload,
  InlineEditable,
  MultiSelect,
  MultiStepForm,
  NumberInput,
  PasswordInput,
  Rating,
  Stepper,
  TagInput,
} from "./advanced-forms"
import { Button, Input } from "./controls"
import type { Spec } from "./spec"

const finishes = ["Satin", "Linen", "Vellum", "Pearl", "Uncoated", "Gloss"]
const inks = ["#16191c", "#ff7486", "#a8b7de", "#b5c5ba", "#e6ca83"]

function PrintStages() {
  const [index, setIndex] = useState(1)
  const stages = ["Proof", "Print", "Ship"]
  return (
    <div className="am-stack">
      <Stepper current={index} steps={stages} onStepChange={setIndex} />
      <output>
        {
          [
            "Review the colour proof.",
            "Check registration before trimming.",
            "Pack flat in a rigid envelope.",
          ][index]
        }
      </output>
      <div className="am-row">
        <Button
          kind="quiet"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          Back
        </Button>
        <Button
          disabled={index === stages.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

function OrderForm() {
  const [summary, save] = useState("")
  if (summary)
    return (
      <div className="am-stack">
        <output>{summary}</output>
        <Button onClick={() => save("")}>New order</Button>
      </div>
    )
  return (
    <MultiStepForm
      steps={[
        {
          title: "Edition",
          content: (
            <>
              <Input label="Title" name="title" required />
              <NumberInput
                label="Copies"
                name="copies"
                min={1}
                max={100}
                defaultValue={5}
                required
              />
            </>
          ),
        },
        {
          title: "Contact",
          content: (
            <Input label="Proof email" type="email" name="email" required />
          ),
        },
      ]}
      submitLabel="Review order"
      onComplete={(data) =>
        save(
          data.get("title") +
            " × " +
            data.get("copies") +
            " · " +
            data.get("email")
        )
      }
    />
  )
}

function Builder() {
  const [result, setResult] = useState("")
  return (
    <div className="am-stack">
      <DynamicFormBuilder
        defaultValue={[
          {
            name: "title",
            label: "Edition title",
            type: "text",
            required: true,
          },
        ]}
        onValueChange={() => setResult("")}
        submitLabel="Read values"
        onSubmit={(data) => setResult(JSON.stringify(Object.fromEntries(data)))}
      />
      {result && <output>{result}</output>}
    </div>
  )
}

function UploadProof() {
  const [size, setSize] = useState(0)
  return (
    <div className="am-stack">
      <FileUpload
        multiple
        accept=".png,.jpg,.pdf"
        maxBytes={5 * 1024 * 1024}
        label="Attach proofs"
        onFilesChange={(files) =>
          setSize(files.reduce((total, file) => total + file.size, 0))
        }
      />
      <output>{size.toLocaleString("en-US")} bytes attached locally</output>
    </div>
  )
}

export const advancedFormsSpecs = {
  "Multi Select": {
    category: "Forms",
    summary:
      "Filter finishing options, choose several and remove them with the keyboard or pointer.",
    variants: {
      Finishes: (
        <MultiSelect
          label="Finishes"
          items={finishes}
          defaultValue={["Satin", "Pearl"]}
        />
      ),
      Restricted: (
        <MultiSelect
          size="small"
          label="In stock"
          items={finishes}
          disabledItems={["Gloss", "Linen"]}
        />
      ),
    },
  },
  "Tag Input": {
    category: "Forms",
    summary:
      "Enter custom labels or paste a list. Duplicate tags are discarded.",
    variants: {
      Keywords: (
        <TagInput label="Index terms" defaultValue={["coast", "fieldwork"]} />
      ),
      Locked: (
        <TagInput
          label="System tags"
          disabled
          defaultValue={["approved", "archived"]}
        />
      ),
    },
  },
  "Number Input": {
    category: "Forms",
    summary:
      "Adjust a quantity with arrow keys or buttons. Native numeric limits and steps apply.",
    variants: {
      Edition: (
        <NumberInput
          label="Edition size"
          min={5}
          max={500}
          step={5}
          defaultValue={25}
          unit="pcs"
        />
      ),
      Fractional: (
        <NumberInput
          size="small"
          label="Bleed"
          unit="mm"
          min={0}
          step={0.25}
          defaultValue={3}
        />
      ),
    },
  },
  "Currency Input": {
    category: "Forms",
    summary:
      "Edit a decimal amount alongside a localized price. Currency precision determines the default step.",
    variants: {
      Invoice: (
        <CurrencyInput
          label="Unit price"
          currency="EUR"
          locale="de-DE"
          min={0}
          defaultValue={34.5}
        />
      ),
      Yen: (
        <CurrencyInput
          label="Production budget"
          currency="JPY"
          locale="ja-JP"
          min={0}
          defaultValue={125000}
        />
      ),
    },
  },
  "Password Input": {
    category: "Forms",
    summary:
      "Reveal a secret on demand and announce the remaining minimum character count.",
    variants: {
      Account: <PasswordInput label="New password" required />,
      Archive: (
        <PasswordInput label="Archive key" minLength={16} size="small" />
      ),
    },
  },
  "Color Picker": {
    category: "Forms",
    summary:
      "Choose a pigment using the native picker, a swatch or a six-digit hexadecimal value.",
    variants: {
      Palette: (
        <ColorPicker label="Spot ink" swatches={inks} defaultValue={inks[1]} />
      ),
      Custom: (
        <ColorPicker size="small" label="Custom ink" defaultValue={inks[2]} />
      ),
    },
  },
  "Date Time Range Picker": {
    category: "Forms",
    summary: "Set an interval in local time. The end cannot precede the start.",
    variants: {
      Reservation: (
        <DateTimeRangePicker
          label="Press reservation"
          defaultValue={{ start: "2026-11-13T10:00", end: "2026-11-13T14:00" }}
        />
      ),
      Exhibition: <DateTimeRangePicker mode="date" label="Exhibition dates" />,
      Hours: <DateTimeRangePicker mode="time" label="Opening hours" />,
    },
  },
  "File Upload": {
    category: "Forms",
    summary:
      "Drop files or open the file chooser. Accepted files are available to the parent form and the selection callback.",
    variants: {
      Proofs: <UploadProof />,
      Single: (
        <FileUpload label="Attach manifest" name="manifest" accept=".csv" />
      ),
    },
  },
  Stepper: {
    category: "Forms",
    summary:
      "Navigate an ordered process or present a read-only progress indicator.",
    variants: {
      Production: <PrintStages />,
      Tracking: (
        <Stepper steps={["Received", "Packed", "Dispatched"]} current={1} />
      ),
    },
  },
  "Multi Step Form": {
    category: "Forms",
    summary:
      "Validate each step, revisit previous fields and collect the entire submission as FormData.",
    variants: { Order: <OrderForm /> },
  },
  "Country Selector": {
    category: "Forms",
    summary:
      "Search localized country names or two-letter region codes and submit the selected code.",
    variants: {
      Worldwide: <CountrySelector label="Ship to" />,
      Regional: (
        <CountrySelector
          label="Studio"
          countries={["FR", "DE", "IT", "ES"]}
          defaultValue="FR"
          locale="fr"
        />
      ),
    },
  },
  "Dynamic Form Builder": {
    category: "Forms",
    summary:
      "Add, reorder and configure fields. Preview the resulting schema and inspect submitted values.",
    variants: { Editor: <Builder /> },
  },
  "Inline Editable": {
    category: "Forms",
    summary:
      "Rename a record in place. Enter saves and Escape discards the draft.",
    variants: {
      Required: (
        <InlineEditable label="Title" defaultValue="Tidewatch" required />
      ),
      Optional: <InlineEditable label="Subtitle" size="small" />,
    },
  },
  Rating: {
    category: "Forms",
    summary:
      "Select a score with native radio controls, including arrow-key navigation.",
    variants: {
      Quality: <Rating label="Proof quality" defaultValue={3} />,
      Compact: <Rating label="Satisfaction" size="small" max={3} />,
    },
  },
} satisfies Record<string, Spec>
