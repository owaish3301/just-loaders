import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const RICOCHET_CSS = `
.ld-ricochet {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-ricochet__wall {
  stroke: var(--loader-color);
  stroke-width: 1.5;
  stroke-linecap: round;
  opacity: 0.22;
}

.ld-ricochet__wall--left {
  animation: ld-ricochet-flash calc(1.2s / var(--loader-speed, 1)) ease-out infinite;
}

.ld-ricochet__wall--right {
  animation: ld-ricochet-flash calc(1.2s / var(--loader-speed, 1)) ease-out infinite;
  animation-delay: calc(-0.6s / var(--loader-speed, 1));
}

.ld-ricochet__wall--bottom {
  animation: ld-ricochet-flash calc(1.8s / var(--loader-speed, 1)) ease-out infinite;
  animation-delay: calc(-1.35s / var(--loader-speed, 1));
}

.ld-ricochet__wall--top {
  animation: ld-ricochet-flash calc(1.8s / var(--loader-speed, 1)) ease-out infinite;
  animation-delay: calc(-0.45s / var(--loader-speed, 1));
}

.ld-ricochet__x {
  animation: ld-ricochet-x calc(1.2s / var(--loader-speed, 1)) linear infinite;
}

.ld-ricochet__y {
  animation: ld-ricochet-y calc(1.8s / var(--loader-speed, 1)) linear infinite;
  animation-delay: calc(-0.45s / var(--loader-speed, 1));
}

.ld-ricochet__ball {
  fill: var(--loader-color);
}

.ld-loader[data-paused="true"] .ld-ricochet__wall,
.ld-loader[data-paused="true"] .ld-ricochet__x,
.ld-loader[data-paused="true"] .ld-ricochet__y {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-ricochet__wall,
  .ld-ricochet__x,
  .ld-ricochet__y {
    animation: none;
  }

  .ld-ricochet__wall {
    opacity: 0.4;
  }
}

@keyframes ld-ricochet-flash {
  0%,
  100% {
    opacity: 0.22;
  }

  6% {
    opacity: 1;
  }

  35% {
    opacity: 0.22;
  }
}

@keyframes ld-ricochet-x {
  0%,
  100% {
    transform: translateX(-6.25px);
  }

  50% {
    transform: translateX(6.25px);
  }
}

@keyframes ld-ricochet-y {
  0%,
  100% {
    transform: translateY(-6.25px);
  }

  50% {
    transform: translateY(6.25px);
  }
}
`;

export function Ricochet(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-ricochet" css={RICOCHET_CSS} />
      <svg className="ld-ricochet" viewBox="0 0 24 24">
        <line className="ld-ricochet__wall ld-ricochet__wall--top" x1="4" y1="4" x2="20" y2="4" />
        <line className="ld-ricochet__wall ld-ricochet__wall--right" x1="20" y1="4" x2="20" y2="20" />
        <line className="ld-ricochet__wall ld-ricochet__wall--bottom" x1="4" y1="20" x2="20" y2="20" />
        <line className="ld-ricochet__wall ld-ricochet__wall--left" x1="4" y1="4" x2="4" y2="20" />
        <g className="ld-ricochet__x">
          <g className="ld-ricochet__y">
            <circle className="ld-ricochet__ball" cx="12" cy="12" r="1.75" />
          </g>
        </g>
      </svg>
    </Loader>
  );
}
