import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/TextLink";
import { type Certification, featuredCertifications, moreCertifications } from "@/content";

function Validity({ cert }: { cert: Certification }) {
  return (
    <>
      {cert.issued}
      {cert.expires && <span className="ml-3">Valid to {cert.expires}</span>}
    </>
  );
}

export function Certifications() {
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {featuredCertifications.map((cert) => (
          <li key={cert.name}>
            <Reveal className="group h-full rounded-2xl border border-ink/10 bg-paper/55 p-5 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-accent/40">
              <p className="label">{cert.issuer}</p>
              <h3 className="mt-2 font-serif text-xl leading-snug transition-colors duration-300 group-hover:text-accent">
                {cert.name}
              </h3>
              <p className="mt-3 font-mono text-xs text-muted">
                <Validity cert={cert} />
              </p>
              {cert.credentialId && (
                <p className="mt-1 truncate font-mono text-xs text-muted" title={cert.credentialId}>
                  ID {cert.credentialId}
                </p>
              )}
              <p className="mt-3 font-mono text-xs">
                <TextLink href={cert.href} arrow>
                  Verify
                </TextLink>
              </p>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Everything else stays folded away so the page doesn't grow by a screen */}
      <details className="group/more mt-10 border-y border-rule">
        <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-mono text-sm [&::-webkit-details-marker]:hidden">
          <span>
            <span className="group-open/more:hidden">Show</span>
            <span className="hidden group-open/more:inline">Hide</span> {moreCertifications.length}{" "}
            more certifications
          </span>
          <span
            aria-hidden="true"
            className="text-lg leading-none transition-transform duration-300 group-open/more:rotate-45"
          >
            +
          </span>
        </summary>
        <ul className="divide-y divide-rule border-t border-rule">
          {moreCertifications.map((cert) => (
            <li
              key={cert.name}
              className="grid gap-1 py-3 sm:grid-cols-[minmax(0,1fr)_12rem_6rem] sm:items-baseline sm:gap-6"
            >
              <span>
                {cert.name}
                <TextLink href={cert.href} arrow className="ml-2 font-mono text-xs">
                  Verify
                </TextLink>
              </span>
              <span className="text-sm text-muted">{cert.issuer}</span>
              <span className="font-mono text-xs text-muted sm:text-right">{cert.issued}</span>
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
