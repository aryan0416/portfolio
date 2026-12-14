import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { sections } from "@/content";

export default function Home() {
  return (
    <>
      <Hero />

      {sections.map((section, i) => (
        <Section key={section.id} id={section.id} index={i + 1} title={section.title} />
      ))}
    </>
  );
}
