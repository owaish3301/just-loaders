import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const CAT_CSS = `
.ld-cat {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-cat__outline,
.ld-cat__tail {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-cat__eye {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: center;
  animation: ld-cat-blink calc(2.4s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-cat__tail {
  transform-box: view-box;
  transform-origin: 15.2px 18.8px;
  animation: ld-cat-tail calc(0.85s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-loader[data-paused="true"] .ld-cat__eye,
.ld-loader[data-paused="true"] .ld-cat__tail {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-cat__eye,
  .ld-cat__tail {
    animation: none;
  }
}

@keyframes ld-cat-blink {
  0%,
  84%,
  94%,
  100% {
    transform: scaleY(1);
  }

  89% {
    transform: scaleY(0.15);
  }
}

@keyframes ld-cat-tail {
  from {
    transform: rotate(-8deg);
  }

  to {
    transform: rotate(12deg);
  }
}
`;

export function Cat(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-cat" css={CAT_CSS} />
      <svg className="ld-cat" viewBox="0 0 24 24">
        <path
          className="ld-cat__outline"
          d="M7.2 9.6 L7.5 5.2 L9.8 7.3 H12.2 L14.5 5.2 L14.8 9.6 C15.8 11.2 15.8 13.5 14.8 15.1 L15.4 19.5 H6.6 L7.2 15.1 C6.2 13.5 6.2 11.2 7.2 9.6 Z"
        />
        <circle className="ld-cat__eye" cx="9.6" cy="10.2" r="0.85" />
        <circle className="ld-cat__eye" cx="12.4" cy="10.2" r="0.85" />
        <path className="ld-cat__tail" d="M15.2 18.8 C18.5 18.8 19.4 15.4 18 13.4" />
      </svg>
    </Loader>
  );
}
