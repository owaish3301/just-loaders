import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const PULSE_CSS = `
.ld-pulse {
  width: 76%;
  height: 76%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-pulse-beat calc(1.2s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-pulse {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-pulse {
    animation: none;
    transform: scale(0.82);
  }
}

@keyframes ld-pulse-beat {
  0%,
  100% {
    opacity: 1;
    transform: scale(0.65);
  }

  50% {
    opacity: 0.32;
    transform: scale(1);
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
