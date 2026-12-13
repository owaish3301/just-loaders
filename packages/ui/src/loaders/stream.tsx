import type { LoaderProps } from "@repo/ui/shared/types";
import { Loader } from "@repo/ui/shared/loader";
import { StyleTag } from "@repo/ui/shared/style-tag";

const STREAM_CSS = `
.ld-stream {
  --ld-stream-dur: calc(2.6s / var(--loader-speed, 1));
  --ld-stream-delay: calc(-1.45s / var(--loader-speed, 1));
  width: 100%;
  height: 100%;
  display: block;
}

.ld-stream__token {
  fill: none;
  stroke: var(--loader-color);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 10 14;
  stroke-dashoffset: 10.2;
  opacity: 0;
  animation-duration: var(--ld-stream-dur);
  animation-delay: var(--ld-stream-delay);
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.ld-stream__token--1 { animation-name: ld-stream-t1; }
.ld-stream__token--2 { animation-name: ld-stream-t2; }
.ld-stream__token--3 { animation-name: ld-stream-t3; }
.ld-stream__token--4 { animation-name: ld-stream-t4; }
.ld-stream__token--5 { animation-name: ld-stream-t5; }
.ld-stream__token--6 { animation-name: ld-stream-t6; }
.ld-stream__token--7 { animation-name: ld-stream-t7; }

.ld-stream__caret {
  fill: var(--loader-color);
  animation: ld-stream-caret var(--ld-stream-dur) linear var(--ld-stream-delay) infinite;
}

.ld-loader[data-paused="true"] .ld-stream__token,
.ld-loader[data-paused="true"] .ld-stream__caret {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .ld-stream__token,
  .ld-stream__caret {
    animation: none;
  }

  .ld-stream__token {
    stroke-dashoffset: 0;
    opacity: 0.85;
  }

  .ld-stream__caret {
    transform: translate(15.2px, 17.8px);
    opacity: 1;
  }
}

@keyframes ld-stream-t1 {
  0% { stroke-dashoffset: 10.2; opacity: 0; }
  1% { opacity: 0.92; }
  10%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-t2 {
  0%, 10% { stroke-dashoffset: 10.2; opacity: 0; }
  11% { opacity: 0.92; }
  22%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-t3 {
  0%, 22% { stroke-dashoffset: 10.2; opacity: 0; }
  23% { opacity: 0.92; }
  29%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-t4 {
  0%, 31.5% { stroke-dashoffset: 10.2; opacity: 0; }
  32.5% { opacity: 0.92; }
  46%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-t5 {
  0%, 46% { stroke-dashoffset: 10.2; opacity: 0; }
  47% { opacity: 0.92; }
  60%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-t6 {
  0%, 62.5% { stroke-dashoffset: 10.2; opacity: 0; }
  63.5% { opacity: 0.92; }
  72%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-t7 {
  0%, 72% { stroke-dashoffset: 10.2; opacity: 0; }
  73% { opacity: 0.92; }
  80%, 88% { stroke-dashoffset: 0; opacity: 0.92; }
  95%, 100% { stroke-dashoffset: 0; opacity: 0; }
}

@keyframes ld-stream-caret {
  0% { transform: translate(3px, 6.2px); opacity: 1; }
  10% { transform: translate(8.4px, 6.2px); opacity: 1; }
  22% { transform: translate(15.9px, 6.2px); opacity: 1; }
  29.5% { transform: translate(20.4px, 6.2px); opacity: 1; }
  31.5% { transform: translate(3px, 12px); opacity: 1; }
  46% { transform: translate(11.7px, 12px); opacity: 1; }
  60.5% { transform: translate(21.4px, 12px); opacity: 1; }
  62.5% { transform: translate(3px, 17.8px); opacity: 1; }
  72% { transform: translate(9.2px, 17.8px); opacity: 1; }
  80% { transform: translate(15.2px, 17.8px); opacity: 1; }
  84% { transform: translate(15.2px, 17.8px); opacity: 0.25; }
  88% { transform: translate(15.2px, 17.8px); opacity: 1; }
  93% { transform: translate(15.2px, 17.8px); opacity: 0; }
  97% { transform: translate(3px, 6.2px); opacity: 0; }
  100% { transform: translate(3px, 6.2px); opacity: 1; }
}
`;

const STREAM_TOKENS = [
  { id: 1, y: 6.2, x1: 4, x2: 6.2 },
  { id: 2, y: 6.2, x1: 9.9, x2: 13.7 },
  { id: 3, y: 6.2, x1: 17.4, x2: 18.2 },
  { id: 4, y: 12, x1: 4, x2: 9.5 },
  { id: 5, y: 12, x1: 13.2, x2: 19.2 },
  { id: 6, y: 17.8, x1: 4, x2: 7 },
  { id: 7, y: 17.8, x1: 10.7, x2: 12.8 },
] as const;

export function Stream(props: LoaderProps) {
  return (
    <Loader {...props}>
      <StyleTag id="ld-style-stream" css={STREAM_CSS} />
      <svg className="ld-stream" viewBox="0 0 24 24">
        {STREAM_TOKENS.map((t) => (
          <line
            key={t.id}
            className={`ld-stream__token ld-stream__token--${t.id}`}
            x1={t.x1}
            y1={t.y}
            x2={t.x2}
            y2={t.y}
            pathLength={10}
          />
        ))}
        <rect
          className="ld-stream__caret"
          x="-0.85"
          y="-2"
          width="1.7"
          height="4"
          rx="0.85"
        />
      </svg>
    </Loader>
  );
}
