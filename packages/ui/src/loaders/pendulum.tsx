import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const PENDULUM_CSS = `
.ld-pendulum {
  display: flex;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.ld-pendulum__arm {
  position: relative;
  width: 8%;
  height: 58%;
  margin-top: 4%;
  background: var(--loader-color);
  transform-origin: top center;
  animation: ld-pendulum-swing calc(var(--loader-speed, 1) * 1.05s) ease-in-out infinite alternate;
}

.ld-pendulum__bob {
  position: absolute;
  left: 50%;
  bottom: -6%;
  width: 280%;
  height: 22%;
  margin-left: -140%;
  border-radius: 50%;
  background: var(--loader-color);
}

.ld-loader[data-paused="true"] .ld-pendulum__arm {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-pendulum__arm {
    animation: none;
  }
}

@keyframes ld-pendulum-swing {
  from {
    transform: rotate(-36deg);
  }

  to {
    transform: rotate(36deg);
  }
}
`;

export function Pendulum(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-pendulum" css={PENDULUM_CSS} />
      <span className="ld-pendulum">
        <span className="ld-pendulum__arm">
          <span className="ld-pendulum__bob" />
        </span>
      </span>
    </Loader>
  );
}
