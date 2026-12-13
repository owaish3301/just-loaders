import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BARS_CSS = `
.ld-bars {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 84%;
  height: 84%;
}

.ld-bars__bar {
  width: 14%;
  height: 100%;
  border-radius: 999px;
  background: var(--loader-color);
  transform-origin: center;
  animation: ld-bars-scale calc(0.9s / var(--loader-speed, 1)) ease-in-out infinite;
  animation-delay: calc(-0.36s / var(--loader-speed, 1));
}

.ld-bars__bar:nth-child(2) {
  animation-delay: calc(-0.24s / var(--loader-speed, 1));
}

.ld-bars__bar:nth-child(3) {
  animation-delay: calc(-0.12s / var(--loader-speed, 1));
}

.ld-bars__bar:nth-child(4) {
  animation-delay: 0s;
}

.ld-loader[data-paused="true"] .ld-bars__bar {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bars__bar {
    animation: none;
    opacity: 1;
    transform: scaleY(0.7);
  }
}

@media (forced-colors: active) {
  .ld-bars__bar {
    background: CanvasText;
  }
}

@keyframes ld-bars-scale {
  0%,
  100% {
    opacity: 0.45;
    transform: scaleY(0.38);
  }

  50% {
    opacity: 1;
    transform: scaleY(1);
  }
}
`;

export function Bars(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-bars" css={BARS_CSS} />
      <span className="ld-bars">
        <span className="ld-bars__bar" />
        <span className="ld-bars__bar" />
        <span className="ld-bars__bar" />
        <span className="ld-bars__bar" />
      </span>
    </Loader>
  );
}
