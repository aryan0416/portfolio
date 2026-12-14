import { nav, site } from "@/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-gutter py-4">
        <a
          href="#top"
          className="whitespace-nowrap font-serif text-xl leading-none hover:text-accent"
        >
          <span className="sm:hidden" aria-hidden="true">
            AD
          </span>
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex gap-3 font-mono text-label uppercase sm:gap-6">
            {nav.map((item) => (
              <li key={item.href} className={item.href === "#about" ? "max-sm:hidden" : undefined}>
                <a
                  href={item.href}
                  className="relative text-muted transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
