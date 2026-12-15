import { Monitor, Smartphone, Tablet } from "lucide-react"

import { Button } from "./controls"

export function DevicePicker({
  value,
  set,
}: {
  value: string
  set: (v: string) => void
}) {
  return (
    <div className="am-group am-devices" data-device={value}>
      {[Monitor, Tablet, Smartphone].map((Icon, i) => {
        const label = ["Desktop", "Tablet", "Mobile"][i]
        return (
          <Button
            key={label}
            kind="icon"
            title={label}
            aria-label={label + " preview"}
            aria-pressed={value === label}
            onClick={() => set(label)}
          >
            <Icon />
          </Button>
        )
      })}
    </div>
  )
}
