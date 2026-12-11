import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const DOTS_CSS = `
.ld-dots {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}

.ld-dots__dot {
  width: 22%;
  height: 22%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-dots-pulse calc(var(--loader-speed, 1) * 1s) ease-in-out infinite;
}

.ld-dots__dot:nth-child(2) {
  animation-delay: calc(var(--loader-speed, 1) * 0.16s);
}

.ld-dots__dot:nth-child(3) {
  animation-delay: calc(var(--loader-speed, 1) * 0.32s);
}

.ld-loader[data-paused="true"] .ld-dots__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-dots__dot {
    animation: none;
    opacity: 0.7;
  }
}

@keyframes ld-dots-pulse {
  0%,
  100% {
    opacity: 0.25;
  }

  50% {
    opacity: 1;
  }
}
`;

export function Dots(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-dots" css={DOTS_CSS} />
      <span className="ld-dots">
        <span className="ld-dots__dot" />
        <span className="ld-dots__dot" />
        <span className="ld-dots__dot" />
      </span>
    </Loader>
  );
}
