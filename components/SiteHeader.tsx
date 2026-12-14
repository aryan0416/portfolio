import { nav, site } from "@/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-column items-center justify-between gap-6 px-gutter py-4">
        <a
          href="#top"
          aria-label={`${site.name}, back to top`}
          className="whitespace-nowrap font-serif text-xl leading-none hover:text-accent"
        >
          <span className="sm:hidden" aria-hidden="true">AD</span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex gap-4 font-mono text-label uppercase sm:gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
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
