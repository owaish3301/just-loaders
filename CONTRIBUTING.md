# Contributing to Just Loaders

Thanks for helping make **Just Loaders** better!

## Loader Conventions

Every loader in [`packages/ui/src/loaders/`](packages/ui/src/loaders) is designed to work both inside this monorepo and when pasted as a standalone file into any React app:

1. **Zero dependencies & pure SVG/CSS:** Do not add runtime libraries (`framer-motion`, `react-spinners`, etc.) or copy third-party SVG/CSS. Keep geometry and keyframes original and MIT-compatible.
2. **One file per loader, no hooks:** Use a named export only, no `"use client"`, no React hooks, and no separate `.css` / `.module.css` files.
3. **Use the shared shell:** Wrap graphics in `<Loader {...props}>` and inject CSS with `<StyleTag id="ld-style-<name>" css={...} />`.
4. **Prefix all classes with `ld-`:** Scope selectors (e.g., `.ld-orbit__dot`) so pasted files never collide with host styles.
5. **Respect CSS variables & states:**
   - Color: `var(--loader-color)` (defaults to `currentColor`)
   - Speed: divide durations and delays by `var(--loader-speed, 1)`, e.g. `calc(1.2s / var(--loader-speed, 1))`
   - Paused: handle `.ld-loader[data-paused="true"] ... { animation-play-state: paused; }`
   - Reduced motion: ensure `@media (prefers-reduced-motion: reduce)` leaves a clean, readable static frame
6. **Register in the gallery:** Add new loaders to [`apps/web/app/catalog.ts`](apps/web/app/catalog.ts).

## Submitting Changes

```sh
pnpm install
pnpm check-types
pnpm lint
pnpm build
```

Make sure all three checks pass with zero warnings before opening a pull request.
