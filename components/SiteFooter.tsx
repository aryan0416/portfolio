import { isTodo, nav, site, socials } from "@/content";

const columns = [
  { title: "Sections", links: nav.filter((l) => l.href !== "#about") },
  { title: "Profiles", links: socials },
  {
    title: "Contact",
    links: [
      { label: "Email", href: `mailto:${site.email}` },
      { label: "Resume", href: site.resume },
      { label: "Back to top", href: "#top" },
    ].filter((l) => !isTodo(l.href)),
  },
];

const linkClass =
  "relative text-[#a9a49c] transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#e8a66e] after:transition-transform after:duration-300 hover:text-[#f1efeb] hover:after:scale-x-100 focus-visible:text-[#f1efeb]";

/**
 * Dark footer: links on #0d0d0d, then a long-exposure render of light-trail
 * rings around a particle tree. The image is a static, pre-rendered file
 * (public/footer), so it costs one lazy request and no script.
 */
export function SiteFooter() {
  return (
    <footer data-tone="ink" className="relative overflow-hidden bg-[#0d0d0d] text-[#f1efeb]">
      <div className="relative z-10 mx-auto max-w-page px-gutter pt-16 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
          <div className="max-w-md">
            <p className="font-serif text-3xl leading-none sm:text-4xl">{site.name}</p>
            <p className="mt-5 text-[#a9a49c]">{site.tagline}</p>
            <p className="mt-6">
              <a href={`mailto:${site.email}`} className={`${linkClass} break-all font-mono text-sm`}>
                {site.email}
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-label uppercase text-[#f1efeb]">{col.title}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => {
                    const external = /^https?:\/\//.test(l.href);
                    return (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className={linkClass}
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {l.label}
                          {external && <span className="sr-only"> (opens in a new tab)</span>}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-[#2a2825] pt-6 font-mono text-label text-[#a9a49c] sm:flex-row sm:justify-between">
          <p>
            Designed &amp; built by {site.name}, {site.builtYear}
          </p>
          <p>{site.location}</p>
        </div>
      </div>

      <picture>
        <source srcSet="/footer/long-exposure.avif" type="image/avif" />
        <source srcSet="/footer/long-exposure.webp" type="image/webp" />
        <img
          src="/footer/long-exposure.webp"
          alt=""
          width={2400}
          height={1000}
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-0 -mt-[14vw] block aspect-[12/5] min-h-72 w-full select-none object-cover object-[50%_70%] md:-mt-[12vw]"
        />
      </picture>
    </footer>
  );
}
