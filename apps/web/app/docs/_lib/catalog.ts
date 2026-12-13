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

export type DocLoaderEntry = {
  id: string;
  name: string;
  fileName: string;
  category: LoaderCategory;
  use: string;
  recommendedSize: number;
  snippet: string;
  Component: ComponentType<LoaderProps>;
};

export const docsCatalog: DocLoaderEntry[] = [
  { id: "spinner", name: "Spinner", fileName: "spinner.tsx", category: "Core", use: "For a button.", recommendedSize: 20, snippet: `<Spinner size={20} />`, Component: Spinner },
  { id: "ring", name: "Ring", fileName: "ring.tsx", category: "Core", use: "For a primary load.", recommendedSize: 24, snippet: `<Ring size={24} />`, Component: Ring },
  { id: "dots", name: "Dots", fileName: "dots.tsx", category: "Core", use: "For an inline status.", recommendedSize: 18, snippet: `<Dots size={18} label="Saving" />`, Component: Dots },
  { id: "bars", name: "Bars", fileName: "bars.tsx", category: "Core", use: "For a page wait.", recommendedSize: 32, snippet: `<Bars size={32} speed={0.9} />`, Component: Bars },
  { id: "orbit", name: "Orbit", fileName: "orbit.tsx", category: "Core", use: "For a pending action.", recommendedSize: 28, snippet: `<Orbit size={28} label="Working" />`, Component: Orbit },
  { id: "skeleton", name: "Skeleton", fileName: "skeleton.tsx", category: "Core", use: "For content placeholders.", recommendedSize: 32, snippet: `<Skeleton size={32} />`, Component: Skeleton },
  { id: "spokes", name: "Spokes", fileName: "spokes.tsx", category: "Core", use: "For a system wait.", recommendedSize: 24, snippet: `<Spokes size={24} />`, Component: Spokes },
  { id: "grid", name: "Grid", fileName: "grid.tsx", category: "Core", use: "For tiles loading in.", recommendedSize: 32, snippet: `<Grid size={32} />`, Component: Grid },

  { id: "synapse", name: "Synapse", fileName: "synapse.tsx", category: "AI & Agents", use: "For an agent reasoning through steps.", recommendedSize: 28, snippet: `<Synapse size={28} label="Thinking" />`, Component: Synapse },
  { id: "stream", name: "Stream", fileName: "stream.tsx", category: "AI & Agents", use: "For streaming or generating text.", recommendedSize: 28, snippet: `<Stream size={28} label="Generating" />`, Component: Stream },
  { id: "typing", name: "Typing", fileName: "typing.tsx", category: "AI & Agents", use: "For chat or AI replies.", recommendedSize: 24, snippet: `<Typing size={24} label="Typing" />`, Component: Typing },
  { id: "invoke", name: "Invoke", fileName: "invoke.tsx", category: "AI & Agents", use: "For an agent tool call.", recommendedSize: 24, snippet: `<Invoke size={24} label="Running tool" />`, Component: Invoke },
  { id: "search", name: "Search", fileName: "search.tsx", category: "AI & Agents", use: "For searching the web or sources.", recommendedSize: 24, snippet: `<Search size={24} label="Searching web" />`, Component: Search },
  { id: "read", name: "Read", fileName: "read.tsx", category: "AI & Agents", use: "For reading or scanning a file.", recommendedSize: 24, snippet: `<Read size={24} label="Reading file" />`, Component: Read },
  { id: "terminal", name: "Terminal", fileName: "terminal.tsx", category: "AI & Agents", use: "For running a command.", recommendedSize: 24, snippet: `<Terminal size={24} label="Running command" />`, Component: Terminal },
  { id: "shard", name: "Shard", fileName: "shard.tsx", category: "AI & Agents", use: "For image generation or processing.", recommendedSize: 28, snippet: `<Shard size={28} />`, Component: Shard },

  { id: "bloom", name: "Bloom", fileName: "bloom.tsx", category: "Process", use: "For a soft open.", recommendedSize: 32, snippet: `<Bloom size={32} />`, Component: Bloom },
  { id: "clock", name: "Clock", fileName: "clock.tsx", category: "Process", use: "For a timed process.", recommendedSize: 24, snippet: `<Clock size={24} />`, Component: Clock },
  { id: "comet", name: "Comet", fileName: "comet.tsx", category: "Process", use: "For a long request.", recommendedSize: 28, snippet: `<Comet size={28} />`, Component: Comet },
  { id: "dollar", name: "Dollar", fileName: "dollar.tsx", category: "Process", use: "For payments or billing.", recommendedSize: 28, snippet: `<Dollar size={28} />`, Component: Dollar },
  { id: "hourglass", name: "Hourglass", fileName: "hourglass.tsx", category: "Process", use: "For a countdown.", recommendedSize: 24, snippet: `<Hourglass size={24} />`, Component: Hourglass },
  { id: "loop", name: "Loop", fileName: "loop.tsx", category: "Process", use: "For an ongoing task.", recommendedSize: 36, snippet: `<Loop size={36} />`, Component: Loop },
  { id: "ripple", name: "Ripple", fileName: "ripple.tsx", category: "Process", use: "For a signal.", recommendedSize: 32, snippet: `<Ripple size={32} />`, Component: Ripple },
  { id: "rise", name: "Rise", fileName: "rise.tsx", category: "Process", use: "For uploading or syncing.", recommendedSize: 24, snippet: `<Rise size={24} />`, Component: Rise },
  { id: "rocket", name: "Rocket", fileName: "rocket.tsx", category: "Process", use: "For a launch or deploy.", recommendedSize: 28, snippet: `<Rocket size={28} />`, Component: Rocket },
  { id: "sweep", name: "Sweep", fileName: "sweep.tsx", category: "Process", use: "For a scan.", recommendedSize: 28, snippet: `<Sweep size={28} />`, Component: Sweep },

  { id: "bike", name: "Bike", fileName: "bike.tsx", category: "Playful", use: "For a journey.", recommendedSize: 28, snippet: `<Bike size={28} />`, Component: Bike },
  { id: "cat", name: "Cat", fileName: "cat.tsx", category: "Playful", use: "For a quiet wait.", recommendedSize: 28, snippet: `<Cat size={28} />`, Component: Cat },
  { id: "chomp", name: "Chomp", fileName: "chomp.tsx", category: "Playful", use: "For a playful wait.", recommendedSize: 28, snippet: `<Chomp size={28} />`, Component: Chomp },
  { id: "coffee", name: "Coffee", fileName: "coffee.tsx", category: "Playful", use: "For a longer build.", recommendedSize: 28, snippet: `<Coffee size={28} />`, Component: Coffee },
  { id: "ghost", name: "Ghost", fileName: "ghost.tsx", category: "Playful", use: "For a spooky wait.", recommendedSize: 28, snippet: `<Ghost size={28} />`, Component: Ghost },
  { id: "ricochet", name: "Ricochet", fileName: "ricochet.tsx", category: "Playful", use: "For an idle long wait.", recommendedSize: 28, snippet: `<Ricochet size={28} />`, Component: Ricochet },
];
