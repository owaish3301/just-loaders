import type { CSSProperties } from "react";
import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const DOLLAR_CSS = `
.ld-dollar {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  perspective: calc(var(--loader-size, 1em) * 2.6);
}

.ld-dollar__coin {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transform-origin: center;
  animation: ld-dollar-flip calc(1.75s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-dollar__face,
.ld-dollar__edge {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

.ld-dollar__face {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.ld-dollar__face--front {
  transform: translateZ(calc(var(--loader-size, 1em) * 0.045));
}

.ld-dollar__face--back {
  transform: rotateY(180deg) translateZ(calc(var(--loader-size, 1em) * 0.045));
  opacity: 0.85;
}

.ld-dollar__edge {
  transform: translateZ(calc(var(--loader-size, 1em) * var(--z)));
  opacity: 0.48;
}

.ld-dollar__svg {
  width: 100%;
  height: 100%;
  display: block;
}

.ld-dollar__ring,
.ld-dollar__glyph {
  fill: none;
  stroke: var(--loader-color);
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ld-dollar__ring {
  stroke-width: 1.65;
}

.ld-dollar__glyph {
  stroke-width: 1.5;
}

.ld-dollar__shadow {
  position: absolute;
  left: 50%;
  bottom: 2%;
  width: 48%;
  height: 7%;
  border-radius: 999px;
  background: var(--loader-color);
  transform: translateX(-50%) scaleX(1);
  opacity: 0.22;
  animation: ld-dollar-shadow calc(1.75s / var(--loader-speed, 1)) ease-in-out infinite;
}

.ld-loader[data-paused="true"] .ld-dollar__coin,
.ld-loader[data-paused="true"] .ld-dollar__shadow {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-dollar__coin,
  .ld-dollar__shadow {
    animation: none;
  }

  .ld-dollar__coin {
    transform: none;
  }

  .ld-dollar__shadow {
    transform: translateX(-50%) scaleX(1);
    opacity: 0.22;
  }
}

@media (forced-colors: active) {
  .ld-dollar__shadow {
    background: CanvasText;
  }
}

@keyframes ld-dollar-flip {
  0%,
  10% {
    transform: translateY(0%) rotateX(8deg) rotateY(0deg) scale(1);
  }

  18% {
    transform: translateY(3%) rotateX(12deg) rotateY(0deg) scale(1.04, 0.94);
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  44% {
    transform: translateY(-11%) rotateX(16deg) rotateY(180deg) scale(1);
    animation-timing-function: cubic-bezier(0.55, 0, 0.78, 0.78);
  }

  66% {
    transform: translateY(2%) rotateX(10deg) rotateY(360deg) scale(1.03, 0.95);
    animation-timing-function: ease-out;
  }

  76%,
  100% {
    transform: translateY(0%) rotateX(8deg) rotateY(360deg) scale(1);
  }
}

@keyframes ld-dollar-shadow {
  0%,
  10%,
  76%,
  100% {
    transform: translateX(-50%) scaleX(1);
    opacity: 0.22;
  }

  18% {
    transform: translateX(-50%) scaleX(1.08);
    opacity: 0.26;
  }

  44% {
    transform: translateX(-50%) scaleX(0.48);
    opacity: 0.1;
  }

  66% {
    transform: translateX(-50%) scaleX(1.06);
    opacity: 0.25;
  }
}
`;

const EDGE_DEPTHS = [-0.022, 0, 0.022] as const;

function CoinSvg({ withGlyph }: { withGlyph: boolean }) {
  return (
    <svg className="ld-dollar__svg" viewBox="0 0 24 24">
      <circle className="ld-dollar__ring" cx="12" cy="11.6" r="7.8" />
      {withGlyph ? (
        <>
          <line className="ld-dollar__glyph" x1="12" y1="5.8" x2="12" y2="17.4" />
          <path
            className="ld-dollar__glyph"
            d="M14.5 9.1 C14.5 7.9 13.4 7.3 12 7.3 C10.4 7.3 9.3 8.2 9.3 9.5 C9.3 10.9 10.6 11.3 12 11.6 C13.4 11.9 14.7 12.3 14.7 13.7 C14.7 15 13.6 15.9 12 15.9 C10.6 15.9 9.5 15.3 9.5 14.1"
          />
        </>
      ) : null}
    </svg>
  );
}

export function Dollar(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-dollar" css={DOLLAR_CSS} />
      <span className="ld-dollar">
        <span className="ld-dollar__shadow" />
        <span className="ld-dollar__coin">
          {EDGE_DEPTHS.map((z) => (
            <span
              key={z}
              className="ld-dollar__edge"
              style={{ "--z": z } as CSSProperties}
            >
              <CoinSvg withGlyph={false} />
            </span>
          ))}
          <span className="ld-dollar__face ld-dollar__face--back">
            <CoinSvg withGlyph />
          </span>
          <span className="ld-dollar__face ld-dollar__face--front">
            <CoinSvg withGlyph />
          </span>
        </span>
      </span>
    </Loader>
  );
}
