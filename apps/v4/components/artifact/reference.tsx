import { useState } from "react"

import { Button } from "./controls"
import guidance, { accessibility } from "./guidance.mjs"
import { install } from "./theme"
import { usage } from "./usage"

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
        <h2>Using {name}</h2>
        {guidance[name].map((tip) => (
          <p key={tip}>{tip}</p>
        ))}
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
        <p>{accessibility(name, category)}</p>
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
