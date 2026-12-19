"use client"

import {
  useCallback,
  useLayoutEffect,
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
  const expanded = open ?? local
  const [origin, setOrigin] = useState<CSSProperties>()
  const measure = useCallback(() => {
    const node = anchor.current
    if (!node) return
    const { top, right, bottom, left, width, height } =
      node.getBoundingClientRect()
    if (!width || !height) {
      setOrigin(undefined)
      return
    }
    const style = getComputedStyle(node)
    const radius =
      style.borderRadius || style.borderTopLeftRadius || "var(--control-radius)"
    const inset = [
      top + "px",
      "calc(100% - " + right + "px)",
      "calc(100% - " + bottom + "px)",
      left + "px",
    ].join(" ")
    setOrigin({
      "--screen-origin": "inset(" + inset + " round " + radius + ")",
      "--screen-fill": style.backgroundColor,
    } as CSSProperties)
  }, [])

  // Controlled screens can close directly through their parent. Keep the
  // destination current while open, including after mobile viewport changes.
  useLayoutEffect(() => {
    const node = anchor.current
    if (!expanded || !node) return
    let frame = 0
    function schedule() {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        measure()
      })
    }
    schedule()
    const observer = new ResizeObserver(schedule)
    observer.observe(node)
    window.addEventListener("resize", schedule)
    window.visualViewport?.addEventListener("resize", schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", schedule)
      window.visualViewport?.removeEventListener("resize", schedule)
    }
  }, [expanded, measure])

  function change(next: boolean) {
    measure()
    setLocal(next)
    onOpenChange?.(next)
  }
  return (
    <Dialog.Root open={expanded} onOpenChange={change}>
      <Dialog.Trigger ref={anchor} asChild>
        {trigger}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="am am-fullscreen-backdrop" />
        <Dialog.Content
          aria-describedby={undefined}
          className="am am-fullscreen"
          style={origin}
        >
          <div className="am-fullscreen-scroll">
            <div className="am-fullscreen-frame">
              <header>
                <Dialog.Title>{title}</Dialog.Title>
                <Dialog.Close type="button" aria-label="Close expanded screen">
                  <Minimize2 />
                </Dialog.Close>
              </header>
              <div className="am-fullscreen-body">{children}</div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
