import type { ComponentType } from "react";
import { Atom } from "@repo/ui/loaders/atom";
import { Bars } from "@repo/ui/loaders/bars";
import { Bloom } from "@repo/ui/loaders/bloom";
import { Bounce } from "@repo/ui/loaders/bounce";
import { Comet } from "@repo/ui/loaders/comet";
import { Cross } from "@repo/ui/loaders/cross";
import { Dash } from "@repo/ui/loaders/dash";
import { Dots } from "@repo/ui/loaders/dots";
import { Flip } from "@repo/ui/loaders/flip";
import { Grid } from "@repo/ui/loaders/grid";
import { Helix } from "@repo/ui/loaders/helix";
import { Ladder } from "@repo/ui/loaders/ladder";
import { Loop } from "@repo/ui/loaders/loop";
import { Orbit } from "@repo/ui/loaders/orbit";
import { Pendulum } from "@repo/ui/loaders/pendulum";
import { Pixels } from "@repo/ui/loaders/pixels";
import { Pulse } from "@repo/ui/loaders/pulse";
import { Ripple } from "@repo/ui/loaders/ripple";
import { Spinner } from "@repo/ui/loaders/spinner";
import { Square } from "@repo/ui/loaders/square";
import { Steps } from "@repo/ui/loaders/steps";
import { Sweep } from "@repo/ui/loaders/sweep";
import { Triangle } from "@repo/ui/loaders/triangle";
import { Wave } from "@repo/ui/loaders/wave";
import { Zigzag } from "@repo/ui/loaders/zigzag";
import type { LoaderProps } from "@repo/ui/shared/types";

export type CatalogEntry = {
  id: string;
  name: string;
  fileName: string;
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
    use: "For a button.",
    snippet: `import { Spinner } from "./spinner";

<Spinner size={20} />`,
    Component: Spinner,
  },
  {
    id: "dots",
    name: "Dots",
    fileName: "dots.tsx",
    use: "For an inline status.",
    snippet: `import { Dots } from "./dots";

<Dots size={18} label="Saving" />`,
    Component: Dots,
  },
  {
    id: "bars",
    name: "Bars",
    fileName: "bars.tsx",
    use: "For a page wait.",
    snippet: `import { Bars } from "./bars";

<Bars size={32} speed={0.9} />`,
    Component: Bars,
  },
  {
    id: "pulse",
    name: "Pulse",
    fileName: "pulse.tsx",
    use: "For a soft wait.",
    snippet: `import { Pulse } from "./pulse";

<Pulse size={36} />`,
    Component: Pulse,
  },
  {
    id: "orbit",
    name: "Orbit",
    fileName: "orbit.tsx",
    use: "For a pending action.",
    snippet: `import { Orbit } from "./orbit";

<Orbit size={28} label="Working" />`,
    Component: Orbit,
  },
  {
    id: "atom",
    name: "Atom",
    fileName: "atom.tsx",
    use: "For a process that is running.",
    snippet: `import { Atom } from "./atom";

<Atom size={28} />`,
    Component: Atom,
  },
  {
    id: "bloom",
    name: "Bloom",
    fileName: "bloom.tsx",
    use: "For a soft open.",
    snippet: `import { Bloom } from "./bloom";

<Bloom size={32} />`,
    Component: Bloom,
  },
  {
    id: "bounce",
    name: "Bounce",
    fileName: "bounce.tsx",
    use: "For a short wait.",
    snippet: `import { Bounce } from "./bounce";

<Bounce size={24} />`,
    Component: Bounce,
  },
  {
    id: "comet",
    name: "Comet",
    fileName: "comet.tsx",
    use: "For a long request.",
    snippet: `import { Comet } from "./comet";

<Comet size={28} />`,
    Component: Comet,
  },
  {
    id: "cross",
    name: "Cross",
    fileName: "cross.tsx",
    use: "For a centered wait.",
    snippet: `import { Cross } from "./cross";

<Cross size={24} />`,
    Component: Cross,
  },
  {
    id: "dash",
    name: "Dash",
    fileName: "dash.tsx",
    use: "For a line of progress.",
    snippet: `import { Dash } from "./dash";

<Dash size={32} />`,
    Component: Dash,
  },
  {
    id: "flip",
    name: "Flip",
    fileName: "flip.tsx",
    use: "For a card refresh.",
    snippet: `import { Flip } from "./flip";

<Flip size={24} />`,
    Component: Flip,
  },
  {
    id: "grid",
    name: "Grid",
    fileName: "grid.tsx",
    use: "For tiles loading in.",
    snippet: `import { Grid } from "./grid";

<Grid size={32} />`,
    Component: Grid,
  },
  {
    id: "helix",
    name: "Helix",
    fileName: "helix.tsx",
    use: "For a sync.",
    snippet: `import { Helix } from "./helix";

<Helix size={28} />`,
    Component: Helix,
  },
  {
    id: "ladder",
    name: "Ladder",
    fileName: "ladder.tsx",
    use: "For a list loading.",
    snippet: `import { Ladder } from "./ladder";

<Ladder size={28} />`,
    Component: Ladder,
  },
  {
    id: "loop",
    name: "Loop",
    fileName: "loop.tsx",
    use: "For an ongoing task.",
    snippet: `import { Loop } from "./loop";

<Loop size={36} />`,
    Component: Loop,
  },
  {
    id: "pendulum",
    name: "Pendulum",
    fileName: "pendulum.tsx",
    use: "For a timed wait.",
    snippet: `import { Pendulum } from "./pendulum";

<Pendulum size={28} />`,
    Component: Pendulum,
  },
  {
    id: "pixels",
    name: "Pixels",
    fileName: "pixels.tsx",
    use: "For an image loading.",
    snippet: `import { Pixels } from "./pixels";

<Pixels size={24} />`,
    Component: Pixels,
  },
  {
    id: "ripple",
    name: "Ripple",
    fileName: "ripple.tsx",
    use: "For a signal.",
    snippet: `import { Ripple } from "./ripple";

<Ripple size={32} />`,
    Component: Ripple,
  },
  {
    id: "square",
    name: "Square",
    fileName: "square.tsx",
    use: "For a frame loading.",
    snippet: `import { Square } from "./square";

<Square size={24} />`,
    Component: Square,
  },
  {
    id: "steps",
    name: "Steps",
    fileName: "steps.tsx",
    use: "For a staged task.",
    snippet: `import { Steps } from "./steps";

<Steps size={32} />`,
    Component: Steps,
  },
  {
    id: "sweep",
    name: "Sweep",
    fileName: "sweep.tsx",
    use: "For a scan.",
    snippet: `import { Sweep } from "./sweep";

<Sweep size={28} />`,
    Component: Sweep,
  },
  {
    id: "triangle",
    name: "Triangle",
    fileName: "triangle.tsx",
    use: "For a compact mark.",
    snippet: `import { Triangle } from "./triangle";

<Triangle size={24} />`,
    Component: Triangle,
  },
  {
    id: "wave",
    name: "Wave",
    fileName: "wave.tsx",
    use: "For text that is arriving.",
    snippet: `import { Wave } from "./wave";

<Wave size={28} />`,
    Component: Wave,
  },
  {
    id: "zigzag",
    name: "Zigzag",
    fileName: "zigzag.tsx",
    use: "For a transfer.",
    snippet: `import { Zigzag } from "./zigzag";

<Zigzag size={32} />`,
    Component: Zigzag,
  },
];
