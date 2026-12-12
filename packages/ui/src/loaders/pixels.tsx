import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const PIXELS_CSS = `
.ld-pixels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16%;
  width: 76%;
  height: 76%;
}

.ld-pixels__cell {
  background: var(--loader-color);
  animation: ld-pixels-chase calc(var(--loader-speed, 1) * 1s) ease-in-out infinite;
}

.ld-pixels__cell:nth-child(1) { animation-delay: calc(var(--loader-speed, 1) * -0.75s); }
.ld-pixels__cell:nth-child(2) { animation-delay: calc(var(--loader-speed, 1) * -0.5s); }
.ld-pixels__cell:nth-child(4) { animation-delay: calc(var(--loader-speed, 1) * -0.25s); }
.ld-pixels__cell:nth-child(3) { animation-delay: 0s; }

.ld-loader[data-paused="true"] .ld-pixels__cell {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-pixels__cell {
    animation: none;
    opacity: 0.75;
    transform: none;
  }
}

@keyframes ld-pixels-chase {
  0%,
  55%,
  100% {
    opacity: 0.18;
    transform: scale(0.84);
  }

  20% {
    opacity: 1;
    transform: scale(1);
  }
}
`;

export function Pixels(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-pixels" css={PIXELS_CSS} />
      <span className="ld-pixels">
        <span className="ld-pixels__cell" />
        <span className="ld-pixels__cell" />
        <span className="ld-pixels__cell" />
        <span className="ld-pixels__cell" />
      </span>
    </Loader>
  );
}
