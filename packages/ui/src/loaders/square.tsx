import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SQUARE_CSS = `
.ld-square {
  width: 100%;
  height: 100%;
  display: block;
  animation: ld-square-turn calc(var(--loader-speed, 1) * 0.85s) cubic-bezier(0.55, 0, 0.45, 1) infinite;
}

.ld-square__shape {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 2;
}

.ld-loader[data-paused="true"] .ld-square {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-square {
    animation: none;
  }
}

@keyframes ld-square-turn {
  0% {
    transform: rotate(0deg) scale(1);
  }

  32% {
    transform: rotate(45deg) scale(0.86);
  }

  65%,
  100% {
    transform: rotate(90deg) scale(1);
  }
}
`;

export function Square(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-square" css={SQUARE_CSS} />
      <svg className="ld-square" viewBox="0 0 24 24">
        <rect className="ld-square__shape" x="5" y="5" width="14" height="14" />
      </svg>
    </Loader>
  );
}
