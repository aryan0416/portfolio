import { TextLink } from "@/components/TextLink";
import { site, socials } from "@/content";

export function Contact() {
  return (
    <>
      <p className="max-w-xl text-lg">Email is the fastest way to reach me.</p>
      <p data-reveal="" className="mt-8">
        <a href={`mailto:${site.email}`} className="link break-all text-2xl sm:text-3xl">
          {site.email}
        </a>
      </p>
      <ul
        data-reveal=""
        className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm"
        aria-label="Profiles"
      >
        {socials.map((s) => (
          <li key={s.label}>
            <TextLink href={s.href}>{s.label}</TextLink>
          </li>
        ))}
      </ul>
    </>
  );
}
