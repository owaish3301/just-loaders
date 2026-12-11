import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const HELIX_CSS = `
.ld-helix {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-helix__a,
.ld-helix__b {
  transform-box: view-box;
  transform-origin: center;
  fill: var(--loader-color);
}

.ld-helix__a {
  animation: ld-helix-cw calc(var(--loader-speed, 1) * 1.2s) linear infinite;
}

.ld-helix__b {
  animation: ld-helix-ccw calc(var(--loader-speed, 1) * 1.2s) linear infinite;
}

.ld-loader[data-paused="true"] .ld-helix__a,
.ld-loader[data-paused="true"] .ld-helix__b {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-helix__a,
  .ld-helix__b {
    animation: none;
  }
}

@keyframes ld-helix-cw {
  to {
    transform: rotate(360deg);
  }
}

@keyframes ld-helix-ccw {
  to {
    transform: rotate(-360deg);
  }
}
`;

export function Helix(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-helix" css={HELIX_CSS} />
      <svg className="ld-helix" viewBox="0 0 24 24">
        <g className="ld-helix__a">
          <circle cx="12" cy="4.5" r="1.8" />
          <circle cx="12" cy="19.5" r="1.8" />
        </g>
        <g className="ld-helix__b">
          <circle cx="4.5" cy="12" r="1.4" />
          <circle cx="19.5" cy="12" r="1.4" />
        </g>
      </svg>
    </Loader>
  );
}
