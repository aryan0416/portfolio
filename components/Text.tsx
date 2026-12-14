import type { ReactNode } from "react";

const placeholder = "border-b border-dashed border-muted font-mono text-sm text-muted";

/**
 * Renders text. Any "TODO: ..." part is shown as a visible dashed placeholder,
 * whether it is the whole value or trails real text ("Won X. TODO: metrics").
 */
export function Text({ value, children }: { value: string; children?: ReactNode }) {
  const at = value.indexOf("TODO");
  if (at === -1) return <>{children ?? value}</>;

  const before = value.slice(0, at);
  return (
    <>
      {before}
      <span className={placeholder}>{value.slice(at)}</span>
    </>
  );
}
