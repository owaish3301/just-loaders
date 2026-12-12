import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const LADDER_CSS = `
.ld-ladder {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 88%;
  height: 78%;
}

.ld-ladder__rung {
  height: 14%;
  background: var(--loader-color);
  transform-origin: left center;
  animation: ld-ladder-grow calc(var(--loader-speed, 1) * 1s) ease-in-out infinite;
  animation-delay: calc(var(--loader-speed, 1) * -0.36s);
}

.ld-ladder__rung:nth-child(2) {
  animation-delay: calc(var(--loader-speed, 1) * -0.24s);
}

.ld-ladder__rung:nth-child(3) {
  animation-delay: calc(var(--loader-speed, 1) * -0.12s);
}

.ld-ladder__rung:nth-child(4) {
  animation-delay: 0s;
}

.ld-loader[data-paused="true"] .ld-ladder__rung {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-ladder__rung {
    animation: none;
    opacity: 0.85;
    transform: scaleX(0.8);
  }
}

@keyframes ld-ladder-grow {
  0%,
  100% {
    opacity: 0.4;
    transform: scaleX(0.28);
  }

  50% {
    opacity: 1;
    transform: scaleX(1);
  }
}
`;

export function Ladder(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-ladder" css={LADDER_CSS} />
      <span className="ld-ladder">
        <span className="ld-ladder__rung" />
        <span className="ld-ladder__rung" />
        <span className="ld-ladder__rung" />
        <span className="ld-ladder__rung" />
      </span>
    </Loader>
  );
}
