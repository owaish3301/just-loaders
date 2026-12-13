import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SEARCH_CSS = `
.ld-search {
  --ld-search-dur: calc(2.2s / var(--loader-speed, 1));
  width: 100%;
  height: 100%;
  display: block;
}

.ld-search__line {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.6;
  stroke-linecap: round;
  opacity: 0.22;
  animation: ld-search-line var(--ld-search-dur) ease-in-out infinite;
}

.ld-search__line--1 { animation-delay: 0s; }
.ld-search__line--2 { animation-delay: calc(-1.46s / var(--loader-speed, 1)); }
.ld-search__line--3 { animation-delay: calc(-0.73s / var(--loader-speed, 1)); }

.ld-search__lens {
  animation: ld-search-orbit var(--ld-search-dur) ease-in-out infinite;
}

.ld-search__glass,
.ld-search__handle {
  fill: none;
  stroke: var(--loader-color);
  stroke-linecap: round;
}

.ld-search__glass {
  stroke-width: 1.85;
}

.ld-search__handle {
  stroke-width: 2;
}

.ld-loader[data-paused="true"] .ld-search__line,
.ld-loader[data-paused="true"] .ld-search__lens {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-search__line,
  .ld-search__lens {
    animation: none;
  }

  .ld-search__line {
    opacity: 0.32;
  }

  .ld-search__lens {
    transform: translate(-0.8px, 0px);
  }
}

@keyframes ld-search-line {
  0%,
  45%,
  100% {
    opacity: 0.22;
  }

  18% {
    opacity: 0.72;
  }
}

@keyframes ld-search-orbit {
  0%,
  100% {
    transform: translate(-2.8px, -1.8px);
  }

  33% {
    transform: translate(1.4px, 0.2px);
  }

  66% {
    transform: translate(-2.2px, 2.2px);
  }
}
`;

export function Search(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-search" css={SEARCH_CSS} />
      <svg className="ld-search" viewBox="0 0 24 24">
        <line className="ld-search__line ld-search__line--1" x1="4" y1="6.5" x2="14" y2="6.5" />
        <line className="ld-search__line ld-search__line--2" x1="4" y1="12" x2="18.2" y2="12" />
        <line className="ld-search__line ld-search__line--3" x1="4" y1="17.5" x2="13" y2="17.5" />
        <g className="ld-search__lens">
          <circle className="ld-search__glass" cx="12.4" cy="10.4" r="4.1" />
          <line className="ld-search__handle" x1="15.4" y1="13.4" x2="19.3" y2="17.3" />
        </g>
      </svg>
    </Loader>
  );
}
