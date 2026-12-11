import type { ComponentType } from "react";
import { Bars } from "@repo/ui/loaders/bars";
import { Dots } from "@repo/ui/loaders/dots";
import { Orbit } from "@repo/ui/loaders/orbit";
import { Pulse } from "@repo/ui/loaders/pulse";
import { Spinner } from "@repo/ui/loaders/spinner";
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
];
