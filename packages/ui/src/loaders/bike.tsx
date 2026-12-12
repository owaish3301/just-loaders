import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const BIKE_CSS = `
.ld-bike {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-bike__road {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-dasharray: 3 4;
  opacity: 0.25;
  animation: ld-bike-road calc(0.42s / var(--loader-speed, 1)) linear infinite;
}

.ld-bike__ride {
  animation: ld-bike-bob calc(0.35s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-bike__wheel {
  transform-box: view-box;
  animation: ld-bike-spin calc(0.7s / var(--loader-speed, 1)) linear infinite;
}

.ld-bike__wheel--rear {
  transform-origin: 6px 17.5px;
}

.ld-bike__wheel--front {
  transform-origin: 18px 17.5px;
}

.ld-bike__tire {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.4;
}

.ld-bike__spoke {
  stroke: var(--loader-color);
  stroke-width: 1;
  opacity: 0.4;
}

.ld-bike__frame {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.6;
}

.ld-bike__head {
  fill: var(--loader-color);
}

.ld-bike__torso {
  stroke: var(--loader-color);
  stroke-width: 2.1;
  stroke-linecap: round;
}

.ld-bike__arm {
  stroke: var(--loader-color);
  stroke-width: 1.35;
  stroke-linecap: round;
}

.ld-bike__leg {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-box: view-box;
  transform-origin: 9.2px 11.8px;
  animation: ld-bike-pedal calc(0.35s / var(--loader-speed, 1)) ease-in-out infinite alternate;
}

.ld-bike__leg--back {
  opacity: 0.35;
  animation-delay: calc(-0.35s / var(--loader-speed, 1));
}

.ld-loader[data-paused="true"] .ld-bike__road,
.ld-loader[data-paused="true"] .ld-bike__ride,
.ld-loader[data-paused="true"] .ld-bike__wheel,
.ld-loader[data-paused="true"] .ld-bike__leg {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-bike__road,
  .ld-bike__ride,
  .ld-bike__wheel,
  .ld-bike__leg {
    animation: none;
  }

  .ld-bike__leg--front {
    transform: rotate(10deg);
  }

  .ld-bike__leg--back {
    transform: rotate(-10deg);
  }
}

@keyframes ld-bike-road {
  to {
    stroke-dashoffset: 7;
  }
}

@keyframes ld-bike-bob {
  from {
    transform: translateY(0px);
  }

  to {
    transform: translateY(-0.55px);
  }
}

@keyframes ld-bike-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes ld-bike-pedal {
  from {
    transform: rotate(-14deg);
  }

  to {
    transform: rotate(14deg);
  }
}
`;

export function Bike(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-bike" css={BIKE_CSS} />
      <svg className="ld-bike" viewBox="0 0 24 24">
        <line className="ld-bike__road" x1="2" y1="21.4" x2="22" y2="21.4" />
        <g className="ld-bike__ride">
          <g className="ld-bike__wheel ld-bike__wheel--rear">
            <circle className="ld-bike__tire" cx="6" cy="17.5" r="3.2" />
            <line className="ld-bike__spoke" x1="6" y1="14.5" x2="6" y2="20.5" />
            <line className="ld-bike__spoke" x1="3" y1="17.5" x2="9" y2="17.5" />
          </g>
          <g className="ld-bike__wheel ld-bike__wheel--front">
            <circle className="ld-bike__tire" cx="18" cy="17.5" r="3.2" />
            <line className="ld-bike__spoke" x1="18" y1="14.5" x2="18" y2="20.5" />
            <line className="ld-bike__spoke" x1="15" y1="17.5" x2="21" y2="17.5" />
          </g>
          <path
            className="ld-bike__frame"
            d="M6 17.5 L11 17.5 L15.5 11.5 L9.5 12.5 Z M11 17.5 L9.5 12.5 M15.5 11.5 L18 17.5 M15.5 11.5 L17 11.5"
          />
          <path
            className="ld-bike__leg ld-bike__leg--back"
            d="M9.2 11.8 L11.8 14.3 L10.8 17.5"
          />
          <line className="ld-bike__torso" x1="9.2" y1="11.8" x2="12.6" y2="8.2" />
          <line className="ld-bike__arm" x1="12.6" y1="8.2" x2="16.4" y2="11.4" />
          <path
            className="ld-bike__leg ld-bike__leg--front"
            d="M9.2 11.8 L11.8 14.3 L10.8 17.5"
          />
          <circle className="ld-bike__head" cx="13.5" cy="5.5" r="1.7" />
        </g>
      </svg>
    </Loader>
  );
}
