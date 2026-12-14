import { Reveal } from "@/components/Reveal";
import { Text } from "@/components/Text";
import { timeline } from "@/content";

export function Timeline() {
  return (
    <ol className="relative">
      {/* Vertical line; it draws downward in step with the scroll. */}
      <span
        aria-hidden="true"
        data-timeline-line=""
        className="absolute inset-y-0 left-0 w-px bg-rule"
      />
      {timeline.map((entry) => (
        <li key={entry.event} className="group relative pb-8 pl-6 last:pb-0">
          <Reveal>
            <p className="label">
              <Text value={entry.date} />
            </p>
            <p className="mt-1">{entry.event}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
