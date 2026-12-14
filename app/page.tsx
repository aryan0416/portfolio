import type { ReactNode } from "react";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Section } from "@/components/Section";
import { sections } from "@/content";

type SectionId = (typeof sections)[number]["id"];

const body: Partial<Record<SectionId, ReactNode>> = {
  projects: <Projects />,
};

export default function Home() {
  return (
    <>
      <Hero />

      {sections.map((section, i) => (
        <Section key={section.id} id={section.id} index={i + 1} title={section.title}>
          {body[section.id]}
        </Section>
      ))}
    </>
  );
}
