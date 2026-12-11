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
  stroke-dasharray: 16 84;
  animation: ld-loop-run calc(var(--loader-speed, 1) * 1.3s) linear infinite;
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

export function Loop(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-loop" css={LOOP_CSS} />
      <svg className="ld-loop" viewBox="0 0 48 24">
        <path
          className="ld-loop__track"
          d="M24 12 C24 12 18 4 12 4 C4 4 4 20 12 20 C18 20 24 12 24 12 C24 12 30 4 36 4 C44 4 44 20 36 20 C30 20 24 12 24 12"
        />
        <path
          className="ld-loop__line"
          pathLength={100}
          d="M24 12 C24 12 18 4 12 4 C4 4 4 20 12 20 C18 20 24 12 24 12 C24 12 30 4 36 4 C44 4 44 20 36 20 C30 20 24 12 24 12"
        />
      </svg>
    </Loader>
  );
}
