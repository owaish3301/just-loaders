import { NextResponse } from "next/server";
import { catalogMeta, type LoaderCategory } from "../catalog-meta";
import { REPO_URL, SITE_URL } from "../site";

export const dynamic = "force-static";

const CATEGORIES: readonly LoaderCategory[] = [
  "Core",
  "AI & Agents",
  "Process",
  "Playful",
];

export function GET() {
  const grouped = CATEGORIES.map((category) => {
    const entries = catalogMeta
      .filter((item) => item.category === category)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(
        (item) =>
          `- [${item.name}](${SITE_URL}/loaders/${item.id}) (\`${item.fileName}\`): ${item.use} Raw file: ${SITE_URL}/raw/${item.fileName}`,
      )
      .join("\n");
    return `### ${category}\n\n${entries}`;
  }).join("\n\n");

  const body = `# Just Loaders

> 32 zero-dependency React + SVG/CSS loading components you copy as a single \`.tsx\` file. No npm package to install; color defaults to \`currentColor\` and every loader renders accessible \`role="status"\` markup.

## How to Use

1. Fetch or copy a single standalone \`.tsx\` file (for example: \`curl -fsSL ${SITE_URL}/raw/spinner.tsx -o spinner.tsx\`).
2. Import and render it in React 18 or React 19:
   \`\`\`tsx
   import { Spinner } from "./spinner";

   <Spinner size={16} label="Saving" />
   \`\`\`

## Shared Props (\`LoaderProps\`)

- \`size\`: \`number | string\` (default \`1em\`; numbers become \`px\`)
- \`color\`: \`string\` (default \`currentColor\`)
- \`speed\`: \`number | string\` (default \`1\`; \`1.5\` is 1.5x faster, \`0.5\` is half speed)
- \`label\`: \`string\` (default \`"Loading"\`; visually hidden screen-reader text)
- \`paused\`: \`boolean\` (default \`false\`)
- \`className\`: \`string\`
- \`style\`: \`CSSProperties\`

## Documentation

- [Overview & Quick Start](${SITE_URL}/docs): Installation-free copy-paste workflow and React 18/19 architecture.
- [All Loaders](${SITE_URL}/docs/loaders): Filterable reference of all 32 loaders.
- [AI & Agent Patterns](${SITE_URL}/docs/ai-patterns): Recommended loaders for reasoning, tool calls, web search, file reads, terminal commands, and streaming.
- [Styling & CSS Variables](${SITE_URL}/docs/styling): \`currentColor\`, Tailwind \`text-*\` classes, and \`--loader-*\` custom properties.
- [Accessibility & Contrast](${SITE_URL}/docs/accessibility): \`role="status"\`, \`prefers-reduced-motion\`, and Windows High Contrast Mode.
- [Shared Props & API](${SITE_URL}/docs/api): Full TypeScript types and constants.

## Machine-Readable Endpoints

- [Complete LLM Handbook](${SITE_URL}/llms-full.txt): Full documentation and all 32 standalone loader implementations in one file.
- [Loader Sources JSON](${SITE_URL}/loaders.json): Shared shell + all 32 component bodies keyed by loader id.
- [GitHub Repository](${REPO_URL}): MIT-licensed source code.

## Loaders (32)

${grouped}
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
