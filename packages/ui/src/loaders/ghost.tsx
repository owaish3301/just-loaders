import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const GHOST_CSS = `
.ld-ghost {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-ghost__float {
  animation: ld-ghost-bob calc(1.2s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-ghost__body {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-ghost__eye {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: center;
  animation: ld-ghost-blink calc(2.6s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-ghost__shadow {
  fill: var(--loader-color);
  transform-box: view-box;
  transform-origin: 12px 20.6px;
  animation: ld-ghost-shadow calc(1.2s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-loader[data-paused="true"] .ld-ghost__float,
.ld-loader[data-paused="true"] .ld-ghost__eye,
.ld-loader[data-paused="true"] .ld-ghost__shadow {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-ghost__float,
  .ld-ghost__eye,
  .ld-ghost__shadow {
    animation: none;
  }

  .ld-ghost__float {
    transform: translateY(-1px);
  }

  .ld-ghost__shadow {
    opacity: 0.2;
    transform: scale(0.85);
  }
}

@keyframes ld-ghost-bob {
  from {
    transform: translateY(0px);
  }

  to {
    transform: translateY(-2.2px);
  }
}

@keyframes ld-ghost-shadow {
  from {
    transform: scale(1.05);
    opacity: 0.28;
  }

  to {
    transform: scale(0.68);
    opacity: 0.12;
  }
}

@keyframes ld-ghost-blink {
  0%,
  84%,
  94%,
  100% {
    transform: scaleY(1);
  }

  89% {
    transform: scaleY(0.15);
  }
}
`;

export function Ghost(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-ghost" css={GHOST_CSS} />
      <svg className="ld-ghost" viewBox="0 0 24 24">
        <ellipse className="ld-ghost__shadow" cx="12" cy="20.6" rx="4.2" ry="0.95" />
        <g className="ld-ghost__float">
          <path
            className="ld-ghost__body"
            d="M6.5 16.5 V10 A5.5 5.5 0 0 1 17.5 10 V16.5 C16.3 15.3 15.1 17.7 13.8 16.5 C12.6 15.3 11.4 17.7 10.2 16.5 C8.9 15.3 7.7 17.7 6.5 16.5 Z"
          />
          <circle className="ld-ghost__eye" cx="10.1" cy="10.2" r="0.95" />
          <circle className="ld-ghost__eye" cx="13.9" cy="10.2" r="0.95" />
        </g>
      </svg>
    </Loader>
  );
}
