export function StyleTag({ id, css }: { id: string; css: string }) {
  return (
    <style id={id} href={id} precedence="default">
      {css}
    </style>
  );
}
