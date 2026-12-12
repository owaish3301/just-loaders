import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const FLIP_CSS = `
.ld-flip {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  perspective: calc(var(--loader-size, 1em) * 2.8);
}

.ld-flip__card {
  width: 54%;
  height: 54%;
  background: var(--loader-color);
  animation: ld-flip-turn calc(var(--loader-speed, 1) * 1.2s) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-flip__card {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-flip__card {
    animation: none;
  }
}

@keyframes ld-flip-turn {
  0% {
    transform: rotateX(0deg) rotateY(0deg);
  }

  50% {
    transform: rotateX(0deg) rotateY(180deg);
  }

  100% {
    transform: rotateX(180deg) rotateY(180deg);
  }
}
`;

export function Flip(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-flip" css={FLIP_CSS} />
      <span className="ld-flip">
        <span className="ld-flip__card" />
      </span>
    </Loader>
  );
}
