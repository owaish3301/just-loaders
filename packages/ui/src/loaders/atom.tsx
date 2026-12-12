import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const ATOM_CSS = `
.ld-atom {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-atom__ring {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.35;
  opacity: 0.28;
}

.ld-atom__core,
.ld-atom__dot {
  fill: var(--loader-color);
}

.ld-atom__x {
  animation: ld-atom-x calc(1.6s / var(--loader-speed, 1)) infinite;
}

.ld-atom__y {
  animation: ld-atom-y calc(1.6s / var(--loader-speed, 1)) infinite;
  animation-delay: calc(-0.4s / var(--loader-speed, 1));
}

.ld-atom__orbit--2 .ld-atom__x {
  animation-delay: calc(-0.267s / var(--loader-speed, 1));
}

.ld-atom__orbit--2 .ld-atom__y {
  animation-delay: calc(-0.667s / var(--loader-speed, 1));
}

.ld-atom__orbit--3 .ld-atom__x {
  animation-delay: calc(-0.533s / var(--loader-speed, 1));
}

.ld-atom__orbit--3 .ld-atom__y {
  animation-delay: calc(-0.933s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-atom__x,
.ld-loader[data-paused="true"] .ld-atom__y {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-atom__x,
  .ld-atom__y {
    animation: none;
  }
}

@keyframes ld-atom-x {
  0%,
  100% {
    transform: translateX(0px);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }

  50% {
    transform: translateX(-18px);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }
}

@keyframes ld-atom-y {
  0%,
  100% {
    transform: translateY(-3.5px);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }

  50% {
    transform: translateY(3.5px);
    animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
  }
}
`;

const ORBIT_ANGLES = [0, 60, 120] as const;

export function Atom(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-atom" css={ATOM_CSS} />
      <svg className="ld-atom" viewBox="0 0 24 24">
        {ORBIT_ANGLES.map((angle, index) => (
          <g
            key={angle}
            className={`ld-atom__orbit--${index + 1}`}
            transform={angle ? `rotate(${angle} 12 12)` : undefined}
          >
            <ellipse className="ld-atom__ring" cx="12" cy="12" rx="9" ry="3.5" />
            <g className="ld-atom__x">
              <g className="ld-atom__y">
                <circle className="ld-atom__dot" cx="21" cy="12" r="1.35" />
              </g>
            </g>
          </g>
        ))}
        <circle className="ld-atom__core" cx="12" cy="12" r="1.7" />
      </svg>
    </Loader>
  );
}
