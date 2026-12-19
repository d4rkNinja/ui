"use client"

import {
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react"
import { Minimize2 } from "lucide-react"
import { Dialog } from "radix-ui"

/** Pass a single focusable trigger that forwards its ref to a button. */
export function ExpandableScreen({
  trigger,
  title,
  children,
  open,
  onOpenChange,
}: {
  trigger: ReactElement
  title: string
  children: ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const anchor = useRef<HTMLButtonElement>(null)
  const [local, setLocal] = useState(false)
  const [origin, setOrigin] = useState<string>()
  const [fill, setFill] = useState<string>()
  function change(next: boolean) {
    const node = anchor.current
    if (node) {
      const box = node.getBoundingClientRect()
      const style = getComputedStyle(node)
      const radius = style.borderTopLeftRadius || "var(--control-radius)"
      setFill(style.backgroundColor)
      setOrigin(
        box.width && box.height
          ? "inset(" +
              box.top +
              "px calc(100% - " +
              box.right +
              "px) calc(100% - " +
              box.bottom +
              "px) " +
              box.left +
              "px round " +
              radius +
              ")"
          : undefined
      )
    }
    setLocal(next)
    onOpenChange?.(next)
  }
  return (
    <Dialog.Root open={open ?? local} onOpenChange={change}>
      <Dialog.Trigger ref={anchor} asChild>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="am am-fullscreen-backdrop" />
        <Dialog.Content
          aria-describedby={undefined}
          className="am am-fullscreen"
          style={
            {
              "--screen-origin": origin,
              "--screen-fill": fill,
            } as CSSProperties
          }
        >
          <div className="am-fullscreen-frame">
            <header>
              <Dialog.Title>{title}</Dialog.Title>
              <Dialog.Close type="button" aria-label="Close expanded screen">
                <Minimize2 />
              </Dialog.Close>
            </header>
            <div className="am-fullscreen-body">{children}</div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
