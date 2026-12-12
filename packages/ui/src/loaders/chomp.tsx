import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const CHOMP_CSS = `
.ld-chomp {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-chomp__top,
.ld-chomp__bottom,
.ld-chomp__dot {
  fill: var(--loader-color);
}

.ld-chomp__top,
.ld-chomp__bottom {
  transform-box: view-box;
  transform-origin: 7.5px 12px;
}

.ld-chomp__top {
  animation: ld-chomp-top calc(0.3s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-chomp__bottom {
  animation: ld-chomp-bottom calc(0.3s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-chomp__dot {
  animation: ld-chomp-feed calc(0.9s / var(--loader-speed, 1)) linear infinite;
}

.ld-chomp__dot:nth-child(2) {
  animation-delay: calc(-0.3s / var(--loader-speed, 1));
}

.ld-chomp__dot:nth-child(3) {
  animation-delay: calc(-0.6s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-chomp__top,
.ld-loader[data-paused="true"] .ld-chomp__bottom,
.ld-loader[data-paused="true"] .ld-chomp__dot {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-chomp__top,
  .ld-chomp__bottom,
  .ld-chomp__dot {
    animation: none;
  }

  .ld-chomp__top {
    transform: rotate(-28deg);
  }

  .ld-chomp__bottom {
    transform: rotate(28deg);
  }

  .ld-chomp__dot:nth-child(1) {
    transform: translateX(-5px);
    opacity: 1;
  }

  .ld-chomp__dot:nth-child(2) {
    transform: translateX(0px);
    opacity: 1;
  }

  .ld-chomp__dot:nth-child(3) {
    opacity: 0;
  }
}

@keyframes ld-chomp-top {
  0%,
  100% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(-32deg);
  }
}

@keyframes ld-chomp-bottom {
  0%,
  100% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(32deg);
  }
}

@keyframes ld-chomp-feed {
  0% {
    transform: translateX(1px);
    opacity: 0;
  }

  15%,
  85% {
    opacity: 1;
  }

  100% {
    transform: translateX(-11.5px);
    opacity: 0;
  }
}
`;

export function Chomp(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-chomp" css={CHOMP_CSS} />
      <svg className="ld-chomp" viewBox="0 0 24 24">
        <g>
          <circle className="ld-chomp__dot" cx="21" cy="12" r="1.2" />
          <circle className="ld-chomp__dot" cx="21" cy="12" r="1.2" />
          <circle className="ld-chomp__dot" cx="21" cy="12" r="1.2" />
        </g>
        <path className="ld-chomp__top" d="M2.5 12 A5 5 0 0 1 12.5 12 Z" />
        <path className="ld-chomp__bottom" d="M2.5 12 A5 5 0 0 0 12.5 12 Z" />
      </svg>
    </Loader>
  );
}
