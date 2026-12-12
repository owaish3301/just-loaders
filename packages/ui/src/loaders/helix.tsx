import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const HELIX_CSS = `
.ld-helix {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-helix__x {
  animation: ld-helix-x calc(1.4s / var(--loader-speed, 1)) infinite;
}

.ld-helix__z {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: center;
  animation: ld-helix-z calc(1.4s / var(--loader-speed, 1)) infinite;
}

.ld-helix__row:nth-child(1) .ld-helix__a .ld-helix__x { animation-delay: 0s; }
.ld-helix__row:nth-child(1) .ld-helix__a .ld-helix__z { animation-delay: calc(-0.35s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(1) .ld-helix__b .ld-helix__x { animation-delay: calc(-0.7s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(1) .ld-helix__b .ld-helix__z { animation-delay: calc(-1.05s / var(--loader-speed, 1)); }

.ld-helix__row:nth-child(2) .ld-helix__a .ld-helix__x { animation-delay: calc(-0.18s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(2) .ld-helix__a .ld-helix__z { animation-delay: calc(-0.53s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(2) .ld-helix__b .ld-helix__x { animation-delay: calc(-0.88s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(2) .ld-helix__b .ld-helix__z { animation-delay: calc(-1.23s / var(--loader-speed, 1)); }

.ld-helix__row:nth-child(3) .ld-helix__a .ld-helix__x { animation-delay: calc(-0.36s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(3) .ld-helix__a .ld-helix__z { animation-delay: calc(-0.71s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(3) .ld-helix__b .ld-helix__x { animation-delay: calc(-1.06s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(3) .ld-helix__b .ld-helix__z { animation-delay: calc(-0.01s / var(--loader-speed, 1)); }

.ld-helix__row:nth-child(4) .ld-helix__a .ld-helix__x { animation-delay: calc(-0.54s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(4) .ld-helix__a .ld-helix__z { animation-delay: calc(-0.89s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(4) .ld-helix__b .ld-helix__x { animation-delay: calc(-1.24s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(4) .ld-helix__b .ld-helix__z { animation-delay: calc(-0.19s / var(--loader-speed, 1)); }

.ld-helix__row:nth-child(5) .ld-helix__a .ld-helix__x { animation-delay: calc(-0.72s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(5) .ld-helix__a .ld-helix__z { animation-delay: calc(-1.07s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(5) .ld-helix__b .ld-helix__x { animation-delay: calc(-0.02s / var(--loader-speed, 1)); }
.ld-helix__row:nth-child(5) .ld-helix__b .ld-helix__z { animation-delay: calc(-0.37s / var(--loader-speed, 1)); }

.ld-loader[data-paused="true"] .ld-helix__x,
.ld-loader[data-paused="true"] .ld-helix__z {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-helix__x,
  .ld-helix__z {
    animation: none;
  }

  .ld-helix__row:nth-child(1) .ld-helix__a .ld-helix__x { transform: translateX(5.5px); }
  .ld-helix__row:nth-child(1) .ld-helix__b .ld-helix__x { transform: translateX(-5.5px); }
  .ld-helix__row:nth-child(2) .ld-helix__a .ld-helix__x { transform: translateX(3px); }
  .ld-helix__row:nth-child(2) .ld-helix__b .ld-helix__x { transform: translateX(-3px); }
  .ld-helix__row:nth-child(3) .ld-helix__b .ld-helix__z { opacity: 0.3; transform: scale(0.6); }
  .ld-helix__row:nth-child(4) .ld-helix__a .ld-helix__x { transform: translateX(-3px); }
  .ld-helix__row:nth-child(4) .ld-helix__b .ld-helix__x { transform: translateX(3px); }
  .ld-helix__row:nth-child(5) .ld-helix__a .ld-helix__x { transform: translateX(-5.5px); }
  .ld-helix__row:nth-child(5) .ld-helix__b .ld-helix__x { transform: translateX(5.5px); }
}

@keyframes ld-helix-x {
  0%,
  100% {
    transform: translateX(5.5px);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }

  50% {
    transform: translateX(-5.5px);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }
}

@keyframes ld-helix-z {
  0%,
  100% {
    transform: scale(1.12);
    opacity: 1;
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }

  50% {
    transform: scale(0.55);
    opacity: 0.25;
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }
}
`;

const HELIX_ROWS = [4.5, 8.25, 12, 15.75, 19.5] as const;

export function Helix(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-helix" css={HELIX_CSS} />
      <svg className="ld-helix" viewBox="0 0 24 24">
        {HELIX_ROWS.map((cy) => (
          <g key={cy} className="ld-helix__row">
            <g className="ld-helix__a">
              <g className="ld-helix__x">
                <circle className="ld-helix__z" cx="12" cy={cy} r="1.45" />
              </g>
            </g>
            <g className="ld-helix__b">
              <g className="ld-helix__x">
                <circle className="ld-helix__z" cx="12" cy={cy} r="1.45" />
              </g>
            </g>
          </g>
        ))}
      </svg>
    </Loader>
  );
}
