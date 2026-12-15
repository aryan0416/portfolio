import { TextLink } from "@/components/TextLink";
import { isTodo, site, socials } from "@/content";

const heroLinks = [
  ...socials.filter((s) =>
    ["GitHub", "LinkedIn", "LeetCode"].includes(s.label),
  ),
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
      className="relative pb-section pt-20 sm:pt-28 lg:pt-28 [--portrait-w:clamp(21rem,34vw,30rem)]"
    >
      <div className="relative z-10">
        <p
          className="label hero-rise mb-6 flex flex-wrap gap-x-8 gap-y-1"
          style={delay(0)}
        >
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

        <p
          className="hero-rise mt-5 font-mono text-sm text-muted"
          style={delay(320)}
        >
          {site.role}
        </p>
      </div>

      <HeroPortrait />

      {/* On wide screens the lower text block leaves room on the right for the portrait. */}
      <div className="relative z-10 lg:pr-[calc(var(--portrait-w)+2rem)]">
        <div
          aria-hidden="true"
          className="hero-rule mt-10 h-px bg-rule lg:mt-12"
          style={delay(380)}
        />

        <div className="mt-12 grid gap-10">
          <p
            className="hero-rise max-w-[30ch] font-serif text-2xl leading-snug italic sm:text-4xl"
            style={delay(420)}
          >
            {site.tagline}
          </p>

          <div
            className="hero-rise grid gap-5 border-t border-rule pt-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10"
            style={delay(520)}
          >
            <ul className="space-y-1 text-ink">
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <ul
              className="flex flex-wrap content-start gap-x-5 gap-y-2 font-mono text-sm sm:max-w-[16rem]"
              aria-label="Links"
            >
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
      </div>
    </section>
  );
}

/*
 * Halftone portrait (rendered by scripts/render-hero-portrait.py) over a faint
 * dot grid that fades out toward the edges. On phones it sits in the flow under
 * the name; on wide screens it stands on the bottom edge of the hero, right side.
 */
function HeroPortrait() {
  return (
    <div
      data-hero-portrait=""
      className="relative mx-auto mt-10 w-[min(78vw,22rem)] lg:absolute lg:top-6 lg:-right-4 lg:mt-0 xl:-right-10 lg:w-(--portrait-w)"
    >
      <div
        aria-hidden="true"
        style={delay(500)}
        className="dot-field hero-fade absolute -inset-x-[60vw] top-[25%] -bottom-[20%]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-optimised asset */}
      <img
        src="/hero/portrait.webp"
        alt={`Halftone portrait of ${site.name}`}
        width={862}
        height={1160}
        fetchPriority="high"
        decoding="async"
        style={delay(240)}
        className="hero-portrait relative block h-auto w-full select-none"
      />
    </div>
  );
}
