import type { ReactNode } from "react";

/** Marks a block to fade and lift in as it scrolls into view (see Animations.tsx). */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-reveal="" className={className}>
      {children}
    </div>
  );
}
