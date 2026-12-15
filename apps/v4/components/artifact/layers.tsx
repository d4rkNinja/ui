"use client"

import { useState, type ReactNode } from "react"
import { ChevronDown, X } from "lucide-react"
import { Collapsible as Disclosure, Portal } from "radix-ui"
import { toast, Toaster } from "sonner"

import { ActionText, Button } from "./controls"
import { Notice, Overlay, type Surface } from "./surfaces"

export { Hint as Tooltip } from "./controls"
export {
  ActionBar as Menubar,
  ActionMenu as DropdownMenu,
  Annotation as Popover,
  Chapters as Accordion,
  Confirm as AlertDialog,
  ContextActions as ContextMenu,
  IndexTabs as Tabs,
  Notice as Alert,
  Notifications as Toast,
  Overlay as Dialog,
  Palette as Command,
  Portrait as Avatar,
  Profile as HoverCard,
  Scroll as ScrollArea,
  Slides as Carousel,
  Split as Resizable,
  Tray as Drawer,
} from "./surfaces"

export function Sheet(props: Surface) {
  return <Overlay {...props} sheet />
}

export function Collapsible({
  title,
  children,
  defaultOpen,
  disabled,
}: {
  title: string
  children: ReactNode
  defaultOpen?: boolean
  disabled?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen ?? false)
  return (
    <Disclosure.Root
      className="am-fold"
      open={open}
      onOpenChange={setOpen}
      disabled={disabled}
    >
      <Disclosure.Trigger>
        <ActionText>{title}</ActionText>
        <ChevronDown />
      </Disclosure.Trigger>
      <Disclosure.Content forceMount inert={!open}>
        <div className="am-disclosure">
          <div>{children}</div>
        </div>
      </Disclosure.Content>
    </Disclosure.Root>
  )
}

// A toaster ID prevents a notification from also appearing in the host app's default Toaster.
export function Sonner({ id }: { id: string }) {
  return (
    <Portal.Root asChild>
      <Toaster
        id={id}
        className="am am-sonner"
        containerAriaLabel="Edition notifications"
        hotkey={["altKey", "KeyN"]}
        toastOptions={{ unstyled: true }}
        offset="var(--space-5)"
        mobileOffset="var(--space-3)"
      />
    </Portal.Root>
  )
}
type Tone = "success" | "error" | "warning" | "info"
export function notify(
  toasterId: string,
  message: string,
  tone: Tone = "info"
) {
  return toast.custom(
    (id) => (
      <div className="am-dispatch">
        <Notice tone={tone}>{message}</Notice>
        <Button
          kind="icon"
          aria-label="Dismiss notification"
          onClick={() => toast.dismiss(id)}
        >
          <X />
        </Button>
      </div>
    ),
    { toasterId }
  )
}
