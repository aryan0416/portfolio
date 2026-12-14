import { TextLink } from "@/components/TextLink";
import { headline, isTodo, site, socials } from "@/content";

const heroLinks = [
  ...socials.filter((s) => ["GitHub", "LinkedIn", "LeetCode"].includes(s.label)),
  { label: "Email", href: `mailto:${site.email}` },
  { label: "Resume (PDF)", href: site.resume },
];

const delay = (ms: number) => ({ animationDelay: `${ms}ms` }) as const;

export function Hero() {
  const facts = [
    site.degree,
    site.university,
    `${site.year}, CGPA ${site.cgpa}`,
    isTodo(site.graduation) ? null : `Class of ${site.graduation}`,
  ].filter((fact): fact is string => Boolean(fact));

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      data-tone="paper"
      data-hero=""
      className="pb-section pt-20 sm:pt-28 lg:pt-36"
    >
      <a
        href={headline.href}
        className="hero-rise group mb-8 inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/[0.06] py-1.5 pr-4 pl-1.5 text-sm transition-colors duration-300 hover:border-accent hover:bg-accent/10"
        style={delay(0)}
      >
        <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[0.7rem] font-medium tracking-wider text-paper uppercase">
          Highlight
        </span>
        <span>
          <strong className="font-semibold">{headline.label}</strong>
          <span className="text-muted underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
            {" "}
            with {headline.project}
          </span>
        </span>
      </a>

      <p className="label hero-rise mb-6 flex flex-wrap gap-x-8 gap-y-1" style={delay(40)}>
        <span>{site.location}</span>
        <span>{site.university}</span>
      </p>

      {/* Letters rise out of a mask one after another (CSS, so it runs before any JS loads). */}
      <h1
        id="about-heading"
        data-hero-name=""
        className="font-serif text-display"
        aria-label={site.name}
      >
        {site.name.split(" ").map((word, w, words) => {
          const offset = words.slice(0, w).join("").length;
          return (
            <span key={word} className="hero-mask" aria-hidden="true">
              {word.split("").map((ch, c) => (
                <span key={c} style={delay(60 + (offset + c) * 35)}>
                  {ch}
                </span>
              ))}
              {w < words.length - 1 && <span>&nbsp;</span>}
            </span>
          );
        })}
      </h1>

      <p className="hero-rise mt-5 font-mono text-sm text-muted" style={delay(320)}>
        {site.role}
      </p>
      <div aria-hidden="true" className="hero-rule mt-12 h-px bg-rule" style={delay(380)} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-20">
        <p
          className="hero-rise max-w-[30ch] font-serif text-2xl leading-snug italic sm:text-4xl"
          style={delay(420)}
        >
          {site.tagline}
        </p>

        <div
          className="hero-rise border-t border-rule pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0"
          style={delay(520)}
        >
          <ul className="space-y-1 text-ink">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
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
