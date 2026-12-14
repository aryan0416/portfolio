import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import type { Tone } from "@/content";

type SectionProps = {
  id: string;
  index: number;
  title: string;
  tone: Tone;
  children?: ReactNode;
};

/**
 * Numbered editorial section. On wide screens the number and a small label sit
 * in a sticky left margin, and the content takes the wide right column.
 */
export function Section({ id, index, title, tone, children }: SectionProps) {
  const number = String(index).padStart(2, "0");
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      data-tone={tone}
      className="border-t border-rule py-section lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16"
    >
      <div aria-hidden="true" className="mb-3 lg:mb-0">
        <div className="lg:sticky lg:top-28">
          <p className="label">{number} —</p>
          <p className="label mt-2 hidden normal-case tracking-normal lg:block">{title}</p>
        </div>
      </div>
      <Reveal>
        <h2 id={headingId} className="font-serif text-heading">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}
