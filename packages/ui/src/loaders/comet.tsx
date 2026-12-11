import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const COMET_CSS = `
.ld-comet {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-comet__spin {
  transform-box: view-box;
  transform-origin: center;
  animation: ld-comet-turn calc(var(--loader-speed, 1) * 1s) linear infinite;
}

.ld-comet__head,
.ld-comet__tail {
  fill: var(--loader-color);
}

.ld-loader[data-paused="true"] .ld-comet__spin {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-comet__spin {
    animation: none;
  }
}

@keyframes ld-comet-turn {
  to {
    transform: rotate(360deg);
  }
}
`;

export function Comet(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-comet" css={COMET_CSS} />
      <svg className="ld-comet" viewBox="0 0 24 24">
        <g className="ld-comet__spin">
          <circle className="ld-comet__tail" cx="18.5" cy="7.3" r="0.85" opacity="0.28" />
          <circle className="ld-comet__tail" cx="15.8" cy="4.9" r="1.35" opacity="0.55" />
          <circle className="ld-comet__head" cx="12" cy="4" r="2.1" />
        </g>
      </svg>
    </Loader>
  );
}
