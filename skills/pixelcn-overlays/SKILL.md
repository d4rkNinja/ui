---
name: pixelcn-overlays
description: Install or adapt the standalone Pixelcn expandable sheet, drawer and sidebar from the d4rkNinja/ui shadcn registry. Use for trigger morphs, collapsible rails and debugging these three registry ports.
---

# Pixelcn overlays

Choose the sheet for an edge inspector, the drawer for a draggable bottom surface, or the sidebar for persistent navigation. These standalone ports use host Tailwind colors. For the full Artifact library, use its source download and the Pixel UI guide.

## Install

In a shadcn-initialized React 19 and Tailwind v4 project, run the command for the chosen item. Sheet and drawer also use tw-animate-css. Adjust imports to match the configured UI alias.

```bash
npx shadcn@latest add d4rkNinja/ui/expandable-sheet
npx shadcn@latest add d4rkNinja/ui/expandable-drawer
npx shadcn@latest add d4rkNinja/ui/expandable-sidebar
```

The sheet uses radix-ui and the drawer uses vaul. All three use lucide-react. The registry supplies CSS for the two overlays. Each overlay includes its own motion hook.

## Use

### Side sheet

```tsx
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/expandable-sheet"

<Sheet>
  <SheetTrigger asChild>
    <button type="button">Open sheet</button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Plate record</SheetTitle>
      <SheetDescription>Cotton rag, 240 gsm.</SheetDescription>
    </SheetHeader>
    <p>Your content.</p>
  </SheetContent>
</Sheet>
```

### Bottom drawer

```tsx
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/expandable-drawer"

<Drawer>
  <DrawerTrigger asChild>
    <button type="button">Open drawer</button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Export format</DrawerTitle>
      <DrawerDescription>Pick a format.</DrawerDescription>
    </DrawerHeader>
    <p>Your content.</p>
  </DrawerContent>
</Drawer>
```

### Workspace rail

Switch between expanded labels and collapsed icons
with a sections disclosure (`items`, `counts`, `defaultCollapsed`,
`onChange`). On mobile pair it with the sheet above.

```tsx
import { ExpandableSidebar } from "@/components/ui/expandable-sidebar"

<ExpandableSidebar items={["Overview", "Collections", "Plates"]} counts={{ Plates: 24 }} />
```

## Preserve behavior

- Keep the trigger focusable and give the panel a title. With asChild, pass a single element that forwards props and refs.
- Keep the display-contents wrapper and data-expandable-panel attribute. Capture measures the trigger before the portal mounts. The hook measures the panel two frames later and layers a one-shot animation over normal placement.
- Tune --edge-time and --ease-edge on [data-expandable-panel]. Leave focus, Escape and dismissal with the primitive. Check drag dismissal on the drawer and focus return on both panels.
- Reduced motion and keyboard focus skip the morph. Verify rapid open and close, resize, icon-only triggers and the fallback slide.
- The sidebar expects unique item labels. It starts with the first item selected. Wire onChange to the destination and check collapsed labels and counts.
