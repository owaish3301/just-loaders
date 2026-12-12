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
          <circle className="ld-comet__tail" cx="5.7" cy="7.07" r="0.7" opacity="0.2" />
          <circle className="ld-comet__tail" cx="7.41" cy="5.45" r="1.05" opacity="0.4" />
          <circle className="ld-comet__tail" cx="9.53" cy="4.39" r="1.45" opacity="0.65" />
          <circle className="ld-comet__head" cx="12" cy="4" r="2" />
        </g>
      </svg>
    </Loader>
  );
}
