import { FlowDiagram } from "@/components/FlowDiagram";
import { Reveal } from "@/components/Reveal";
import { Text } from "@/components/Text";
import { TextLink } from "@/components/TextLink";
import { featuredProjects, isTodo, moreWork } from "@/content";

const fields = [
  { key: "problem", label: "Problem" },
  { key: "built", label: "What I built" },
  { key: "decision", label: "Key decision" },
  { key: "outcome", label: "Outcome" },
] as const;

// Figure numbers count only projects that have a diagram.
const figureNumbers = featuredProjects.reduce<number[]>((acc, p) => {
  const prev = acc.length ? Math.max(...acc) : 0;
  acc.push(p.diagram.steps.length > 0 ? prev + 1 : prev);
  return acc;
}, []);

export function Projects() {
  return (
    <>
      <ol className="space-y-20">
        {featuredProjects.map((project, i) => {
          const hasDiagram = project.diagram.steps.length > 0;
          const links = project.links.filter((l) => !isTodo(l.href));

          return (
            <li key={project.slug}>
              <Reveal>
                <article
                  id={project.slug}
                  aria-labelledby={`${project.slug}-title`}
                  className="group relative scroll-mt-28"
                >
                  {/* Accent bar in the margin that grows while the project is hovered */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-1 hidden h-0 w-px bg-accent transition-[height] duration-500 ease-out group-hover:h-[calc(100%-0.25rem)] lg:block"
                  />
                  <header>
                    <p className="label mb-2">
                      {String(i + 1).padStart(2, "0")}
                      {project.status && (
                        <span className="ml-3 border border-accent px-1.5 py-0.5 text-accent">
                          {project.status}
                        </span>
                      )}
                    </p>
                    <h3
                      id={`${project.slug}-title`}
                      className="font-serif text-3xl leading-tight transition-colors duration-300 group-hover:text-accent"
                    >
                      {project.title}
                    </h3>
                    {project.context && <p className="mt-1 text-muted">{project.context}</p>}
                  </header>

                  {hasDiagram && (
                    <FlowDiagram
                      figure={figureNumbers[i]}
                      caption={project.diagram.caption}
                      steps={project.diagram.steps}
                    />
                  )}

                  <dl className="mt-6 space-y-4">
                    {fields.map((f) => (
                      <div key={f.key} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                        <dt className="label pt-1">{f.label}</dt>
                        <dd className="max-w-[68ch]">
                          <Text value={project[f.key]} />
                        </dd>
                      </div>
                    ))}
                    <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
                      <dt className="label pt-1">Stack</dt>
                      <dd className="font-mono text-sm text-muted">
                        <Text value={project.stack.join(", ")} />
                      </dd>
                    </div>
                  </dl>

                  {links.length > 0 && (
                    <p className="mt-5 flex gap-5 font-mono text-sm">
                      {links.map((l) => (
                        <TextLink key={l.href} href={l.href} arrow>
                          {l.label}
                        </TextLink>
                      ))}
                    </p>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <div className="mt-24">
        <h3 className="label mb-6">More work</h3>
        <ul className="divide-y divide-rule border-y border-rule">
          {moreWork.map((item) => {
            const links = item.links.filter((l) => !isTodo(l.href));
            return (
              <li key={item.title} className="group py-5">
                <Reveal>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="font-serif text-xl transition-[color,translate] duration-300 group-hover:translate-x-1 group-hover:text-accent">
                      {item.title}
                    </h4>
                    {links.length > 0 && (
                      <span className="flex gap-4 font-mono text-xs">
                        {links.map((l) => (
                          <TextLink key={l.href} href={l.href} arrow>
                            {l.label}
                          </TextLink>
                        ))}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 max-w-[72ch] text-[0.95rem]">{item.summary}</p>
                  {item.note && (
                    <p className="mt-1.5">
                      <Text value={item.note} />
                    </p>
                  )}
                  <p className="mt-2 font-mono text-xs text-muted">{item.stack.join(", ")}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
