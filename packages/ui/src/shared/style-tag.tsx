import { cache } from "react";

const clientEmittedIds = new Set<string>();

// Request-scoped on the React server build. The client build does not memoize.
const getServerEmittedIds = cache(() => new Set<string>());

export function StyleTag({ id, css }: { id: string; css: string }) {
  if (!shouldEmitStyle(id)) return null;
  return <style id={id}>{css}</style>;
}

function shouldEmitStyle(id: string): boolean {
  if (typeof window !== "undefined") {
    if (clientEmittedIds.has(id)) return false;
    clientEmittedIds.add(id);
    return true;
  }

  const emittedIds = getServerEmittedIds();
  const perRequest = emittedIds === getServerEmittedIds();
  // No request-scoped set: always render. The id keeps the tag identifiable.
  if (!perRequest) return true;
  if (emittedIds.has(id)) return false;
  emittedIds.add(id);
  return true;
}
