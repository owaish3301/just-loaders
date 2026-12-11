export function StyleTag({ id, css }: { id: string; css: string }) {
  return <style id={id}>{css}</style>;
}
