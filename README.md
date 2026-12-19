# Pixel UI by Pixelcn

[Live site](https://d4rkninja.github.io/ui/) · [Components](https://d4rkninja.github.io/ui/artifact/#components) · [Creator Studio](https://d4rkninja.github.io/ui/artifact/#studio) · [Download source](https://d4rkninja.github.io/ui/artifact-source.zip)

Pixelcn is a React component library built on [shadcn/ui](https://github.com/shadcn-ui/ui). Browse live examples, adjust light and dark themes in Creator Studio, and download the source for your app.

![Pixelcn homepage with animated green rings and interactive print controls](docs/images/pixelcn.png)

## Explore the library

Start with [Button](https://d4rkninja.github.io/ui/artifact/#button), [Input](https://d4rkninja.github.io/ui/artifact/#input) and [Dropdown Menu](https://d4rkninja.github.io/ui/artifact/#dropdown-menu). See the [design system](docs/system/README.md) for implementation guidance.

Compact is the default density. To give controls more room, choose Balanced or Comfortable under Dimensions in Creator Studio.

Open the [component library](https://d4rkninja.github.io/ui/artifact/#components). Filter by category or press Ctrl K or ⌘ K to search. Select a caption to see variants and example code.

![Component library showing the graphic identity card, technical information card and specimen card](docs/images/library.png)

## Creator Studio

Open [Press Room](https://d4rkninja.github.io/ui/artifact/#studio/press-room) to try the print editor. Drag the contours or use the arrow keys to move the sun. Change the palette, typography, spacing and motion, then export the theme as CSS, design tokens or a shadcn theme.

![Creator Studio in dark mode with theme controls, a print preview and SVG export](docs/images/creator-studio.png)

See the [Artifact guide](apps/v4/components/artifact/README.md) for setup, examples and testing.

## Agent skills

- [Pixel UI](skills/pixel-ui/SKILL.md) covers [component selection](skills/pixel-ui/references/components.md), installation and [theme tokens](skills/pixel-ui/references/tokens.md).
- [Pixelcn Overlays](skills/pixelcn-overlays/SKILL.md) covers the expandable sheet, drawer and sidebar for shadcn projects.

Install either skill from this repository with a compatible skills CLI.

```sh
npx skills add d4rkNinja/ui --skill pixel-ui
npx skills add d4rkNinja/ui --skill pixelcn-overlays
```

Try “Use $pixel-ui to build a searchable records table with a details sheet and a matching dark theme.”

## Components

[Download the full library](https://d4rkninja.github.io/ui/artifact-source.zip) as a ZIP. For a standalone component, use its [registry](registry.json) name.

```sh
npx shadcn@latest add d4rkNinja/ui/expandable-sheet
```

## Contributing

Please read the [contributing guide](/CONTRIBUTING.md).

## License

Licensed under the [MIT license](./LICENSE.md).
