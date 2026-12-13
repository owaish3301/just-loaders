import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const THINK_CSS = `
.ld-think {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-think__track,
.ld-think__pulse {
  fill: none;
  stroke: var(--loader-color);
  stroke-linecap: round;
}

.ld-think__track {
  stroke-width: 1.15;
  opacity: 0.16;
}

.ld-think__pulse {
  stroke-width: 1.65;
  stroke-dasharray: 3.2 14;
  stroke-dashoffset: 3.5;
  opacity: 0;
  animation: ld-think-pulse calc(2.4s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-think__node {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0.34;
  transform: scale(0.82);
  animation: ld-think-node calc(2.4s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-think__branch:nth-child(1) .ld-think__node,
.ld-think__branch:nth-child(1) .ld-think__pulse {
  animation-delay: 0s;
}

.ld-think__branch:nth-child(2) .ld-think__node,
.ld-think__branch:nth-child(2) .ld-think__pulse {
  animation-delay: calc(-1.8s / var(--loader-speed, 1));
}

.ld-think__branch:nth-child(3) .ld-think__node,
.ld-think__branch:nth-child(3) .ld-think__pulse {
  animation-delay: calc(-1.2s / var(--loader-speed, 1));
}

.ld-think__branch:nth-child(4) .ld-think__node,
.ld-think__branch:nth-child(4) .ld-think__pulse {
  animation-delay: calc(-0.6s / var(--loader-speed, 1));
}

.ld-think__core {
  fill: var(--loader-color);
  transform-box: view-box;
  transform-origin: 12px 12px;
  animation: ld-think-core calc(0.6s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-think__node,
.ld-loader[data-paused="true"] .ld-think__pulse,
.ld-loader[data-paused="true"] .ld-think__core {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-think__node,
  .ld-think__pulse,
  .ld-think__core {
    animation: none;
  }

  .ld-think__track {
    opacity: 0.24;
  }

  .ld-think__pulse {
    opacity: 0;
  }

  .ld-think__node {
    opacity: 0.65;
    transform: scale(0.92);
  }

  .ld-think__core {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes ld-think-node {
  0%,
  30%,
  100% {
    transform: scale(0.82);
    opacity: 0.34;
  }

  8% {
    transform: scale(1.26);
    opacity: 1;
  }
}

@keyframes ld-think-pulse {
  0%,
  5% {
    stroke-dashoffset: 3.5;
    opacity: 0;
  }

  9% {
    stroke-dashoffset: 1.5;
    opacity: 1;
  }

  22% {
    stroke-dashoffset: -8.5;
    opacity: 0.95;
  }

  27%,
  100% {
    stroke-dashoffset: -10.5;
    opacity: 0;
  }
}

@keyframes ld-think-core {
  0% {
    transform: scale(1.1);
    opacity: 0.96;
  }

  65% {
    transform: scale(0.88);
    opacity: 0.78;
  }

  90% {
    transform: scale(1.16);
    opacity: 1;
  }

  100% {
    transform: scale(1.1);
    opacity: 0.96;
  }
}
`;

const THINK_BRANCHES = [
  { x: 5.6, y: 5.6 },
  { x: 18.4, y: 18.4 },
  { x: 18.4, y: 5.6 },
  { x: 5.6, y: 18.4 },
] as const;

export function Think(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-think" css={THINK_CSS} />
      <svg className="ld-think" viewBox="0 0 24 24">
        {THINK_BRANCHES.map(({ x, y }) => (
          <g key={`${x}-${y}`} className="ld-think__branch">
            <line className="ld-think__track" x1={x} y1={y} x2="12" y2="12" />
            <line
              className="ld-think__pulse"
              x1={x}
              y1={y}
              x2="12"
              y2="12"
              pathLength={10}
            />
            <circle className="ld-think__node" cx={x} cy={y} r="1.45" />
          </g>
        ))}
        <path
          className="ld-think__core"
          d="M12 7.6 Q12.65 11.35 16.4 12 Q12.65 12.65 12 16.4 Q11.35 12.65 7.6 12 Q11.35 11.35 12 7.6 Z"
        />
      </svg>
    </Loader>
  );
}
