import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "Docs — Just Loaders",
    template: "%s — Just Loaders Docs",
  },
  description:
    "Documentation for Just Loaders: 32 zero-dependency React + SVG/CSS loaders you copy as a single file.",
};

export default function DocsLayout({ children }: { children: ReactNode }) {
  return children;
}
