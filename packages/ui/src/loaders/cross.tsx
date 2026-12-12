import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const CROSS_CSS = `
.ld-cross {
  position: relative;
  width: 74%;
  height: 74%;
}

.ld-cross__bar {
  position: absolute;
  background: var(--loader-color);
}

.ld-cross__bar--h {
  left: 0;
  right: 0;
  top: 42%;
  height: 16%;
  transform-origin: center;
  animation: ld-cross-x calc(var(--loader-speed, 1) * 0.85s) ease-in-out infinite;
}

.ld-cross__bar--v {
  top: 0;
  bottom: 0;
  left: 42%;
  width: 16%;
  transform-origin: center;
  animation: ld-cross-y calc(var(--loader-speed, 1) * 0.85s) ease-in-out infinite;
  animation-delay: calc(var(--loader-speed, 1) * -0.21s);
}

.ld-loader[data-paused="true"] .ld-cross__bar {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-cross__bar {
    animation: none;
  }
}

@keyframes ld-cross-x {
  0%,
  100% {
    transform: scaleX(0.28);
  }

  50% {
    transform: scaleX(1);
  }
}

@keyframes ld-cross-y {
  0%,
  100% {
    transform: scaleY(0.28);
  }

  50% {
    transform: scaleY(1);
  }
}
`;

export function Cross(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-cross" css={CROSS_CSS} />
      <span className="ld-cross">
        <span className="ld-cross__bar ld-cross__bar--h" />
        <span className="ld-cross__bar ld-cross__bar--v" />
      </span>
    </Loader>
  );
}
