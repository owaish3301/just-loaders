import type { CSSProperties } from "react";
import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

/**
 * Synapse — a tiny neural graph. A spark travels a reasoning path through
 * the network and each neuron fires as the spark reaches it, like a chain
 * of thought hopping from idea to idea.
 */

// Loop path through the neurons. `f` is where each neuron sits along the
// path (0–1), so it fires exactly when the spark's head arrives.
const NEURONS = [
  { x: 4.8, y: 12, f: 0 },
  { x: 10.2, y: 6.2, f: 0.207 },
  { x: 15.8, y: 9.1, f: 0.371 },
  { x: 19.2, y: 14.9, f: 0.547 },
  { x: 10.2, y: 17.8, f: 0.793 },
];

const PATH = "M4.8 12 L10.2 6.2 L15.8 9.1 L19.2 14.9 L10.2 17.8 Z";

const SYNAPSE_CSS = `
.ld-synapse {
  --ld-synapse-dur: calc(2.4s / var(--loader-speed, 1));
  width: 100%;
  height: 100%;
  display: block;
}

.ld-synapse__web {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 0.9;
  stroke-linejoin: round;
  opacity: 0.18;
}

.ld-synapse__spark {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 8 92;
  animation: ld-synapse-travel var(--ld-synapse-dur) linear infinite;
}

.ld-synapse__neuron {
  fill: var(--loader-color);
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0.35;
  animation: ld-synapse-fire var(--ld-synapse-dur) ease-out infinite;
  animation-delay: calc((var(--ld-f) - 1) * var(--ld-synapse-dur));
}

.ld-synapse__halo {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 0.6;
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: ld-synapse-halo var(--ld-synapse-dur) ease-out infinite;
  animation-delay: calc((var(--ld-f) - 1) * var(--ld-synapse-dur));
}

.ld-loader[data-paused="true"] .ld-synapse__spark,
.ld-loader[data-paused="true"] .ld-synapse__neuron,
.ld-loader[data-paused="true"] .ld-synapse__halo {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-synapse__spark,
  .ld-synapse__halo {
    animation: none;
    opacity: 0;
  }
  .ld-synapse__neuron {
    animation: none;
    opacity: 0.8;
  }
}

@keyframes ld-synapse-travel {
  from { stroke-dashoffset: 8; }
  to   { stroke-dashoffset: -92; }
}

@keyframes ld-synapse-fire {
  0%   { opacity: 1;    transform: scale(1.55); }
  25%  { opacity: 0.35; transform: scale(1); }
  100% { opacity: 0.35; transform: scale(1); }
}

@keyframes ld-synapse-halo {
  0%   { opacity: 0.7; transform: scale(1); }
  30%  { opacity: 0;   transform: scale(2.2); }
  100% { opacity: 0;   transform: scale(2.2); }
}
`;

export function Synapse(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-synapse" css={SYNAPSE_CSS} />
      <svg className="ld-synapse" viewBox="0 0 24 24">
        {/* Faint network: the loop plus a few cross-connections. */}
        <path className="ld-synapse__web" d={`${PATH} M10.2 6.2 L10.2 17.8 M15.8 9.1 L10.2 17.8 M4.8 12 L15.8 9.1`} />
        <path className="ld-synapse__spark" d={PATH} pathLength={100} />
        {NEURONS.map((n) => {
          const style = { "--ld-f": n.f } as CSSProperties;
          return (
            <g key={`${n.x}-${n.y}`} style={style}>
              <circle className="ld-synapse__halo" cx={n.x} cy={n.y} r="1.6" />
              <circle className="ld-synapse__neuron" cx={n.x} cy={n.y} r="1.6" />
            </g>
          );
        })}
      </svg>
    </Loader>
  );
}
