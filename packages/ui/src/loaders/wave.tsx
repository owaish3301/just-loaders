import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const WAVE_CSS = `
.ld-wave {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}

.ld-wave__dot {
  width: 16%;
  height: 16%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-wave-bob calc(var(--loader-speed, 1) * 0.9s) ease-in-out infinite;
}

.ld-wave__dot:nth-child(2) {
  animation-delay: calc(var(--loader-speed, 1) * 0.1s);
}

.ld-wave__dot:nth-child(3) {
  animation-delay: calc(var(--loader-speed, 1) * 0.2s);
}

.ld-wave__dot:nth-child(4) {
  animation-delay: calc(var(--loader-speed, 1) * 0.3s);
}

.ld-loader[data-paused="true"] .ld-wave__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-wave__dot {
    animation: none;
  }
}

@keyframes ld-wave-bob {
  0%,
  100% {
    transform: translateY(55%);
  }

  50% {
    transform: translateY(-55%);
  }
}
`;

export function Wave(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-wave" css={WAVE_CSS} />
      <span className="ld-wave">
        <span className="ld-wave__dot" />
        <span className="ld-wave__dot" />
        <span className="ld-wave__dot" />
        <span className="ld-wave__dot" />
      </span>
    </Loader>
  );
}
