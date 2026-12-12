import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const DASH_CSS = `
.ld-dash {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.ld-dash__track,
.ld-dash__bar {
  height: 16%;
  background: var(--loader-color);
}

.ld-dash__track {
  width: 100%;
  opacity: 0.2;
}

.ld-dash__bar {
  position: absolute;
  left: 0;
  width: 38%;
  animation: ld-dash-run calc(1s / var(--loader-speed, 1)) cubic-bezier(0.35, 0.1, 0.65, 0.9) infinite;
}

.ld-loader[data-paused="true"] .ld-dash__bar {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-dash__bar {
    animation: none;
    transform: translateX(80%);
  }
}

@keyframes ld-dash-run {
  0% {
    transform: translateX(-100%);
  }

  100% {
    transform: translateX(265%);
  }
}
`;

export function Dash(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-dash" css={DASH_CSS} />
      <span className="ld-dash">
        <span className="ld-dash__track" />
        <span className="ld-dash__bar" />
      </span>
    </Loader>
  );
}
