import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SKELETON_CSS = `
.ld-skeleton {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 92%;
  height: 72%;
}

.ld-skeleton__line {
  position: relative;
  height: 22%;
  overflow: hidden;
}

.ld-skeleton__line:nth-child(1) {
  width: 56%;
}

.ld-skeleton__line:nth-child(2) {
  width: 100%;
}

.ld-skeleton__line:nth-child(3) {
  width: 78%;
}

.ld-skeleton__line::before,
.ld-skeleton__line::after {
  content: "";
  position: absolute;
  inset: 0;
}

.ld-skeleton__line::before {
  background: var(--loader-color);
  opacity: 0.2;
}

.ld-skeleton__line::after {
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--loader-color) 50%,
    transparent 100%
  );
  opacity: 0.45;
  animation: ld-skeleton-sweep calc(1.3s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-skeleton__line:nth-child(2)::after {
  animation-delay: calc(-0.1s / var(--loader-speed, 1));
}

.ld-skeleton__line:nth-child(3)::after {
  animation-delay: calc(-0.2s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-skeleton__line::after {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-skeleton__line::before {
    opacity: 0.3;
  }

  .ld-skeleton__line::after {
    animation: none;
    opacity: 0;
  }
}

@media (forced-colors: active) {
  .ld-skeleton__line::before {
    background: CanvasText;
  }

  .ld-skeleton__line::after {
    forced-color-adjust: none;
    background: linear-gradient(
      90deg,
      transparent 0%,
      CanvasText 50%,
      transparent 100%
    );
  }
}

@keyframes ld-skeleton-sweep {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(100%);
  }
}
`;

export function Skeleton(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-skeleton" css={SKELETON_CSS} />
      <span className="ld-skeleton">
        <span className="ld-skeleton__line" />
        <span className="ld-skeleton__line" />
        <span className="ld-skeleton__line" />
      </span>
    </Loader>
  );
}
