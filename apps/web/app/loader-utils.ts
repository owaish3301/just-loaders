import type { ComponentType } from "react";
import { Spinner } from "@repo/ui/loaders/spinner";
import type { LoaderProps } from "@repo/ui/shared/types";
import { trackEvent } from "./analytics";

export type LoaderComponent = ComponentType<LoaderProps>;

export const LOADER_IMPORTERS: Record<string, () => Promise<LoaderComponent>> = {
  bars: () => import("@repo/ui/loaders/bars").then((m) => m.Bars),
  bike: () => import("@repo/ui/loaders/bike").then((m) => m.Bike),
  bloom: () => import("@repo/ui/loaders/bloom").then((m) => m.Bloom),
  cat: () => import("@repo/ui/loaders/cat").then((m) => m.Cat),
  chomp: () => import("@repo/ui/loaders/chomp").then((m) => m.Chomp),
  clock: () => import("@repo/ui/loaders/clock").then((m) => m.Clock),
  coffee: () => import("@repo/ui/loaders/coffee").then((m) => m.Coffee),
  comet: () => import("@repo/ui/loaders/comet").then((m) => m.Comet),
  dollar: () => import("@repo/ui/loaders/dollar").then((m) => m.Dollar),
  dots: () => import("@repo/ui/loaders/dots").then((m) => m.Dots),
  ghost: () => import("@repo/ui/loaders/ghost").then((m) => m.Ghost),
  grid: () => import("@repo/ui/loaders/grid").then((m) => m.Grid),
  hourglass: () => import("@repo/ui/loaders/hourglass").then((m) => m.Hourglass),
  invoke: () => import("@repo/ui/loaders/invoke").then((m) => m.Invoke),
  loop: () => import("@repo/ui/loaders/loop").then((m) => m.Loop),
  orbit: () => import("@repo/ui/loaders/orbit").then((m) => m.Orbit),
  read: () => import("@repo/ui/loaders/read").then((m) => m.Read),
  ricochet: () => import("@repo/ui/loaders/ricochet").then((m) => m.Ricochet),
  ring: () => import("@repo/ui/loaders/ring").then((m) => m.Ring),
  ripple: () => import("@repo/ui/loaders/ripple").then((m) => m.Ripple),
  rise: () => import("@repo/ui/loaders/rise").then((m) => m.Rise),
  rocket: () => import("@repo/ui/loaders/rocket").then((m) => m.Rocket),
  search: () => import("@repo/ui/loaders/search").then((m) => m.Search),
  shard: () => import("@repo/ui/loaders/shard").then((m) => m.Shard),
  skeleton: () => import("@repo/ui/loaders/skeleton").then((m) => m.Skeleton),
  spinner: () => Promise.resolve(Spinner),
  spokes: () => import("@repo/ui/loaders/spokes").then((m) => m.Spokes),
  stream: () => import("@repo/ui/loaders/stream").then((m) => m.Stream),
  sweep: () => import("@repo/ui/loaders/sweep").then((m) => m.Sweep),
  synapse: () => import("@repo/ui/loaders/synapse").then((m) => m.Synapse),
  terminal: () => import("@repo/ui/loaders/terminal").then((m) => m.Terminal),
  typing: () => import("@repo/ui/loaders/typing").then((m) => m.Typing),
};

export function buildSnippet(
  name: string,
  fileName: string,
  options: {
    size: number;
    color: string;
    speed: number;
    paused: boolean;
  },
) {
  const importName = fileName.replace(/\.tsx$/, "");
  const props = [`size={${options.size}}`];
  if (options.color !== "currentColor") {
    props.push(`color="${options.color}"`);
  }
  if (options.speed !== 1) {
    props.push(`speed={${options.speed}}`);
  }
  if (options.paused) {
    props.push("paused");
  }
  return `// Import from wherever you saved ${fileName}\nimport { ${name} } from "./${importName}";\n\n<${name} ${props.join(" ")} />`;
}

export function downloadSource(fileName: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  trackEvent("file_downloaded", { fileName });
}
