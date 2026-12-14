import { skills } from "@/content";

const rows = [[...skills.languages, ...skills.webBackend, ...skills.cloudTools], skills.mlData];

/** Two rows of tools that slide in opposite directions as you scroll (see Animations.tsx). */
export function Toolkit() {
  return (
    <section aria-label="Toolkit" className="relative mx-[calc(50%-50vw)] overflow-hidden py-14">
      <h2 className="sr-only">Toolkit</h2>
      <p className="sr-only">{[...rows[0], ...rows[1]].join(", ")}</p>
      {rows.map((row, r) => (
        <div
          key={r}
          aria-hidden="true"
          data-marquee-row=""
          data-direction={r === 0 ? 1 : -1}
          className={`flex w-max gap-10 whitespace-nowrap font-serif text-4xl text-ink/80 sm:text-6xl ${
            r === 1 ? "mt-4 -translate-x-[30%] italic text-muted" : ""
          }`}
        >
          {/* Repeated so the row never runs out while it slides */}
          {[...row, ...row, ...row].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item}
              <span className="text-accent">·</span>
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}
