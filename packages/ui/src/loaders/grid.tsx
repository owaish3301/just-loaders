import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const GRID_CSS = `
.ld-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14%;
  width: 84%;
  height: 84%;
}

.ld-grid__cell {
  background: var(--loader-color);
  animation: ld-grid-blink calc(var(--loader-speed, 1) * 1.35s) ease-in-out infinite;
}

.ld-grid__cell:nth-child(1) { animation-delay: calc(var(--loader-speed, 1) * -1.2s); }
.ld-grid__cell:nth-child(2) { animation-delay: calc(var(--loader-speed, 1) * -1.05s); }
.ld-grid__cell:nth-child(3) { animation-delay: calc(var(--loader-speed, 1) * -0.9s); }
.ld-grid__cell:nth-child(6) { animation-delay: calc(var(--loader-speed, 1) * -0.75s); }
.ld-grid__cell:nth-child(5) { animation-delay: calc(var(--loader-speed, 1) * -0.6s); }
.ld-grid__cell:nth-child(4) { animation-delay: calc(var(--loader-speed, 1) * -0.45s); }
.ld-grid__cell:nth-child(7) { animation-delay: calc(var(--loader-speed, 1) * -0.3s); }
.ld-grid__cell:nth-child(8) { animation-delay: calc(var(--loader-speed, 1) * -0.15s); }
.ld-grid__cell:nth-child(9) { animation-delay: 0s; }

.ld-loader[data-paused="true"] .ld-grid__cell {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-grid__cell {
    animation: none;
    opacity: 0.72;
  }
}

@keyframes ld-grid-blink {
  0%,
  55%,
  100% {
    opacity: 0.18;
  }

  22% {
    opacity: 1;
  }
}
`;

export function Grid(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-grid" css={GRID_CSS} />
      <span className="ld-grid">
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
        <span className="ld-grid__cell" />
      </span>
    </Loader>
  );
}
