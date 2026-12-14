import { experience } from "@/content";

/**
 * Internships on a horizontal timeline of frosted-glass cards.
 *
 * Desktop: lib/animations.ts pins the section and slides the track sideways as
 * you scroll down, filling the timeline line as it goes.
 * Phones, tablets and reduced motion: the same track scrolls natively sideways
 * with swipe and snap points.
 */
export function Experience() {
  return (
    <div className="bleed-x relative isolate overflow-x-clip">
      {/* Soft colour fields behind the glass, so the blur has something to catch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          data-glass-blob=""
          className="absolute top-10 left-[8%] h-72 w-72 rounded-full bg-accent/25 blur-3xl"
        />
        <div
          data-glass-blob=""
          className="absolute right-[18%] bottom-0 h-80 w-80 rounded-full bg-[#e8a66e]/30 blur-3xl"
        />
        <div
          data-glass-blob=""
          className="absolute top-1/3 left-[55%] h-60 w-60 rounded-full bg-[#5b3a5e]/15 blur-3xl"
        />
      </div>

      <div
        data-hscroll=""
        className="snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-6 [scrollbar-width:thin]"
      >
        <ol
          data-hscroll-track=""
          className="relative flex w-max gap-6 pt-12 pr-[var(--page-edge)] pl-[var(--page-edge)]"
        >
          {/* Timeline axis across the whole track, and the accent fill drawn with scroll */}
          <span aria-hidden="true" className="absolute top-6 right-0 left-0 h-px bg-rule" />
          <span
            aria-hidden="true"
            data-hscroll-fill=""
            className="absolute top-6 right-0 left-0 h-px origin-left bg-accent"
          />

          {experience.map((job) => (
            <li
              key={`${job.org}-${job.dates}`}
              data-hscroll-card=""
              className="relative w-[19rem] shrink-0 snap-start sm:w-[24rem]"
            >
              {/* Date on the axis, joined to its card by a short vertical tick */}
              <span aria-hidden="true" className="absolute -top-6 left-6 h-6 w-px bg-rule" />
              <p className="label absolute -top-12 left-8 whitespace-nowrap">{job.dates}</p>

              <article className="group h-full rounded-2xl border border-ink/10 bg-paper/55 p-6 shadow-[0_8px_32px_rgb(0_0_0/0.06)] backdrop-blur-xl transition-[translate,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_14px_40px_rgb(0_0_0/0.10)]">
                <p className="label">{job.location}</p>
                <h3 className="mt-3 font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-accent">
                  {job.role}
                </h3>
                <p className="mt-1 text-muted">{job.org}</p>
                <ul className="mt-4 space-y-2 text-[0.95rem]">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
