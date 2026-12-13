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

export type LoaderCategory = "Core" | "AI & Agents" | "Process" | "Playful";

export type CatalogEntry = {
  id: string;
  name: string;
  fileName: string;
  category: LoaderCategory;
  use: string;
  snippet: string;
  Component: ComponentType<LoaderProps>;
};

/** Add a loader here. The browser sorts and filters this list. */
export const catalog: CatalogEntry[] = [
  {
    id: "spinner",
    name: "Spinner",
    fileName: "spinner.tsx",
    category: "Core",
    use: "For a button.",
    snippet: `import { Spinner } from "./spinner";

<Spinner size={20} />`,
    Component: Spinner,
  },
  {
    id: "dots",
    name: "Dots",
    fileName: "dots.tsx",
    category: "Core",
    use: "For an inline status.",
    snippet: `import { Dots } from "./dots";

<Dots size={18} label="Saving" />`,
    Component: Dots,
  },
  {
    id: "bars",
    name: "Bars",
    fileName: "bars.tsx",
    category: "Core",
    use: "For a page wait.",
    snippet: `import { Bars } from "./bars";

<Bars size={32} speed={0.9} />`,
    Component: Bars,
  },
  {
    id: "orbit",
    name: "Orbit",
    fileName: "orbit.tsx",
    category: "Core",
    use: "For a pending action.",
    snippet: `import { Orbit } from "./orbit";

<Orbit size={28} label="Working" />`,
    Component: Orbit,
  },
  {
    id: "bloom",
    name: "Bloom",
    fileName: "bloom.tsx",
    category: "Process",
    use: "For a soft open.",
    snippet: `import { Bloom } from "./bloom";

<Bloom size={32} />`,
    Component: Bloom,
  },
  {
    id: "comet",
    name: "Comet",
    fileName: "comet.tsx",
    category: "Process",
    use: "For a long request.",
    snippet: `import { Comet } from "./comet";

<Comet size={28} />`,
    Component: Comet,
  },
  {
    id: "grid",
    name: "Grid",
    fileName: "grid.tsx",
    category: "Core",
    use: "For tiles loading in.",
    snippet: `import { Grid } from "./grid";

<Grid size={32} />`,
    Component: Grid,
  },
  {
    id: "loop",
    name: "Loop",
    fileName: "loop.tsx",
    category: "Process",
    use: "For an ongoing task.",
    snippet: `import { Loop } from "./loop";

<Loop size={36} />`,
    Component: Loop,
  },
  {
    id: "ripple",
    name: "Ripple",
    fileName: "ripple.tsx",
    category: "Process",
    use: "For a signal.",
    snippet: `import { Ripple } from "./ripple";

<Ripple size={32} />`,
    Component: Ripple,
  },
  {
    id: "sweep",
    name: "Sweep",
    fileName: "sweep.tsx",
    category: "Process",
    use: "For a scan.",
    snippet: `import { Sweep } from "./sweep";

<Sweep size={28} />`,
    Component: Sweep,
  },
  {
    id: "clock",
    name: "Clock",
    fileName: "clock.tsx",
    category: "Process",
    use: "For a timed process.",
    snippet: `import { Clock } from "./clock";

<Clock size={24} />`,
    Component: Clock,
  },
  {
    id: "ring",
    name: "Ring",
    fileName: "ring.tsx",
    category: "Core",
    use: "For a primary load.",
    snippet: `import { Ring } from "./ring";

<Ring size={24} />`,
    Component: Ring,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    fileName: "skeleton.tsx",
    category: "Core",
    use: "For content placeholders.",
    snippet: `import { Skeleton } from "./skeleton";

<Skeleton size={32} />`,
    Component: Skeleton,
  },
  {
    id: "spokes",
    name: "Spokes",
    fileName: "spokes.tsx",
    category: "Core",
    use: "For a system wait.",
    snippet: `import { Spokes } from "./spokes";

<Spokes size={24} />`,
    Component: Spokes,
  },
  {
    id: "typing",
    name: "Typing",
    fileName: "typing.tsx",
    category: "AI & Agents",
    use: "For chat or AI replies.",
    snippet: `import { Typing } from "./typing";

<Typing size={24} label="Typing" />`,
    Component: Typing,
  },
  {
    id: "stream",
    name: "Stream",
    fileName: "stream.tsx",
    category: "AI & Agents",
    use: "For streaming or generating text.",
    snippet: `import { Stream } from "./stream";

<Stream size={28} label="Generating" />`,
    Component: Stream,
  },
  {
    id: "synapse",
    name: "Synapse",
    fileName: "synapse.tsx",
    category: "AI & Agents",
    use: "For an agent reasoning through steps.",
    snippet: `import { Synapse } from "./synapse";

<Synapse size={28} label="Thinking" />`,
    Component: Synapse,
  },
  {
    id: "invoke",
    name: "Invoke",
    fileName: "invoke.tsx",
    category: "AI & Agents",
    use: "For an agent tool call.",
    snippet: `import { Invoke } from "./invoke";

<Invoke size={24} label="Running tool" />`,
    Component: Invoke,
  },
  {
    id: "search",
    name: "Search",
    fileName: "search.tsx",
    category: "AI & Agents",
    use: "For searching the web or sources.",
    snippet: `import { Search } from "./search";

<Search size={24} label="Searching web" />`,
    Component: Search,
  },
  {
    id: "read",
    name: "Read",
    fileName: "read.tsx",
    category: "AI & Agents",
    use: "For reading or scanning a file.",
    snippet: `import { Read } from "./read";

<Read size={24} label="Reading file" />`,
    Component: Read,
  },
  {
    id: "terminal",
    name: "Terminal",
    fileName: "terminal.tsx",
    category: "AI & Agents",
    use: "For running a command.",
    snippet: `import { Terminal } from "./terminal";

<Terminal size={24} label="Running command" />`,
    Component: Terminal,
  },
  {
    id: "chomp",
    name: "Chomp",
    fileName: "chomp.tsx",
    category: "Playful",
    use: "For a playful wait.",
    snippet: `import { Chomp } from "./chomp";

<Chomp size={28} />`,
    Component: Chomp,
  },
  {
    id: "bike",
    name: "Bike",
    fileName: "bike.tsx",
    category: "Playful",
    use: "For a journey.",
    snippet: `import { Bike } from "./bike";

<Bike size={28} />`,
    Component: Bike,
  },
  {
    id: "cat",
    name: "Cat",
    fileName: "cat.tsx",
    category: "Playful",
    use: "For a quiet wait.",
    snippet: `import { Cat } from "./cat";

<Cat size={28} />`,
    Component: Cat,
  },
  {
    id: "coffee",
    name: "Coffee",
    fileName: "coffee.tsx",
    category: "Playful",
    use: "For a longer build.",
    snippet: `import { Coffee } from "./coffee";

<Coffee size={28} />`,
    Component: Coffee,
  },
  {
    id: "ghost",
    name: "Ghost",
    fileName: "ghost.tsx",
    category: "Playful",
    use: "For a spooky wait.",
    snippet: `import { Ghost } from "./ghost";

<Ghost size={28} />`,
    Component: Ghost,
  },
  {
    id: "hourglass",
    name: "Hourglass",
    fileName: "hourglass.tsx",
    category: "Process",
    use: "For a countdown.",
    snippet: `import { Hourglass } from "./hourglass";

<Hourglass size={24} />`,
    Component: Hourglass,
  },
  {
    id: "rocket",
    name: "Rocket",
    fileName: "rocket.tsx",
    category: "Process",
    use: "For a launch or deploy.",
    snippet: `import { Rocket } from "./rocket";

<Rocket size={28} />`,
    Component: Rocket,
  },
  {
    id: "ricochet",
    name: "Ricochet",
    fileName: "ricochet.tsx",
    category: "Playful",
    use: "For an idle long wait.",
    snippet: `import { Ricochet } from "./ricochet";

<Ricochet size={28} />`,
    Component: Ricochet,
  },
  {
    id: "shard",
    name: "Shard",
    fileName: "shard.tsx",
    category: "AI & Agents",
    use: "For image generation or processing.",
    snippet: `import { Shard } from "./shard";

<Shard size={28} />`,
    Component: Shard,
  },
  {
    id: "dollar",
    name: "Dollar",
    fileName: "dollar.tsx",
    category: "Process",
    use: "For payments or billing.",
    snippet: `import { Dollar } from "./dollar";

<Dollar size={28} />`,
    Component: Dollar,
  },
  {
    id: "rise",
    name: "Rise",
    fileName: "rise.tsx",
    category: "Process",
    use: "For uploading or syncing.",
    snippet: `import { Rise } from "./rise";

<Rise size={24} />`,
    Component: Rise,
  },
];
