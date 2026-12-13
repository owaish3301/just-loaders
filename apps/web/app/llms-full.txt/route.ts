import { NextResponse } from "next/server";
import { catalogMeta, type LoaderCategory } from "../catalog-meta";
import { REPO_URL, SITE_URL } from "../site";
import { loaderBody, standaloneShell } from "../standalone";

export const dynamic = "force-static";

const CATEGORIES: readonly LoaderCategory[] = [
  "Core",
  "AI & Agents",
  "Process",
  "Playful",
];

export function GET() {
  const catalogSections = CATEGORIES.map((category) => {
    const entries = catalogMeta
      .filter((item) => item.category === category)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(
        (item) => `### ${item.name} (\`${item.fileName}\`)

- **Category:** ${item.category}
- **Use case:** ${item.use}
- **Page:** ${SITE_URL}/loaders/${item.id}
- **Raw file:** \`curl -fsSL ${SITE_URL}/raw/${item.fileName} -o ${item.fileName}\`

\`\`\`tsx
${item.snippet}
\`\`\`

\`\`\`tsx
${loaderBody(item.fileName)}
\`\`\``,
      )
      .join("\n\n");

    return `## ${category} Loaders\n\n${entries}`;
  }).join("\n\n");

  const body = `# Just Loaders — Complete Reference

> 32 zero-dependency React + SVG/CSS loading components distributed as standalone copy-paste \`.tsx\` files.
> Website: ${SITE_URL}
> Repository: ${REPO_URL}

## Architecture & Installation

Just Loaders has **no npm package** and **zero runtime dependencies**.
To use any loader:
1. Copy the shared shell + loader body below into a single file (e.g. \`components/loaders/spinner.tsx\`), or download directly from \`${SITE_URL}/raw/<fileName>\`.
2. Import and render it. Scoped \`.ld-*\` CSS is injected via \`<StyleTag />\`, which works in React 18 and deduplicates automatically in React 19 via \`href\` and \`precedence="default"\`.

## Shared Props (\`LoaderProps\`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| \`size\` | \`number \\| string\` | \`1em\` | Numbers convert to \`px\`; strings pass through as CSS lengths. |
| \`color\` | \`string\` | \`currentColor\` | Sets \`--loader-color\`. Inherits surrounding text color by default. |
| \`speed\` | \`number \\| string\` | \`1\` | Playback speed multiplier (\`0.5\` = slower, \`1.5\` = faster). |
| \`label\` | \`string\` | \`"Loading"\` | Visually hidden screen-reader status label inside \`role="status"\`. |
| \`paused\` | \`boolean\` | \`false\` | Pauses CSS animations when \`true\`. |
| \`className\` | \`string\` | — | Forwarded onto root \`role="status"\` span. |
| \`style\` | \`CSSProperties\` | — | Merged onto root span after \`--loader-*\` CSS variables. |

## Shared Shell (Included in Every Standalone File)

Every raw file at \`${SITE_URL}/raw/<fileName>\` prepends this shell once before the loader component:

\`\`\`tsx
${standaloneShell()}
\`\`\`

${catalogSections}
`;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
