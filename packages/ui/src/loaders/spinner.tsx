import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SPINNER_CSS = `
.ld-spinner {
  width: 100%;
  height: 100%;
  display: block;
  animation: ld-spinner-spin calc(var(--loader-speed, 1) * 0.8s) linear infinite;
}

.ld-spinner__arc {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-dasharray: 18 48;
}

.ld-loader[data-paused="true"] .ld-spinner {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-spinner {
    animation: none;
  }
}

@keyframes ld-spinner-spin {
  to {
    transform: rotate(360deg);
  }
}
`;

export function Spinner(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-spinner" css={SPINNER_CSS} />
      <svg className="ld-spinner" viewBox="0 0 24 24">
        <circle className="ld-spinner__arc" cx="12" cy="12" r="8" />
      </svg>
    </Loader>
  );
}
