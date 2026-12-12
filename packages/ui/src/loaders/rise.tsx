import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const RISE_CSS = `
.ld-rise {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-rise__cap,
.ld-rise__chevron {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-rise__cap {
  opacity: 0.72;
  animation: ld-rise-cap calc(1.5s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-rise__chevron {
  animation: ld-rise-chevron calc(1.5s / var(--loader-speed, 1)) linear infinite;
}

.ld-rise__chevron:nth-of-type(1) { animation-delay: 0s; }
.ld-rise__chevron:nth-of-type(2) { animation-delay: calc(-0.5s / var(--loader-speed, 1)); }
.ld-rise__chevron:nth-of-type(3) { animation-delay: calc(-1s / var(--loader-speed, 1)); }

.ld-loader[data-paused="true"] .ld-rise__cap,
.ld-loader[data-paused="true"] .ld-rise__chevron {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-rise__cap,
  .ld-rise__chevron {
    animation: none;
  }

  .ld-rise__cap {
    opacity: 0.8;
  }

  .ld-rise__chevron:nth-of-type(1) { transform: translateY(0.5px); opacity: 0.95; }
  .ld-rise__chevron:nth-of-type(2) { transform: translateY(3.8px); opacity: 0.65; }
  .ld-rise__chevron:nth-of-type(3) { transform: translateY(7px); opacity: 0.35; }
}

@keyframes ld-rise-cap {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 0.95;
  }
}

@keyframes ld-rise-chevron {
  0% {
    transform: translateY(7.5px);
    opacity: 0;
  }

  22% {
    transform: translateY(5.3px);
    opacity: 0.9;
  }

  58% {
    transform: translateY(1.8px);
    opacity: 1;
  }

  85% {
    transform: translateY(-1px);
    opacity: 0;
  }

  100% {
    transform: translateY(-1px);
    opacity: 0;
  }
}
`;

export function Rise(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-rise" css={RISE_CSS} />
      <svg className="ld-rise" viewBox="0 0 24 24">
        <line className="ld-rise__cap" x1="5.5" y1="5.2" x2="18.5" y2="5.2" />
        <path className="ld-rise__chevron" d="M8 13 L12 9 L16 13" />
        <path className="ld-rise__chevron" d="M8 13 L12 9 L16 13" />
        <path className="ld-rise__chevron" d="M8 13 L12 9 L16 13" />
      </svg>
    </Loader>
  );
}
