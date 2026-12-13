import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const READ_CSS = `
.ld-read {
  --ld-read-dur: calc(2.2s / var(--loader-speed, 1));
  width: 100%;
  height: 100%;
  display: block;
}

.ld-read__page,
.ld-read__fold {
  fill: none;
  stroke: var(--loader-color);
  stroke-linejoin: round;
  opacity: 0.52;
}

.ld-read__page {
  stroke-width: 1.6;
}

.ld-read__fold {
  stroke-width: 1.45;
}

.ld-read__line {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.45;
  stroke-linecap: round;
  opacity: 0.22;
}

.ld-read__line--1 {
  animation: ld-read-line-1 var(--ld-read-dur) ease-in-out infinite;
}

.ld-read__line--2 {
  animation: ld-read-line-2 var(--ld-read-dur) ease-in-out infinite;
}

.ld-read__line--3 {
  animation: ld-read-line-3 var(--ld-read-dur) ease-in-out infinite;
}

.ld-read__beam {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.75;
  stroke-linecap: round;
  opacity: 0.95;
  animation: ld-read-beam var(--ld-read-dur) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-read__line,
.ld-loader[data-paused="true"] .ld-read__beam {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-read__line,
  .ld-read__beam {
    animation: none;
  }

  .ld-read__page,
  .ld-read__fold {
    opacity: 0.72;
  }

  .ld-read__line {
    opacity: 0.42;
  }

  .ld-read__beam {
    transform: translateY(4.9px);
    opacity: 0.95;
  }
}

@keyframes ld-read-line-1 {
  0%,
  22%,
  78%,
  100% {
    opacity: 0.22;
  }

  10%,
  90% {
    opacity: 0.95;
  }
}

@keyframes ld-read-line-2 {
  0%,
  13%,
  37%,
  63%,
  87%,
  100% {
    opacity: 0.22;
  }

  25%,
  75% {
    opacity: 0.95;
  }
}

@keyframes ld-read-line-3 {
  0%,
  28%,
  72%,
  100% {
    opacity: 0.22;
  }

  40%,
  60% {
    opacity: 0.95;
  }
}

@keyframes ld-read-beam {
  0%,
  100% {
    transform: translateY(0.4px);
  }

  50% {
    transform: translateY(9.4px);
  }
}
`;

export function Read(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-read" css={READ_CSS} />
      <svg className="ld-read" viewBox="0 0 24 24">
        <path className="ld-read__page" d="M6 3.5 L14.5 3.5 L18.5 7.5 L18.5 20.5 L6 20.5 Z" />
        <path className="ld-read__fold" d="M14.5 3.5 L14.5 7.5 L18.5 7.5" />
        <line className="ld-read__line ld-read__line--1" x1="8.4" y1="10" x2="13.2" y2="10" />
        <line className="ld-read__line ld-read__line--2" x1="8.4" y1="13.5" x2="15.8" y2="13.5" />
        <line className="ld-read__line ld-read__line--3" x1="8.4" y1="17" x2="14.2" y2="17" />
        <line className="ld-read__beam" x1="7.8" y1="8.6" x2="16.4" y2="8.6" />
      </svg>
    </Loader>
  );
}
