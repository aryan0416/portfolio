import type { ReactNode } from "react";
import { Certifications } from "@/components/Certifications";
import { CompetitiveProgramming } from "@/components/CompetitiveProgramming";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Leadership } from "@/components/Leadership";
import { Notes, publishedNotes } from "@/components/Notes";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { Section } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { Toolkit } from "@/components/Toolkit";
import { sections } from "@/content";

type SectionId = (typeof sections)[number]["id"];

const body: Record<SectionId, ReactNode> = {
  projects: <Projects />,
  experience: <Experience />,
  research: <Research />,
  "competitive-programming": <CompetitiveProgramming />,
  leadership: <Leadership />,
  certifications: <Certifications />,
  timeline: <Timeline />,
  notes: <Notes />,
  contact: <Contact />,
};

// Notes is optional: it only appears once there is at least one finished note.
const visibleSections = sections.filter((s) => s.id !== "notes" || publishedNotes.length > 0);

export default function Home() {
  return (
    <>
      <Hero />
      <Toolkit />

      {visibleSections.map((section, i) => (
        <Section
          key={section.id}
          id={section.id}
          index={i + 1}
          title={section.title}
          tone={section.tone}
        >
          {body[section.id]}
        </Section>
      ))}
    </>
  );
}
