import { TextLink } from "@/components/TextLink";
import { isTodo, notes } from "@/content";

export const publishedNotes = notes.filter((n) => !isTodo(n.title) && !isTodo(n.href));

export function Notes() {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {publishedNotes.map((n) => (
        <li key={n.href} className="flex flex-wrap justify-between gap-x-6 py-4">
          <TextLink href={n.href} className="font-serif text-xl no-underline">
            {n.title}
          </TextLink>
          <span className="label">{n.date}</span>
        </li>
      ))}
    </ul>
  );
}
