# Just Loaders

**32 zero-dependency React + SVG/CSS loaders you copy as a single file.**

**[Browse Live Gallery →](https://justloaders.owaish.codes)** · **[Documentation →](https://justloaders.owaish.codes/docs)** · **[llms.txt →](https://justloaders.owaish.codes/llms.txt)**

No package to install, no runtime dependencies, and no CSS framework lock-in. Pick any loader on **[justloaders.owaish.codes](https://justloaders.owaish.codes)**, copy its standalone `.tsx` file into your React project, and style it with `color`, Tailwind `text-*` classes, or plain CSS.

## Why Just Loaders

- **One file, zero install:** Every loader on the site copies as a self-contained `.tsx` file with its own types, accessible status shell, and scoped styles.
- **Follows `currentColor`:** Works seamlessly inside buttons, inline text, or Tailwind classes like `className="text-blue-600"`.
- **Accessible by default:** Every loader renders `role="status"` with a visually hidden `label`, hides the graphic from screen readers (`aria-hidden`), and respects `prefers-reduced-motion: reduce`.
- **SSR-safe & React 18/19 ready:** Injects scoped `.ld-*` CSS directly in JSX—works in React 18 and 19, and React 19 deduplicates repeated instances automatically via `href`/`precedence`.
- **Playback speed control:** `speed` works like real playback speed (`1.5` is 1.5× faster, `0.5` is half speed), plus `paused` support.

## Usage

Copy any loader from **[justloaders.owaish.codes](https://justloaders.owaish.codes)** or fetch a standalone file directly:

```sh
curl -fsSL https://justloaders.owaish.codes/raw/spinner.tsx -o spinner.tsx
```

Then import and render it:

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

## Loaders (32)

`Bars` · `Bike` · `Bloom` · `Cat` · `Chomp` · `Clock` · `Coffee` · `Comet` · `Dollar` · `Dots` · `Ghost` · `Grid` · `Hourglass` · `Invoke` · `Loop` · `Orbit` · `Read` · `Ricochet` · `Ring` · `Ripple` · `Rise` · `Rocket` · `Search` · `Shard` · `Skeleton` · `Spinner` · `Spokes` · `Stream` · `Sweep` · `Synapse` · `Terminal` · `Typing`

Source files live in [`packages/ui/src/loaders/`](packages/ui/src/loaders), with dedicated docs and live previews at [justloaders.owaish.codes/docs/loaders](https://justloaders.owaish.codes/docs/loaders). For AI coding assistants, see [`llms.txt`](https://justloaders.owaish.codes/llms.txt) and [`llms-full.txt`](https://justloaders.owaish.codes/llms-full.txt).

## Local Development

Requirements: **Node.js >= 24** and **pnpm 11** (`corepack enable` or install `pnpm`).

```sh
pnpm install
pnpm dev          # Start the Next.js app (gallery + /docs)
pnpm check-types  # Run TypeScript checks across all packages
pnpm lint         # Run ESLint (--max-warnings 0)
pnpm build        # Build the Next.js app for production
```

### Monorepo Layout

- `apps/web` — The **Just Loaders** gallery, interactive inspector, `/docs` documentation, and single-file copy generator
- `packages/ui` — `@repo/ui` loader components and shared `Loader` shell
- `packages/eslint-config`, `packages/typescript-config` — Shared tooling configs

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a PR.

## License

[MIT](LICENSE) © 2026 Owaish
