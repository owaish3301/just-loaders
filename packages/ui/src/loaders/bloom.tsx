import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BLOOM_CSS = `
.ld-bloom {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-bloom__petal {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: 50% 85%;
  animation: ld-bloom-pop calc(var(--loader-speed, 1) * 1.2s) ease-in-out infinite;
}

.ld-bloom__arm:nth-child(2) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * -0.2s);
}

.ld-bloom__arm:nth-child(3) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * -0.4s);
}

.ld-bloom__arm:nth-child(4) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * -0.6s);
}

.ld-bloom__arm:nth-child(5) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * -0.8s);
}

.ld-bloom__arm:nth-child(6) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * -1s);
}

.ld-loader[data-paused="true"] .ld-bloom__petal {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bloom__petal {
    animation: none;
    opacity: 0.8;
    transform: scale(0.88);
  }
}

@keyframes ld-bloom-pop {
  0%,
  100% {
    transform: scale(0.58);
    opacity: 0.32;
  }

  50% {
    transform: scale(1);
    opacity: 1;
  }
}
`;

const PETAL_ANGLES = [0, 60, 120, 180, 240, 300] as const;

export function Bloom(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-bloom" css={BLOOM_CSS} />
      <svg className="ld-bloom" viewBox="0 0 24 24">
        {PETAL_ANGLES.map((angle) => (
          <g
            key={angle}
            className="ld-bloom__arm"
            transform={angle ? `rotate(${angle} 12 12)` : undefined}
          >
            <circle className="ld-bloom__petal" cx="12" cy="5.5" r="2.6" />
          </g>
        ))}
      </svg>
    </Loader>
  );
}
