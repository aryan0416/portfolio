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
 * Numbered editorial section. The top rule draws in and the heading rises line
 * by line; on wide screens the number and label sit in a sticky left margin.
 */
export function Section({ id, index, title, tone, children }: SectionProps) {
  const number = String(index).padStart(2, "0");
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} data-tone={tone}>
      <div data-rule="" aria-hidden="true" className="h-px bg-rule" />
      <div className="py-section lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <div aria-hidden="true" className="mb-3 lg:mb-0">
          <Reveal className="lg:sticky lg:top-28">
            <p className="label">{number} —</p>
            <p className="label mt-2 hidden tracking-normal normal-case lg:block">{title}</p>
          </Reveal>
        </div>
        <div>
          <h2 id={headingId} data-split="" className="font-serif text-heading">
            {title}
          </h2>
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}
