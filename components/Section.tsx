import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type SectionProps = {
  id: string;
  index: number;
  title: string;
  children?: ReactNode;
};

/** Numbered editorial section: thin top rule, mono "01 —" marker, serif title. */
export function Section({ id, index, title, children }: SectionProps) {
  const number = String(index).padStart(2, "0");
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-rule py-section">
      <Reveal>
        <p className="label mb-3" aria-hidden="true">
          {number} —
        </p>
        <h2 id={headingId} className="font-serif text-heading">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}
