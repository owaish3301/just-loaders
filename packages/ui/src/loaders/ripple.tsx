import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const RIPPLE_CSS = `
.ld-ripple {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-ripple__ring {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.6;
  transform-box: view-box;
  transform-origin: center;
  animation: ld-ripple-out calc(1.5s / var(--loader-speed, 1)) ease-out infinite;
}

.ld-ripple__ring:nth-child(2) {
  animation-delay: calc(-0.75s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-ripple__ring {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-ripple__ring {
    animation: none;
    opacity: 0.85;
    transform: scale(0.5);
  }

  .ld-ripple__ring:nth-child(2) {
    opacity: 0.4;
    transform: scale(0.95);
  }
}

@keyframes ld-ripple-out {
  0% {
    transform: scale(0.2);
    opacity: 0.95;
  }

  100% {
    transform: scale(1);
    opacity: 0;
  }
}
`;

export function Ripple(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-ripple" css={RIPPLE_CSS} />
      <svg className="ld-ripple" viewBox="0 0 24 24">
        <circle className="ld-ripple__ring" cx="12" cy="12" r="9.5" />
        <circle className="ld-ripple__ring" cx="12" cy="12" r="9.5" />
      </svg>
    </Loader>
  );
}
