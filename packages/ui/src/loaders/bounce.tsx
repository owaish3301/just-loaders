import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BOUNCE_CSS = `
.ld-bounce {
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.ld-bounce__shadow {
  position: absolute;
  bottom: 6%;
  width: 32%;
  height: 8%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-bounce-shadow calc(var(--loader-speed, 1) * 0.75s) infinite;
}

.ld-bounce__ball {
  position: absolute;
  bottom: 10%;
  width: 32%;
  height: 32%;
  border-radius: 50%;
  background: var(--loader-color);
  transform-origin: bottom center;
  animation: ld-bounce-drop calc(var(--loader-speed, 1) * 0.75s) infinite;
}

.ld-loader[data-paused="true"] .ld-bounce__ball,
.ld-loader[data-paused="true"] .ld-bounce__shadow {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bounce__ball {
    animation: none;
    transform: translateY(-65%);
  }

  .ld-bounce__shadow {
    animation: none;
    opacity: 0.16;
    transform: scale(0.8);
  }
}

@keyframes ld-bounce-drop {
  0%,
  100% {
    transform: translateY(-165%) scale(1, 1);
    animation-timing-function: cubic-bezier(0.5, 0.05, 0.85, 0.35);
  }

  46% {
    transform: translateY(0) scale(0.95, 1.05);
    animation-timing-function: ease-out;
  }

  52% {
    transform: translateY(0) scale(1.22, 0.72);
    animation-timing-function: cubic-bezier(0.18, 0.65, 0.45, 1);
  }
}

@keyframes ld-bounce-shadow {
  0%,
  100% {
    transform: scale(0.55);
    opacity: 0.1;
    animation-timing-function: cubic-bezier(0.5, 0.05, 0.85, 0.35);
  }

  46% {
    transform: scale(1);
    opacity: 0.24;
    animation-timing-function: ease-out;
  }

  52% {
    transform: scale(1.22);
    opacity: 0.28;
    animation-timing-function: cubic-bezier(0.18, 0.65, 0.45, 1);
  }
}
`;

export function Bounce(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-bounce" css={BOUNCE_CSS} />
      <span className="ld-bounce">
        <span className="ld-bounce__shadow" />
        <span className="ld-bounce__ball" />
      </span>
    </Loader>
  );
}
