import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const DOTS_CSS = `
.ld-dots {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}

.ld-dots__dot {
  width: 22%;
  height: 22%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-dots-pulse calc(1s / var(--loader-speed, 1)) ease-in-out infinite;
  animation-delay: calc(-0.32s / var(--loader-speed, 1));
}

.ld-dots__dot:nth-child(2) {
  animation-delay: calc(-0.16s / var(--loader-speed, 1));
}

.ld-dots__dot:nth-child(3) {
  animation-delay: 0s;
}

.ld-loader[data-paused="true"] .ld-dots__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-dots__dot {
    animation: none;
    opacity: 0.7;
    transform: none;
  }
}

@media (forced-colors: active) {
  .ld-dots__dot {
    background: CanvasText;
  }
}

@keyframes ld-dots-pulse {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.82);
  }

  50% {
    opacity: 1;
    transform: scale(1);
  }
}
`;

export function Dots(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-dots" css={DOTS_CSS} />
      <span className="ld-dots">
        <span className="ld-dots__dot" />
        <span className="ld-dots__dot" />
        <span className="ld-dots__dot" />
      </span>
    </Loader>
  );
}
