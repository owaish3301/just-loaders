import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const TYPING_CSS = `
.ld-typing {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 82%;
  height: 100%;
}

.ld-typing__dot {
  width: 20%;
  height: 20%;
  border-radius: 50%;
  background: var(--loader-color);
  opacity: 0.45;
  animation: ld-typing-hop calc(1.2s / var(--loader-speed, 1)) ease-in-out infinite;
  animation-delay: calc(-0.44s / var(--loader-speed, 1));
}

.ld-typing__dot:nth-child(2) {
  animation-delay: calc(-0.22s / var(--loader-speed, 1));
}

.ld-typing__dot:nth-child(3) {
  animation-delay: 0s;
}

.ld-loader[data-paused="true"] .ld-typing__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-typing__dot {
    animation: none;
    opacity: 0.75;
    transform: none;
  }
}

@media (forced-colors: active) {
  .ld-typing__dot {
    background: CanvasText;
  }
}

@keyframes ld-typing-hop {
  0%,
  42%,
  100% {
    transform: translateY(0);
    opacity: 0.45;
  }

  20% {
    transform: translateY(-90%);
    opacity: 1;
  }
}
`;

export function Typing(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-typing" css={TYPING_CSS} />
      <span className="ld-typing">
        <span className="ld-typing__dot" />
        <span className="ld-typing__dot" />
        <span className="ld-typing__dot" />
      </span>
    </Loader>
  );
}
