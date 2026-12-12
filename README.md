# Just Loaders

**37 zero-dependency React + SVG/CSS loaders you copy as a single file.**

No package to install, no runtime dependencies, and no CSS framework lock-in. Copy any loader file straight into your React project, import it, and style it with `color`, Tailwind `text-*` classes, or plain CSS.

## Why Just Loaders

- **One file, zero install:** Every loader on the site copies as a self-contained `.tsx` file with its own types, accessible status shell, and scoped styles.
- **Follows `currentColor`:** Works seamlessly inside buttons, inline text, or Tailwind classes like `className="text-blue-600"`.
- **Accessible by default:** Every loader renders `role="status"` with a visually hidden `label`, hides the graphic from screen readers (`aria-hidden`), and respects `prefers-reduced-motion: reduce`.
- **SSR-safe styles:** Injects scoped `.ld-*` CSS with `<style href={id} precedence="default">` so React 19 deduplicates repeated instances automatically.
- **Playback speed control:** `speed` works like real playback speed (`1.5` is 1.5× faster, `0.5` is half speed), plus `paused` support.

## Usage

```tsx
import { Spinner } from "./spinner";

export function SaveButton({ saving }: { saving: boolean }) {
  return (
    <button type="button" disabled={saving}>
      {saving ? <Spinner size={16} label="Saving" /> : null}
      {saving ? "Saving" : "Save changes"}
    </button>
  );
}
```

## Shared Props

Every loader accepts the exact same `LoaderProps`:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number \| string` | `1em` | Numbers become pixels (`24` → `24px`); strings pass through as any CSS length. |
| `color` | `string` | `currentColor` | Written to `--loader-color`. Inherits surrounding text color by default. |
| `speed` | `number \| string` | `1` | Playback speed multiplier (`0.5` = slower, `1.5` = faster). |
| `label` | `string` | `"Loading"` | Visually hidden accessible status label announced to screen readers. |
| `paused` | `boolean` | `false` | Pauses all loader animations when `true`. |
| `className` | `string` | — | Forwarded onto the root `role="status"` element. |
| `style` | `CSSProperties` | — | Applied on the root element after the `--loader-*` CSS variables. |

## Loaders (37)

`Atom` · `Bars` · `Bike` · `Bloom` · `Bounce` · `Cat` · `Chomp` · `Clock` · `Coffee` · `Comet` · `Cross` · `Dash` · `Dots` · `DualRing` · `Flip` · `Ghost` · `Grid` · `Helix` · `Hourglass` · `Ladder` · `Loop` · `Orbit` · `Pixels` · `Pulse` · `Ring` · `Ripple` · `Rocket` · `Skeleton` · `Spinner` · `Spokes` · `Square` · `Steps` · `Sweep` · `Triangle` · `Typing` · `Wave` · `Zigzag`

Source files live in [`packages/ui/src/loaders/`](packages/ui/src/loaders).

## Local Development

Requirements: **Node.js >= 24** and **pnpm 11** (`corepack enable` or install `pnpm`).

```sh
pnpm install
pnpm dev          # Start web gallery and docs apps
pnpm check-types  # Run TypeScript checks across all packages
pnpm lint         # Run ESLint (--max-warnings 0)
pnpm build        # Build all Next.js apps for production
```

### Monorepo Layout

- `apps/web` — The **Just Loaders** gallery, interactive inspector, and single-file copy generator
- `apps/docs` — Minimal docs stub app
- `packages/ui` — `@repo/ui` loader components and shared `Loader` shell
- `packages/eslint-config`, `packages/typescript-config` — Shared tooling configs

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR.

## License

[MIT](LICENSE) © 2026 Owaish
