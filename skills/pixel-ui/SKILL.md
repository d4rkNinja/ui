---
name: pixel-ui
description: Choose, compose, install and theme Pixel UI (Pixelcn Artifact) React components. Use for Pixelcn screens, component selection, Creator Studio presets, Tailwind and shadcn token mappings, or debugging Pixelcn control states and motion.
---

# Pixel UI

Identify the user's task and the installed API first. Check imports, CSS entry points and existing theme overrides before adding a second copy.

- **Choosing a component or building a screen** — read [Component choices](references/components.md). Match the interaction, then check the implementation and its example for props.
- **Brand, density, motion or contrast** — read [Theme tokens](references/tokens.md). Use the same preset for components and portals.
- **Installing** — follow the path below that matches the project.

## Choose an installation path

The full library lives in [apps/v4/components/artifact](https://github.com/d4rkNinja/ui/tree/main/apps/v4/components/artifact). In this repo, import from `@/components/artifact`. Use `index.ts` for the public API, `usage.ts` for copyable examples and the corresponding source file for exact prop types. Replace example state and fixtures with app data.

For another React 19 and Tailwind v4 project, use the source ZIP from `/artifact/source` on the running Pixelcn site. Follow its README for dependencies, avatars and Preflight. Keep the CSS imports together. The barrel already imports `artifact.css`. When importing individual modules, load the stylesheet globally so portaled elements receive it. Apply exported theme CSS after the component styles.

Only `expandable-sheet`, `expandable-drawer` and `expandable-sidebar` are standalone shadcn registry items. For example, run `npx shadcn@latest add d4rkNinja/ui/expandable-sheet` in an initialized project. These ports use host theme utilities and their own APIs. The registry Sheet takes SheetTrigger and SheetContent children. The Artifact Sheet takes trigger, title and children.

## Start with a working composition

This example assumes the downloaded folder is next to the file.

```tsx
"use client"

import { Button, Input, Sheet } from "./artifact"

export function Filters() {
  return (
    <div className="am" data-size="medium">
      <Sheet title="Filter records" trigger={<Button kind="quiet">Filters</Button>}>
        <Input label="Owner" name="owner" />
      </Sheet>
    </div>
  )
}
```

## Check the result

- Compare idle, hover, focus-visible, pressed, selected and disabled states. Quiet and icon buttons should clear on pointer exit. Use an accessible name for icon-only actions.
- Test keyboard navigation, Escape, focus return, touch and reduced motion for the interactions you changed. Check light and dark portals and narrow containers.
- In a repository checkout, run the relevant checks from `apps/v4/components/artifact`. Run `node build.mjs` before `node control-states-test.mjs`. Use `node theme-test.mjs` for token changes and `node motion-test.mjs` for overlays with the gallery on port 4000. Check the host app directly when working from a download.
