import { Reveal } from "@/components/Reveal";
import { Text } from "@/components/Text";
import { TextLink } from "@/components/TextLink";
import { publications } from "@/content";

export function Research() {
  return (
    <ol className="space-y-10">
      {publications.map((pub, i) => (
        <li key={pub.title}>
          <Reveal className="group grid gap-2 sm:grid-cols-[3rem_1fr]">
            <span
              className="label pt-1.5 transition-colors group-hover:text-accent"
              aria-hidden="true"
            >
              [{i + 1}]
            </span>
            <article className="max-w-[68ch]">
              <h3 className="font-serif text-2xl leading-snug transition-colors duration-300 group-hover:text-accent">
                {pub.title}
              </h3>
              <p className="mt-1 font-mono text-sm text-muted">
                {pub.venue} · <Text value={pub.status} />
              </p>
              <p className="mt-3">
                <Text value={pub.contribution} />
              </p>
              <p className="mt-2 font-mono text-sm">
                <TextLink href={pub.link} arrow>
                  Read paper
                </TextLink>
              </p>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
