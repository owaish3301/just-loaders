import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const PULSE_CSS = `
.ld-pulse {
  width: 68%;
  height: 68%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-pulse-beat calc(var(--loader-speed, 1) * 1.2s) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-pulse {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-pulse {
    animation: ld-pulse-still calc(var(--loader-speed, 1) * 2.4s) ease-in-out infinite;
  }
}

@keyframes ld-pulse-beat {
  0%,
  100% {
    opacity: 1;
    transform: scale(0.72);
  }

  50% {
    opacity: 0.35;
    transform: scale(1);
  }
}

@keyframes ld-pulse-still {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.45;
  }
}
`;

export function Pulse(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-pulse" css={PULSE_CSS} />
      <span className="ld-pulse" />
    </Loader>
  );
}
