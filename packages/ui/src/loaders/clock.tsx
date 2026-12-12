import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const CLOCK_CSS = `
.ld-clock {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-clock__face {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.75;
}

.ld-clock__minute,
.ld-clock__hour {
  stroke: var(--loader-color);
  stroke-width: 1.65;
  stroke-linecap: round;
  transform-box: view-box;
  transform-origin: center;
}

.ld-clock__minute {
  animation: ld-clock-turn calc(1.2s / var(--loader-speed, 1)) linear infinite;
}

.ld-clock__hour {
  opacity: 0.55;
  animation: ld-clock-turn calc(4.8s / var(--loader-speed, 1)) linear infinite;
}

.ld-clock__pin {
  fill: var(--loader-color);
}

.ld-loader[data-paused="true"] .ld-clock__minute,
.ld-loader[data-paused="true"] .ld-clock__hour {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-clock__minute,
  .ld-clock__hour {
    animation: none;
  }
}

@keyframes ld-clock-turn {
  to {
    transform: rotate(360deg);
  }
}
`;

export function Clock(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-clock" css={CLOCK_CSS} />
      <svg className="ld-clock" viewBox="0 0 24 24">
        <circle className="ld-clock__face" cx="12" cy="12" r="8.5" />
        <line className="ld-clock__hour" x1="12" y1="12" x2="15.8" y2="12" />
        <line className="ld-clock__minute" x1="12" y1="12" x2="12" y2="6.6" />
        <circle className="ld-clock__pin" cx="12" cy="12" r="1.05" />
      </svg>
    </Loader>
  );
}
