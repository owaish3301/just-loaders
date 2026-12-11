import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BLOOM_CSS = `
.ld-bloom {
  position: relative;
  width: 100%;
  height: 100%;
}

.ld-bloom__arm {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
}

.ld-bloom__arm:nth-child(2) { transform: rotate(90deg); }
.ld-bloom__arm:nth-child(3) { transform: rotate(180deg); }
.ld-bloom__arm:nth-child(4) { transform: rotate(270deg); }

.ld-bloom__petal {
  width: 18%;
  height: 18%;
  margin-top: 8%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-bloom-pop calc(var(--loader-speed, 1) * 1.1s) ease-in-out infinite;
}

.ld-bloom__arm:nth-child(2) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * 0.12s);
}

.ld-bloom__arm:nth-child(3) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * 0.24s);
}

.ld-bloom__arm:nth-child(4) .ld-bloom__petal {
  animation-delay: calc(var(--loader-speed, 1) * 0.36s);
}

.ld-loader[data-paused="true"] .ld-bloom__petal {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bloom__petal {
    animation: none;
    opacity: 0.75;
  }
}

@keyframes ld-bloom-pop {
  0%,
  100% {
    transform: scale(0.45);
    opacity: 0.3;
  }

  50% {
    transform: scale(1);
    opacity: 1;
  }
}
`;

export function Bloom(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-bloom" css={BLOOM_CSS} />
      <span className="ld-bloom">
        <span className="ld-bloom__arm">
          <span className="ld-bloom__petal" />
        </span>
        <span className="ld-bloom__arm">
          <span className="ld-bloom__petal" />
        </span>
        <span className="ld-bloom__arm">
          <span className="ld-bloom__petal" />
        </span>
        <span className="ld-bloom__arm">
          <span className="ld-bloom__petal" />
        </span>
      </span>
    </Loader>
  );
}
