export type LoaderCategory = "Core" | "AI & Agents" | "Process" | "Playful";

export type CatalogMeta = {
  id: string;
  name: string;
  fileName: string;
  category: LoaderCategory;
  use: string;
  snippet: string;
};

/** Metadata for all loaders. Keep in sync with `catalog.ts`. */
export const catalogMeta: CatalogMeta[] = [
  {
    id: "spinner",
    name: "Spinner",
    fileName: "spinner.tsx",
    category: "Core",
    use: "For a button.",
    snippet: `import { Spinner } from "./spinner";

<Spinner size={20} />`,
  },
  {
    id: "dots",
    name: "Dots",
    fileName: "dots.tsx",
    category: "Core",
    use: "For an inline status.",
    snippet: `import { Dots } from "./dots";

<Dots size={18} label="Saving" />`,
  },
  {
    id: "bars",
    name: "Bars",
    fileName: "bars.tsx",
    category: "Core",
    use: "For a page wait.",
    snippet: `import { Bars } from "./bars";

<Bars size={32} speed={0.9} />`,
  },
  {
    id: "orbit",
    name: "Orbit",
    fileName: "orbit.tsx",
    category: "Core",
    use: "For a pending action.",
    snippet: `import { Orbit } from "./orbit";

<Orbit size={28} label="Working" />`,
  },
  {
    id: "bloom",
    name: "Bloom",
    fileName: "bloom.tsx",
    category: "Process",
    use: "For a soft open.",
    snippet: `import { Bloom } from "./bloom";

<Bloom size={32} />`,
  },
  {
    id: "comet",
    name: "Comet",
    fileName: "comet.tsx",
    category: "Process",
    use: "For a long request.",
    snippet: `import { Comet } from "./comet";

<Comet size={28} />`,
  },
  {
    id: "grid",
    name: "Grid",
    fileName: "grid.tsx",
    category: "Core",
    use: "For tiles loading in.",
    snippet: `import { Grid } from "./grid";

<Grid size={32} />`,
  },
  {
    id: "loop",
    name: "Loop",
    fileName: "loop.tsx",
    category: "Process",
    use: "For an ongoing task.",
    snippet: `import { Loop } from "./loop";

<Loop size={36} />`,
  },
  {
    id: "ripple",
    name: "Ripple",
    fileName: "ripple.tsx",
    category: "Process",
    use: "For a signal.",
    snippet: `import { Ripple } from "./ripple";

<Ripple size={32} />`,
  },
  {
    id: "sweep",
    name: "Sweep",
    fileName: "sweep.tsx",
    category: "Process",
    use: "For a scan.",
    snippet: `import { Sweep } from "./sweep";

<Sweep size={28} />`,
  },
  {
    id: "clock",
    name: "Clock",
    fileName: "clock.tsx",
    category: "Process",
    use: "For a timed process.",
    snippet: `import { Clock } from "./clock";

<Clock size={24} />`,
  },
  {
    id: "ring",
    name: "Ring",
    fileName: "ring.tsx",
    category: "Core",
    use: "For a primary load.",
    snippet: `import { Ring } from "./ring";

<Ring size={24} />`,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    fileName: "skeleton.tsx",
    category: "Core",
    use: "For content placeholders.",
    snippet: `import { Skeleton } from "./skeleton";

<Skeleton size={32} />`,
  },
  {
    id: "spokes",
    name: "Spokes",
    fileName: "spokes.tsx",
    category: "Core",
    use: "For a system wait.",
    snippet: `import { Spokes } from "./spokes";

<Spokes size={24} />`,
  },
  {
    id: "typing",
    name: "Typing",
    fileName: "typing.tsx",
    category: "AI & Agents",
    use: "For chat or AI replies.",
    snippet: `import { Typing } from "./typing";

<Typing size={24} label="Typing" />`,
  },
  {
    id: "stream",
    name: "Stream",
    fileName: "stream.tsx",
    category: "AI & Agents",
    use: "For streaming or generating text.",
    snippet: `import { Stream } from "./stream";

<Stream size={28} label="Generating" />`,
  },
  {
    id: "synapse",
    name: "Synapse",
    fileName: "synapse.tsx",
    category: "AI & Agents",
    use: "For an agent reasoning through steps.",
    snippet: `import { Synapse } from "./synapse";

<Synapse size={28} label="Thinking" />`,
  },
  {
    id: "invoke",
    name: "Invoke",
    fileName: "invoke.tsx",
    category: "AI & Agents",
    use: "For an agent tool call.",
    snippet: `import { Invoke } from "./invoke";

<Invoke size={24} label="Running tool" />`,
  },
  {
    id: "search",
    name: "Search",
    fileName: "search.tsx",
    category: "AI & Agents",
    use: "For searching the web or sources.",
    snippet: `import { Search } from "./search";

<Search size={24} label="Searching web" />`,
  },
  {
    id: "read",
    name: "Read",
    fileName: "read.tsx",
    category: "AI & Agents",
    use: "For reading or scanning a file.",
    snippet: `import { Read } from "./read";

<Read size={24} label="Reading file" />`,
  },
  {
    id: "terminal",
    name: "Terminal",
    fileName: "terminal.tsx",
    category: "AI & Agents",
    use: "For running a command.",
    snippet: `import { Terminal } from "./terminal";

<Terminal size={24} label="Running command" />`,
  },
  {
    id: "chomp",
    name: "Chomp",
    fileName: "chomp.tsx",
    category: "Playful",
    use: "For a playful wait.",
    snippet: `import { Chomp } from "./chomp";

<Chomp size={28} />`,
  },
  {
    id: "bike",
    name: "Bike",
    fileName: "bike.tsx",
    category: "Playful",
    use: "For a journey.",
    snippet: `import { Bike } from "./bike";

<Bike size={28} />`,
  },
  {
    id: "cat",
    name: "Cat",
    fileName: "cat.tsx",
    category: "Playful",
    use: "For a quiet wait.",
    snippet: `import { Cat } from "./cat";

<Cat size={28} />`,
  },
  {
    id: "coffee",
    name: "Coffee",
    fileName: "coffee.tsx",
    category: "Playful",
    use: "For a longer build.",
    snippet: `import { Coffee } from "./coffee";

<Coffee size={28} />`,
  },
  {
    id: "ghost",
    name: "Ghost",
    fileName: "ghost.tsx",
    category: "Playful",
    use: "For a spooky wait.",
    snippet: `import { Ghost } from "./ghost";

<Ghost size={28} />`,
  },
  {
    id: "hourglass",
    name: "Hourglass",
    fileName: "hourglass.tsx",
    category: "Process",
    use: "For a countdown.",
    snippet: `import { Hourglass } from "./hourglass";

<Hourglass size={24} />`,
  },
  {
    id: "rocket",
    name: "Rocket",
    fileName: "rocket.tsx",
    category: "Process",
    use: "For a launch or deploy.",
    snippet: `import { Rocket } from "./rocket";

<Rocket size={28} />`,
  },
  {
    id: "ricochet",
    name: "Ricochet",
    fileName: "ricochet.tsx",
    category: "Playful",
    use: "For an idle long wait.",
    snippet: `import { Ricochet } from "./ricochet";

<Ricochet size={28} />`,
  },
  {
    id: "shard",
    name: "Shard",
    fileName: "shard.tsx",
    category: "AI & Agents",
    use: "For image generation or processing.",
    snippet: `import { Shard } from "./shard";

<Shard size={28} />`,
  },
  {
    id: "dollar",
    name: "Dollar",
    fileName: "dollar.tsx",
    category: "Process",
    use: "For payments or billing.",
    snippet: `import { Dollar } from "./dollar";

<Dollar size={28} />`,
  },
  {
    id: "rise",
    name: "Rise",
    fileName: "rise.tsx",
    category: "Process",
    use: "For uploading or syncing.",
    snippet: `import { Rise } from "./rise";

<Rise size={24} />`,
  },
];
