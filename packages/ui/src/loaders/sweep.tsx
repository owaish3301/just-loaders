import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const SWEEP_CSS = `
.ld-sweep {
  width: 82%;
  height: 82%;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg 250deg,
    var(--loader-color) 330deg,
    transparent 360deg
  );
  -webkit-mask: radial-gradient(farthest-side, transparent 56%, #000 58%);
  mask: radial-gradient(farthest-side, transparent 56%, #000 58%);
  animation: ld-sweep-spin calc(var(--loader-speed, 1) * 0.95s) linear infinite;
}

.ld-loader[data-paused="true"] .ld-sweep {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-sweep {
    animation: none;
  }
}

@keyframes ld-sweep-spin {
  to {
    transform: rotate(360deg);
  }
}
`;

export function Sweep(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-sweep" css={SWEEP_CSS} />
      <span className="ld-sweep" />
    </Loader>
  );
}
