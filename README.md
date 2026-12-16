# Pixel UI by Pixelcn

This fork of [shadcn/ui](https://github.com/shadcn-ui/ui) includes the [Artifact component library](apps/v4/components/artifact/README.md), Creator Studio and three standalone registry components.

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

The full library is available from `/artifact/source` on a running Pixelcn site. For a standalone component, use its [registry](registry.json) name.

```sh
npx shadcn@latest add d4rkNinja/ui/expandable-sheet
```

## Contributing

Please read the [contributing guide](/CONTRIBUTING.md).

## License

Licensed under the [MIT license](./LICENSE.md).
