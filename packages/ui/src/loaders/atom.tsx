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
  stroke-width: 1.4;
}

.ld-atom__dot {
  fill: var(--loader-color);
}

.ld-atom__a,
.ld-atom__b {
  transform-box: view-box;
  transform-origin: center;
}

.ld-atom__a {
  animation: ld-atom-cw calc(var(--loader-speed, 1) * 1.4s) linear infinite;
}

.ld-atom__b {
  animation: ld-atom-ccw calc(var(--loader-speed, 1) * 1.8s) linear infinite;
}

.ld-loader[data-paused="true"] .ld-atom__a,
.ld-loader[data-paused="true"] .ld-atom__b {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-atom__a,
  .ld-atom__b {
    animation: none;
  }
}

@keyframes ld-atom-cw {
  to {
    transform: rotate(360deg);
  }
}

@keyframes ld-atom-ccw {
  to {
    transform: rotate(-360deg);
  }
}
`;

export function Atom(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-atom" css={ATOM_CSS} />
      <svg className="ld-atom" viewBox="0 0 24 24">
        <g className="ld-atom__a">
          <ellipse className="ld-atom__ring" cx="12" cy="12" rx="9" ry="3.4" />
          <circle className="ld-atom__dot" cx="21" cy="12" r="1.5" />
        </g>
        <g className="ld-atom__b">
          <g transform="rotate(70 12 12)">
            <ellipse className="ld-atom__ring" cx="12" cy="12" rx="9" ry="3.4" />
            <circle className="ld-atom__dot" cx="21" cy="12" r="1.3" />
          </g>
        </g>
      </svg>
    </Loader>
  );
}
