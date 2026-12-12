import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const COFFEE_CSS = `
.ld-coffee {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-coffee__cup,
.ld-coffee__handle,
.ld-coffee__steam,
.ld-coffee__base {
  fill: none;
  stroke: var(--loader-color);
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-coffee__cup {
  stroke-width: 1.65;
}

.ld-coffee__handle {
  stroke-width: 1.5;
}

.ld-coffee__base {
  stroke-width: 1.4;
  opacity: 0.35;
}

.ld-coffee__steam {
  stroke-width: 1.35;
  stroke-dasharray: 44 120;
  animation: ld-coffee-rise calc(1.6s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-coffee__steam--2 {
  animation-delay: calc(-0.53s / var(--loader-speed, 1));
}

.ld-coffee__steam--3 {
  animation-delay: calc(-1.06s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-coffee__steam {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-coffee__steam {
    animation: none;
    stroke-dasharray: none;
    opacity: 0.55;
  }
}

@keyframes ld-coffee-rise {
  0% {
    stroke-dashoffset: 45;
    opacity: 0;
  }

  22% {
    opacity: 0.85;
  }

  75% {
    opacity: 0.65;
  }

  100% {
    stroke-dashoffset: -102;
    opacity: 0;
  }
}
`;

export function Coffee(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-coffee" css={COFFEE_CSS} />
      <svg className="ld-coffee" viewBox="0 0 24 24">
        <path
          className="ld-coffee__steam ld-coffee__steam--1"
          pathLength={100}
          d="M7.5 8.8 C6.1 7.2 8.9 5.4 7.5 3.4"
        />
        <path
          className="ld-coffee__steam ld-coffee__steam--2"
          pathLength={100}
          d="M10.5 8.8 C8.9 6.8 12.1 4.8 10.5 2.4"
        />
        <path
          className="ld-coffee__steam ld-coffee__steam--3"
          pathLength={100}
          d="M13.5 8.8 C12.1 7.2 14.9 5.4 13.5 3.4"
        />
        <path
          className="ld-coffee__cup"
          d="M5 10.5 H16 V16.4 C16 18.6 14.2 20.4 12 20.4 H9 C6.8 20.4 5 18.6 5 16.4 Z"
        />
        <path
          className="ld-coffee__handle"
          d="M16 12 H18 C19.3 12 20.2 12.9 20.2 14.2 C20.2 15.5 19.3 16.4 18 16.4 H16"
        />
        <line className="ld-coffee__base" x1="4" y1="20.8" x2="17" y2="20.8" />
      </svg>
    </Loader>
  );
}
