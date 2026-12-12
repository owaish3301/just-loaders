import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const COMET_CSS = `
.ld-comet {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-comet__spin,
.ld-comet__tail {
  transform-box: view-box;
  transform-origin: center;
}

.ld-comet__spin {
  animation: ld-comet-turn calc(var(--loader-speed, 1) * 1.6s) cubic-bezier(0.55, 0.05, 0.35, 1) infinite;
}

.ld-comet__head,
.ld-comet__tail {
  fill: var(--loader-color);
}

.ld-comet__tail {
  animation: ld-comet-lag calc(var(--loader-speed, 1) * 1.6s) ease-in-out infinite;
}

.ld-comet__tail:nth-child(1) { --ld-lag: -60deg; }
.ld-comet__tail:nth-child(2) { --ld-lag: -45deg; }
.ld-comet__tail:nth-child(3) { --ld-lag: -30deg; }
.ld-comet__tail:nth-child(4) { --ld-lag: -15deg; }

.ld-loader[data-paused="true"] .ld-comet__spin,
.ld-loader[data-paused="true"] .ld-comet__tail {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-comet__spin,
  .ld-comet__tail {
    animation: none;
  }

  .ld-comet__tail {
    transform: rotate(var(--ld-lag, 0deg));
  }
}

@keyframes ld-comet-turn {
  0%,
  6% {
    transform: rotate(0deg);
  }

  94%,
  100% {
    transform: rotate(360deg);
  }
}

@keyframes ld-comet-lag {
  0%,
  6%,
  94%,
  100% {
    transform: rotate(0deg);
  }

  36% {
    transform: rotate(var(--ld-lag, 0deg));
  }
}
`;

export function Comet(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-comet" css={COMET_CSS} />
      <svg className="ld-comet" viewBox="0 0 24 24">
        <g className="ld-comet__spin">
          <circle className="ld-comet__tail" cx="12" cy="4" r="0.7" opacity="0.22" />
          <circle className="ld-comet__tail" cx="12" cy="4" r="1" opacity="0.4" />
          <circle className="ld-comet__tail" cx="12" cy="4" r="1.35" opacity="0.6" />
          <circle className="ld-comet__tail" cx="12" cy="4" r="1.7" opacity="0.82" />
          <circle className="ld-comet__head" cx="12" cy="4" r="2.05" />
        </g>
      </svg>
    </Loader>
  );
}
