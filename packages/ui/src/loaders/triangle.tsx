import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const TRIANGLE_CSS = `
.ld-triangle {
  position: relative;
  width: 100%;
  height: 100%;
}

.ld-triangle__dot {
  position: absolute;
  width: 22%;
  height: 22%;
  border-radius: 50%;
  background: var(--loader-color);
  opacity: 0.2;
  transform: scale(0.75);
  animation: ld-triangle-blink calc(1.05s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-triangle__dot:nth-child(1) {
  left: 39%;
  top: 12%;
  animation-delay: calc(-0.7s / var(--loader-speed, 1));
}

.ld-triangle__dot:nth-child(2) {
  left: 10%;
  bottom: 13%;
  animation-delay: 0s;
}

.ld-triangle__dot:nth-child(3) {
  right: 10%;
  bottom: 13%;
  animation-delay: calc(-0.35s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-triangle__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-triangle__dot {
    animation: none;
    opacity: 0.75;
    transform: none;
  }
}

@keyframes ld-triangle-blink {
  0%,
  100% {
    opacity: 0.2;
    transform: scale(0.75);
  }

  40% {
    opacity: 1;
    transform: scale(1);
  }
}
`;

export function Triangle(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-triangle" css={TRIANGLE_CSS} />
      <span className="ld-triangle">
        <span className="ld-triangle__dot" />
        <span className="ld-triangle__dot" />
        <span className="ld-triangle__dot" />
      </span>
    </Loader>
  );
}
