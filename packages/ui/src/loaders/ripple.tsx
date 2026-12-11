import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const RIPPLE_CSS = `
.ld-ripple {
  position: relative;
  width: 100%;
  height: 100%;
}

.ld-ripple__ring {
  position: absolute;
  inset: 16%;
  border: 1.5px solid var(--loader-color);
  border-radius: 50%;
  animation: ld-ripple-out calc(var(--loader-speed, 1) * 1.5s) ease-out infinite;
}

.ld-ripple__ring:nth-child(2) {
  animation-delay: calc(var(--loader-speed, 1) * 0.75s);
}

.ld-loader[data-paused="true"] .ld-ripple__ring {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-ripple__ring {
    animation: none;
    opacity: 0.55;
    transform: scale(0.72);
  }
}

@keyframes ld-ripple-out {
  0% {
    transform: scale(0.25);
    opacity: 0.9;
  }

  100% {
    transform: scale(1);
    opacity: 0;
  }
}
`;

export function Ripple(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-ripple" css={RIPPLE_CSS} />
      <span className="ld-ripple">
        <span className="ld-ripple__ring" />
        <span className="ld-ripple__ring" />
      </span>
    </Loader>
  );
}
