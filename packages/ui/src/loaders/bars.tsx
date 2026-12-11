import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BARS_CSS = `
.ld-bars {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}

.ld-bars__bar {
  width: 14%;
  height: 100%;
  border-radius: 999px;
  background: var(--loader-color);
  transform-origin: center;
  animation: ld-bars-scale calc(var(--loader-speed, 1) * 0.9s) ease-in-out infinite;
}

.ld-bars__bar:nth-child(2) {
  animation-delay: calc(var(--loader-speed, 1) * 0.1s);
}

.ld-bars__bar:nth-child(3) {
  animation-delay: calc(var(--loader-speed, 1) * 0.2s);
}

.ld-bars__bar:nth-child(4) {
  animation-delay: calc(var(--loader-speed, 1) * 0.3s);
}

.ld-loader[data-paused="true"] .ld-bars__bar {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bars__bar {
    animation: none;
    transform: scaleY(0.7);
  }
}

@keyframes ld-bars-scale {
  0%,
  100% {
    transform: scaleY(0.35);
  }

  50% {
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
