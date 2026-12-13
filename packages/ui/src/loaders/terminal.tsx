import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const TERMINAL_CSS = `
.ld-terminal {
  --ld-terminal-dur: calc(1.35s / var(--loader-speed, 1));
  width: 100%;
  height: 100%;
  display: block;
}

.ld-terminal__frame {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.65;
  opacity: 0.56;
}

.ld-terminal__prompt {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.85;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: ld-terminal-prompt var(--ld-terminal-dur) ease-in-out infinite;
}

.ld-terminal__cursor {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: left center;
  animation: ld-terminal-cursor var(--ld-terminal-dur) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-terminal__prompt,
.ld-loader[data-paused="true"] .ld-terminal__cursor {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-terminal__prompt,
  .ld-terminal__cursor {
    animation: none;
  }

  .ld-terminal__frame {
    opacity: 0.72;
  }

  .ld-terminal__prompt {
    transform: none;
    opacity: 1;
  }

  .ld-terminal__cursor {
    transform: none;
    opacity: 0.9;
  }
}

@keyframes ld-terminal-prompt {
  0%,
  100% {
    transform: translateX(0px);
    opacity: 0.72;
  }

  35% {
    transform: translateX(0.55px);
    opacity: 1;
  }
}

@keyframes ld-terminal-cursor {
  0%,
  100% {
    transform: scaleX(0.45);
    opacity: 0.25;
  }

  38%,
  62% {
    transform: scaleX(1);
    opacity: 1;
  }
}
`;

export function Terminal(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-terminal" css={TERMINAL_CSS} />
      <svg className="ld-terminal" viewBox="0 0 24 24">
        <rect className="ld-terminal__frame" x="2.8" y="4.5" width="18.4" height="15" rx="2.8" />
        <path className="ld-terminal__prompt" d="M6.5 9.2 L9.5 12 L6.5 14.8" />
        <rect className="ld-terminal__cursor" x="11.4" y="13.2" width="5.4" height="1.9" rx="0.95" />
      </svg>
    </Loader>
  );
}
