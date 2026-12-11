import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const PIXELS_CSS = `
.ld-pixels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16%;
  width: 76%;
  height: 76%;
}

.ld-pixels__cell {
  background: var(--loader-color);
  animation: ld-pixels-blink calc(var(--loader-speed, 1) * 0.8s) ease-in-out infinite;
}

.ld-pixels__cell:nth-child(2),
.ld-pixels__cell:nth-child(3) {
  animation-delay: calc(var(--loader-speed, 1) * 0.4s);
}

.ld-loader[data-paused="true"] .ld-pixels__cell {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-pixels__cell {
    animation: none;
    opacity: 0.75;
  }
}

@keyframes ld-pixels-blink {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.16;
  }
}
`;

export function Pixels(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-pixels" css={PIXELS_CSS} />
      <span className="ld-pixels">
        <span className="ld-pixels__cell" />
        <span className="ld-pixels__cell" />
        <span className="ld-pixels__cell" />
        <span className="ld-pixels__cell" />
      </span>
    </Loader>
  );
}
