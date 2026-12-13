import { NextResponse } from "next/server";
import { catalogMeta } from "../../catalog-meta";
import { standaloneLoader } from "../../standalone";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return catalogMeta.map((item) => ({ file: item.fileName }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> },
) {
  const { file } = await context.params;
  const entry = catalogMeta.find((item) => item.fileName === file);
  if (!entry) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(standaloneLoader(entry.fileName), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
