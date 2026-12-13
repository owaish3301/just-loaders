import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const INVOKE_CSS = `
.ld-invoke {
  --ld-invoke-dur: calc(1.8s / var(--loader-speed, 1));
  width: 100%;
  height: 100%;
  display: block;
}

.ld-invoke__bracket {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.42;
}

.ld-invoke__bracket--left {
  animation: ld-invoke-left var(--ld-invoke-dur) ease-in-out infinite;
}

.ld-invoke__bracket--right {
  animation: ld-invoke-right var(--ld-invoke-dur) ease-in-out infinite;
}

.ld-invoke__chevron {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: ld-invoke-chevron var(--ld-invoke-dur) ease-in-out infinite;
}

.ld-invoke__dot {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: center;
  animation: ld-invoke-dot var(--ld-invoke-dur) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-invoke__bracket,
.ld-loader[data-paused="true"] .ld-invoke__chevron,
.ld-loader[data-paused="true"] .ld-invoke__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-invoke__bracket,
  .ld-invoke__chevron,
  .ld-invoke__dot {
    animation: none;
  }

  .ld-invoke__bracket {
    opacity: 0.7;
    transform: none;
  }

  .ld-invoke__chevron {
    opacity: 1;
    transform: none;
  }

  .ld-invoke__dot {
    opacity: 0.9;
    transform: none;
  }
}

@keyframes ld-invoke-left {
  0%,
  100% {
    transform: translateX(0px);
    opacity: 0.42;
  }

  22%,
  58% {
    transform: translateX(0.65px);
    opacity: 0.92;
  }
}

@keyframes ld-invoke-right {
  0%,
  100% {
    transform: translateX(0px);
    opacity: 0.42;
  }

  22%,
  58% {
    transform: translateX(-0.65px);
    opacity: 0.92;
  }
}

@keyframes ld-invoke-chevron {
  0%,
  100% {
    transform: translateX(0px);
    opacity: 0.72;
  }

  25% {
    transform: translateX(1.1px);
    opacity: 1;
  }

  65% {
    transform: translateX(0.35px);
    opacity: 0.9;
  }
}

@keyframes ld-invoke-dot {
  0%,
  18%,
  100% {
    transform: scale(0.75);
    opacity: 0.32;
  }

  38% {
    transform: scale(1.25);
    opacity: 1;
  }

  62% {
    transform: scale(0.95);
    opacity: 0.85;
  }
}
`;

export function Invoke(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-invoke" css={INVOKE_CSS} />
      <svg className="ld-invoke" viewBox="0 0 24 24">
        <path
          className="ld-invoke__bracket ld-invoke__bracket--left"
          d="M6.8 5.8 L3.8 5.8 L3.8 18.2 L6.8 18.2"
        />
        <path
          className="ld-invoke__bracket ld-invoke__bracket--right"
          d="M17.2 5.8 L20.2 5.8 L20.2 18.2 L17.2 18.2"
        />
        <path className="ld-invoke__chevron" d="M8.7 9.1 L12 12 L8.7 14.9" />
        <circle className="ld-invoke__dot" cx="15.4" cy="12" r="1.4" />
      </svg>
    </Loader>
  );
}
