import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const HOURGLASS_CSS = `
.ld-hourglass {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-hourglass__spin {
  transform-box: view-box;
  transform-origin: center;
  animation: ld-hourglass-flip calc(1.8s / var(--loader-speed, 1)) infinite;
}

.ld-hourglass__frame {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-hourglass__sand-top,
.ld-hourglass__sand-bottom {
  fill: var(--loader-color);
  transform-box: view-box;
}

.ld-hourglass__sand-top {
  transform-origin: 12px 10.6px;
  animation: ld-hourglass-top calc(1.8s / var(--loader-speed, 1)) linear infinite;
}

.ld-hourglass__sand-bottom {
  transform-origin: 12px 17.8px;
  animation: ld-hourglass-bottom calc(1.8s / var(--loader-speed, 1)) linear infinite;
}

.ld-hourglass__stream {
  stroke: var(--loader-color);
  stroke-width: 1.2;
  stroke-linecap: round;
  animation: ld-hourglass-stream calc(1.8s / var(--loader-speed, 1)) linear infinite;
}

.ld-loader[data-paused="true"] .ld-hourglass__spin,
.ld-loader[data-paused="true"] .ld-hourglass__sand-top,
.ld-loader[data-paused="true"] .ld-hourglass__sand-bottom,
.ld-loader[data-paused="true"] .ld-hourglass__stream {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-hourglass__spin,
  .ld-hourglass__sand-top,
  .ld-hourglass__sand-bottom,
  .ld-hourglass__stream {
    animation: none;
  }

  .ld-hourglass__sand-top,
  .ld-hourglass__sand-bottom {
    transform: scale(0.65);
  }
}

@keyframes ld-hourglass-flip {
  0%,
  72% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.6, 0, 0.4, 1);
  }

  100% {
    transform: rotate(180deg);
  }
}

@keyframes ld-hourglass-top {
  0% {
    transform: scale(1);
  }

  68%,
  100% {
    transform: scale(0.05);
  }
}

@keyframes ld-hourglass-bottom {
  0% {
    transform: scale(0.05);
  }

  68%,
  100% {
    transform: scale(1);
  }
}

@keyframes ld-hourglass-stream {
  0%,
  64% {
    opacity: 0.75;
  }

  70%,
  100% {
    opacity: 0;
  }
}
`;

export function Hourglass(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-hourglass" css={HOURGLASS_CSS} />
      <svg className="ld-hourglass" viewBox="0 0 24 24">
        <g className="ld-hourglass__spin">
          <path
            className="ld-hourglass__frame"
            d="M6.5 4.5 H17.5 M6.5 19.5 H17.5 M8 4.5 V7.5 C8 10 12 11.4 12 12 C12 12.6 8 14 8 16.5 V19.5 M16 4.5 V7.5 C16 10 12 11.4 12 12 C12 12.6 16 14 16 16.5 V19.5"
          />
          <path className="ld-hourglass__sand-top" d="M9.4 6.6 H14.6 L12 10.6 Z" />
          <line className="ld-hourglass__stream" x1="12" y1="11.6" x2="12" y2="17" />
          <path className="ld-hourglass__sand-bottom" d="M9.4 17.8 H14.6 L12 13.8 Z" />
        </g>
      </svg>
    </Loader>
  );
}
