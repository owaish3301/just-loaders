import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BOUNCE_CSS = `
.ld-bounce {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.ld-bounce__ball {
  width: 34%;
  height: 34%;
  border-radius: 50%;
  background: var(--loader-color);
  animation: ld-bounce-drop calc(var(--loader-speed, 1) * 0.7s) cubic-bezier(0.3, 0.8, 0.4, 1) infinite;
}

.ld-loader[data-paused="true"] .ld-bounce__ball {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bounce__ball {
    animation: none;
  }
}

@keyframes ld-bounce-drop {
  0% {
    transform: translateY(-170%);
  }

  55% {
    transform: translateY(0) scale(1.2, 0.72);
  }

  75% {
    transform: translateY(-55%) scale(0.92, 1.08);
  }

  100% {
    transform: translateY(-170%);
  }
}
`;

export function Bounce(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-bounce" css={BOUNCE_CSS} />
      <span className="ld-bounce">
        <span className="ld-bounce__ball" />
      </span>
    </Loader>
  );
}
