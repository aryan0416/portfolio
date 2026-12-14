import { TextLink } from "@/components/TextLink";
import { isTodo, site, socials } from "@/content";

const heroLinks = [
  ...socials.filter((s) => ["GitHub", "LinkedIn", "LeetCode"].includes(s.label)),
  { label: "Email", href: `mailto:${site.email}` },
  { label: "Resume (PDF)", href: site.resume },
];

export function Hero() {
  const facts = [
    site.degree,
    site.university,
    site.year,
    `CGPA ${site.cgpa}`,
    isTodo(site.graduation) ? null : `Class of ${site.graduation}`,
  ].filter(Boolean);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-tone="paper"
      className="pb-section pt-20 sm:pt-28 lg:pt-36"
    >
      <p className="label mb-6">
        {site.location} · {site.university}
      </p>

      <h1 id="about-heading" className="font-serif text-display">
        {site.name}
      </h1>

      <p className="mt-5 font-mono text-sm text-muted">{site.role}</p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-20">
        <p className="max-w-[30ch] font-serif text-2xl leading-snug italic sm:text-4xl">
          {site.tagline}
        </p>

        <div className="border-t border-rule pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <p className="text-muted">{facts.join(" · ")}</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm" aria-label="Links">
            {heroLinks
              .filter((l) => !isTodo(l.href))
              .map((l) => (
                <li key={l.label}>
                  <TextLink href={l.href}>{l.label}</TextLink>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
