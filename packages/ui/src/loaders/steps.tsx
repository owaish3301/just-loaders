import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const STEPS_CSS = `
.ld-steps {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
}

.ld-steps__block {
  width: 18%;
  height: 42%;
  background: var(--loader-color);
  opacity: 0.18;
  animation: ld-steps-on calc(var(--loader-speed, 1) * 1.2s) linear infinite;
}

.ld-steps__block:nth-child(2) {
  animation-delay: calc(var(--loader-speed, 1) * -0.9s);
}

.ld-steps__block:nth-child(3) {
  animation-delay: calc(var(--loader-speed, 1) * -0.6s);
}

.ld-steps__block:nth-child(4) {
  animation-delay: calc(var(--loader-speed, 1) * -0.3s);
}

.ld-loader[data-paused="true"] .ld-steps__block {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-steps__block {
    animation: none;
    opacity: 0.7;
  }
}

@keyframes ld-steps-on {
  0%,
  15% {
    opacity: 1;
  }

  25%,
  100% {
    opacity: 0.18;
  }
}
`;

export function Steps(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-steps" css={STEPS_CSS} />
      <span className="ld-steps">
        <span className="ld-steps__block" />
        <span className="ld-steps__block" />
        <span className="ld-steps__block" />
        <span className="ld-steps__block" />
      </span>
    </Loader>
  );
}
