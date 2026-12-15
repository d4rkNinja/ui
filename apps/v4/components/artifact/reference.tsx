import { useState } from "react"

import { Button } from "./controls"
import { install } from "./theme"
import { usage } from "./usage"

const guidance: Record<string, string> = {
  "Motion lab":
    "Check keyboard operation, the reduced-motion setting and clear text equivalents for graphics. Keep every drag action available without a pointer.",
  Blocks:
    "Use distinct labels when repeating this block. Keep validation and completion feedback next to the control that triggered it.",
  Screens:
    "Try each task using the keyboard and mobile preview. Keep focus on the active panel during layout changes and announce completed actions.",
  Interactions:
    "Keep a visible keyboard alternative to gestures. Test rapid reversals and reduced motion before shipping.",
  Actions:
    "Use a verb for the accessible name. Check Enter and Space activation, visible focus and the disabled state.",
  Forms:
    "Associate each field with a visible label. Link validation feedback with aria-describedby and test keyboard-only entry.",
  Navigation:
    "Give each navigation landmark a distinct name. Mark the current destination and keep focus visible when layouts collapse.",
  Feedback:
    "Announce updates with a polite live region. Avoid stealing focus for background work or relying on pigment alone.",
  Overlays:
    "Name the surface from its heading. Verify Escape dismissal and focus return to the opener at every preview width.",
  Print:
    "Keep record identifiers in text. Describe meaningful graphics and hide duplicate marks from assistive technology.",
  "Data display":
    "Preserve reading order as records wrap. Label units, group related values and provide text equivalents for graphics.",
}
const notes: Record<string, string> = {
  "Empty State":
    "Keep focus on the current control when the message changes. Use a specific action that resolves the empty view. Reserve loading indicators for requests still in progress.",
  "Hold To Confirm":
    "Provide an untimed alternative. Test Enter twice to confirm and Escape to cancel. For irreversible actions, add an explicit confirmation step.",
  "Image Compare":
    "Give both layers accessible names and label the slider with the property being compared.",
  "Data Table":
    "Use stable row IDs and mark a primary column. Check sort announcements and resize the focused divider with arrow keys. Switch widths after selecting a row.",
  "Tree Table":
    "Name each expansion control, expose aria-expanded and retain the parent in filtered results.",
  "Tree View":
    "Test arrow navigation, Home and End, and verify that collapsing a branch leaves focus on a visible node.",
  "Virtualized List":
    "Expose total size and position even when only a window of records is mounted.",
  "File Upload":
    "Offer keyboard file selection alongside drag and drop. Announce rejected files and validate uploads on the server.",
  "Color Picker":
    "Include the hexadecimal value in text and check foreground contrast on the chosen surface.",
  "Password Input":
    "Label the reveal action and preserve focus and autocomplete behavior when visibility changes.",
  Slider:
    "Set descriptive thumb labels and units. Test small increments with the arrow keys.",
  Tooltip:
    "Make the trigger keyboard focusable. Keep essential instructions outside the tooltip.",
  Button:
    "Give icon-only actions an accessible name. Test Enter, Space and the pending state.",
  "Input OTP":
    "Allow pasting a full code and provide one accessible name for the whole sequence.",
  Chart:
    "Include the period and units in text and provide an alternative way to read individual data points.",
  Calendar:
    "Check month navigation, selected dates and unavailable days with a keyboard.",
  "Kanban Board":
    "Provide an alternative to dragging. Test moving a card using the keyboard and verify its new column.",
  "Halftone Portrait":
    "Supply a concise alt value or use empty alt text when adjacent content already names the person.",
}
export function Reference({
  name,
  category,
}: {
  name: string
  category: string
}) {
  const [result, set] = useState("")
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value)
      set(label + " copied")
    } catch {
      set("Select and copy the text manually.")
    }
  }
  return (
    <div className="am-reference">
      <div className="am-stack">
        <div className="am-row">
          <h2>Usage</h2>
          <Button kind="quiet" onClick={() => copy(usage[name], "Example")}>
            Copy example
          </Button>
        </div>
        <pre tabIndex={0}>
          <code>{usage[name]}</code>
        </pre>
        <small role="status">{result}</small>
      </div>
      <div className="am-stack">
        <h2>Installation</h2>
        <p>
          <a href="/artifact/source">Download the source ↗</a> and extract the
          artifact folder beside your example in a React 19 project with
          Tailwind v4. Copy the bundled assets into public.
        </p>
        <pre>
          <code>{install}</code>
        </pre>
        <Button kind="quiet" onClick={() => copy(install, "Install command")}>
          Copy install command
        </Button>
        <small>Accessibility</small>
        <p>{notes[name] ?? guidance[category]}</p>
        <small>Customization</small>
        <p>
          Use the size selector for controls that inherit data-size. Test both
          appearances with the sun or moon control.{" "}
          <a href={"#studio/" + name.toLowerCase().replaceAll(" ", "-")}>
            Edit {name} in Studio ↗
          </a>
        </p>
      </div>
    </div>
  )
}
