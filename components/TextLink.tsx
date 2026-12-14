import type { ReactNode } from "react";
import { isTodo } from "@/content";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Adds a ↗ that nudges up and right on hover. */
  arrow?: boolean;
};

/**
 * Text link with an accent underline that grows on hover. External URLs open in
 * a new tab. Placeholder hrefs ("TODO: ...") render nothing, so unfinished links never ship broken.
 */
export function TextLink({ href, children, className = "", arrow = false }: TextLinkProps) {
  if (isTodo(href)) return null;
  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      className={`link group/link ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        >
          ↗
        </span>
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
