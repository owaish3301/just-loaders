import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const LOOP_CSS = `
.ld-loop {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-loop__track,
.ld-loop__line {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.8;
  stroke-linecap: round;
}

.ld-loop__track {
  opacity: 0.22;
}

.ld-loop__line {
  stroke-dasharray: 22 78;
  animation: ld-loop-run calc(1.3s / var(--loader-speed, 1)) linear infinite;
}

.ld-loader[data-paused="true"] .ld-loop__line {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-loop__line {
    animation: none;
    stroke-dasharray: none;
  }
}

@keyframes ld-loop-run {
  to {
    stroke-dashoffset: -100;
  }
}
`;

const LOOP_PATH =
  "M12 12 C9.2 3.4 2.8 3.4 2.8 12 C2.8 20.6 9.2 20.6 12 12 C14.8 3.4 21.2 3.4 21.2 12 C21.2 20.6 14.8 20.6 12 12 Z";

export function Loop(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-loop" css={LOOP_CSS} />
      <svg className="ld-loop" viewBox="0 0 24 24">
        <path className="ld-loop__track" d={LOOP_PATH} />
        <path className="ld-loop__line" pathLength={100} d={LOOP_PATH} />
      </svg>
    </Loader>
  );
}
