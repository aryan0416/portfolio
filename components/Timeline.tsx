import { Text } from "@/components/Text";
import { timeline } from "@/content";

export function Timeline() {
  return (
    <ol className="relative border-l border-rule">
      {timeline.map((entry) => (
        <li key={entry.event} className="relative pb-8 pl-6 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute -left-[4.5px] top-2 h-2 w-2 rounded-full border border-ink bg-paper"
          />
          <p className="label">
            <Text value={entry.date} />
          </p>
          <p className="mt-1">{entry.event}</p>
        </li>
      ))}
    </ol>
  );
}
