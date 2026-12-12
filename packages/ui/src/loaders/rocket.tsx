import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const ROCKET_CSS = `
.ld-rocket {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-rocket__ship {
  animation: ld-rocket-shake calc(0.18s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-rocket__body {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.5;
  stroke-linejoin: round;
}

.ld-rocket__fin,
.ld-rocket__window,
.ld-rocket__flame {
  fill: var(--loader-color);
}

.ld-rocket__flame {
  transform-box: view-box;
  transform-origin: 12px 15.2px;
  animation: ld-rocket-flame calc(0.18s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-rocket__star {
  stroke: var(--loader-color);
  stroke-width: 1.25;
  stroke-linecap: round;
  animation: ld-rocket-star calc(0.65s / var(--loader-speed, 1)) linear infinite;
}

.ld-rocket__star:nth-child(2) {
  animation-delay: calc(-0.32s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-rocket__ship,
.ld-loader[data-paused="true"] .ld-rocket__flame,
.ld-loader[data-paused="true"] .ld-rocket__star {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-rocket__ship,
  .ld-rocket__flame,
  .ld-rocket__star {
    animation: none;
  }

  .ld-rocket__flame {
    opacity: 0.75;
  }

  .ld-rocket__star {
    opacity: 0.35;
  }
}

@keyframes ld-rocket-shake {
  from {
    transform: translateY(0px);
  }

  to {
    transform: translateY(-0.5px);
  }
}

@keyframes ld-rocket-flame {
  from {
    transform: scale(0.85, 0.75);
    opacity: 0.7;
  }

  to {
    transform: scale(1.05, 1.15);
    opacity: 1;
  }
}

@keyframes ld-rocket-star {
  0% {
    transform: translateY(-4px);
    opacity: 0;
  }

  25%,
  70% {
    opacity: 0.5;
  }

  100% {
    transform: translateY(8px);
    opacity: 0;
  }
}
`;

export function Rocket(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-rocket" css={ROCKET_CSS} />
      <svg className="ld-rocket" viewBox="0 0 24 24">
        <g transform="rotate(45 12 12)">
          <g>
            <line className="ld-rocket__star" x1="5.2" y1="7" x2="5.2" y2="9.5" />
            <line className="ld-rocket__star" x1="18.8" y1="8.5" x2="18.8" y2="11" />
          </g>
          <g className="ld-rocket__ship">
            <path
              className="ld-rocket__body"
              d="M12 4.2 C14.5 6.8 14.8 10.6 14 14.8 L10 14.8 C9.2 10.6 9.5 6.8 12 4.2 Z"
            />
            <path className="ld-rocket__fin" d="M9.6 11.8 L7.5 14.8 L9.9 14.8 Z" />
            <path className="ld-rocket__fin" d="M14.4 11.8 L16.5 14.8 L14.1 14.8 Z" />
            <circle className="ld-rocket__window" cx="12" cy="9.4" r="1.2" />
            <path className="ld-rocket__flame" d="M10.5 15.4 L12 19.6 L13.5 15.4 Z" />
          </g>
        </g>
      </svg>
    </Loader>
  );
}
