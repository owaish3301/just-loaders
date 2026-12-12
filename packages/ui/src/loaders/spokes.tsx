import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SPOKES_CSS = `
.ld-spokes {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-spokes__arm {
  stroke: var(--loader-color);
  stroke-width: 2;
  stroke-linecap: round;
  opacity: 0.15;
  animation: ld-spokes-fade calc(0.8s / var(--loader-speed, 1)) linear infinite;
}

.ld-spokes__arm:nth-child(1) { animation-delay: calc(-0.7s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(2) { animation-delay: calc(-0.6s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(3) { animation-delay: calc(-0.5s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(4) { animation-delay: calc(-0.4s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(5) { animation-delay: calc(-0.3s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(6) { animation-delay: calc(-0.2s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(7) { animation-delay: calc(-0.1s / var(--loader-speed, 1)); }
.ld-spokes__arm:nth-child(8) { animation-delay: 0s; }

.ld-loader[data-paused="true"] .ld-spokes__arm {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-spokes__arm {
    animation: none;
    opacity: 0.65;
  }
}

@keyframes ld-spokes-fade {
  0% {
    opacity: 1;
  }

  75%,
  100% {
    opacity: 0.15;
  }
}
`;

const SPOKE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315] as const;

export function Spokes(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-spokes" css={SPOKES_CSS} />
      <svg className="ld-spokes" viewBox="0 0 24 24">
        {SPOKE_ANGLES.map((angle) => (
          <line
            key={angle}
            className="ld-spokes__arm"
            x1="12"
            y1="3.5"
            x2="12"
            y2="7.2"
            transform={angle ? `rotate(${angle} 12 12)` : undefined}
          />
        ))}
      </svg>
    </Loader>
  );
}
