import type { ReactNode } from "react";
import { isTodo } from "@/content";

/** Renders text, or a visible dashed placeholder when the value is still a TODO. */
export function Text({ value, children }: { value: string; children?: ReactNode }) {
  if (isTodo(value)) {
    return (
      <span className="border-b border-dashed border-muted font-mono text-sm text-muted">
        {value}
      </span>
    );
  }
  return <>{children ?? value}</>;
}
