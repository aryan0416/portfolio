import { Section } from "@/components/Section";
import { sections, site } from "@/content";

export default function Home() {
  return (
    <>
      {/* Hero — fleshed out in Step 2 */}
      <section id="about" aria-labelledby="about-heading" className="py-section">
        <p className="label mb-6">{site.location}</p>
        <h1 id="about-heading" className="font-serif text-display">
          {site.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{site.role}</p>
      </section>

      {sections.map((section, i) => (
        <Section key={section.id} id={section.id} index={i + 1} title={section.title} />
      ))}
    </>
  );
}
