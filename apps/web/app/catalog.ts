import type { ComponentType } from "react";
import { Bars } from "@repo/ui/loaders/bars";
import { Bike } from "@repo/ui/loaders/bike";
import { Bloom } from "@repo/ui/loaders/bloom";
import { Cat } from "@repo/ui/loaders/cat";
import { Chomp } from "@repo/ui/loaders/chomp";
import { Clock } from "@repo/ui/loaders/clock";
import { Coffee } from "@repo/ui/loaders/coffee";
import { Comet } from "@repo/ui/loaders/comet";
import { Dollar } from "@repo/ui/loaders/dollar";
import { Dots } from "@repo/ui/loaders/dots";
import { Ghost } from "@repo/ui/loaders/ghost";
import { Grid } from "@repo/ui/loaders/grid";
import { Hourglass } from "@repo/ui/loaders/hourglass";
import { Invoke } from "@repo/ui/loaders/invoke";
import { Loop } from "@repo/ui/loaders/loop";
import { Orbit } from "@repo/ui/loaders/orbit";
import { Read } from "@repo/ui/loaders/read";
import { Ricochet } from "@repo/ui/loaders/ricochet";
import { Ring } from "@repo/ui/loaders/ring";
import { Ripple } from "@repo/ui/loaders/ripple";
import { Rise } from "@repo/ui/loaders/rise";
import { Rocket } from "@repo/ui/loaders/rocket";
import { Search } from "@repo/ui/loaders/search";
import { Shard } from "@repo/ui/loaders/shard";
import { Skeleton } from "@repo/ui/loaders/skeleton";
import { Spinner } from "@repo/ui/loaders/spinner";
import { Spokes } from "@repo/ui/loaders/spokes";
import { Stream } from "@repo/ui/loaders/stream";
import { Sweep } from "@repo/ui/loaders/sweep";
import { Synapse } from "@repo/ui/loaders/synapse";
import { Terminal } from "@repo/ui/loaders/terminal";
import { Typing } from "@repo/ui/loaders/typing";
import type { LoaderProps } from "@repo/ui/shared/types";
import { catalogMeta, type CatalogMeta, type LoaderCategory } from "./catalog-meta";

export type { LoaderCategory };

export type CatalogEntry = CatalogMeta & {
  Component: ComponentType<LoaderProps>;
};

const COMPONENTS: Record<string, ComponentType<LoaderProps>> = {
  bars: Bars,
  bike: Bike,
  bloom: Bloom,
  cat: Cat,
  chomp: Chomp,
  clock: Clock,
  coffee: Coffee,
  comet: Comet,
  dollar: Dollar,
  dots: Dots,
  ghost: Ghost,
  grid: Grid,
  hourglass: Hourglass,
  invoke: Invoke,
  loop: Loop,
  orbit: Orbit,
  read: Read,
  ricochet: Ricochet,
  ring: Ring,
  ripple: Ripple,
  rise: Rise,
  rocket: Rocket,
  search: Search,
  shard: Shard,
  skeleton: Skeleton,
  spinner: Spinner,
  spokes: Spokes,
  stream: Stream,
  sweep: Sweep,
  synapse: Synapse,
  terminal: Terminal,
  typing: Typing,
};

export const catalog: CatalogEntry[] = catalogMeta.map((entry) => ({
  ...entry,
  Component: COMPONENTS[entry.id] ?? Spinner,
}));
