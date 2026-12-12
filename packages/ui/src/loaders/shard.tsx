import type { CSSProperties } from "react";
import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SHARD_CSS = `
.ld-shard {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-shard__orbit {
  transform-box: view-box;
  transform-origin: 12px 12px;
  animation: ld-shard-orbit calc(3.2s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-shard__offset {
  animation: ld-shard-offset calc(3.2s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-shard__wedge {
  fill: var(--loader-color);
  stroke: var(--loader-color);
  stroke-width: 0.25;
  stroke-linejoin: round;
  transform-box: view-box;
  transform-origin: var(--ox) var(--oy);
  animation: ld-shard-wedge calc(3.2s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-shard__orbit,
.ld-loader[data-paused="true"] .ld-shard__offset,
.ld-loader[data-paused="true"] .ld-shard__wedge {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-shard__orbit,
  .ld-shard__offset,
  .ld-shard__wedge {
    animation: none;
  }

  .ld-shard__offset {
    transform: translate(calc(var(--fx) * 1.4px), calc(var(--fy) * 1.4px));
  }
}

@keyframes ld-shard-orbit {
  0%,
  10% {
    transform: rotate(0deg);
  }

  20% {
    transform: rotate(25deg);
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }

  34%,
  58% {
    transform: rotate(90deg);
    animation-timing-function: ease-in-out;
  }

  68% {
    transform: rotate(115deg);
    animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
  }

  82%,
  100% {
    transform: rotate(180deg);
  }
}

@keyframes ld-shard-offset {
  0%,
  10%,
  36%,
  58%,
  84%,
  100% {
    transform: translate(0, 0);
  }

  20%,
  28%,
  68%,
  76% {
    transform: translate(calc(var(--fx) * 1.9px), calc(var(--fy) * 1.9px));
  }
}

@keyframes ld-shard-wedge {
  0%,
  10% {
    transform: rotate(0deg);
  }

  20% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  34%,
  58% {
    transform: rotate(180deg);
    animation-timing-function: ease-in-out;
  }

  68% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  82%,
  100% {
    transform: rotate(360deg);
  }
}
`;

const SHARDS = [
  { points: "12,12 12,6.4 17.6,12", fx: 1, fy: -1, ox: "14.8px", oy: "9.2px" },
  { points: "12,12 17.6,12 12,17.6", fx: 1, fy: 1, ox: "14.8px", oy: "14.8px" },
  { points: "12,12 12,17.6 6.4,12", fx: -1, fy: 1, ox: "9.2px", oy: "14.8px" },
  { points: "12,12 6.4,12 12,6.4", fx: -1, fy: -1, ox: "9.2px", oy: "9.2px" },
] as const;

export function Shard(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-shard" css={SHARD_CSS} />
      <svg className="ld-shard" viewBox="0 0 24 24">
        <g className="ld-shard__orbit">
          {SHARDS.map((s) => (
            <g
              key={s.points}
              className="ld-shard__offset"
              style={{ "--fx": s.fx, "--fy": s.fy } as CSSProperties}
            >
              <polygon
                className="ld-shard__wedge"
                points={s.points}
                style={{ "--ox": s.ox, "--oy": s.oy } as CSSProperties}
              />
            </g>
          ))}
        </g>
      </svg>
    </Loader>
  );
}
