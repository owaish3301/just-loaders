import { NextResponse } from "next/server";
import { catalogMeta } from "../catalog-meta";
import { loaderBody, standaloneShell } from "../standalone";

export const dynamic = "force-static";

export function GET() {
  const loaders = Object.fromEntries(
    catalogMeta.map((item) => [item.id, loaderBody(item.fileName)]),
  );

  return NextResponse.json(
    {
      shell: standaloneShell(),
      loaders,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    },
  );
}
