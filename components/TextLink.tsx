import type { ReactNode } from "react";
import { isTodo } from "@/content";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Underlined text link. External URLs open in a new tab.
 * Placeholder hrefs ("TODO: ...") render nothing, so unfinished links never ship broken.
 */
export function TextLink({ href, children, className = "" }: TextLinkProps) {
  if (isTodo(href)) return null;
  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      className={`link ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
