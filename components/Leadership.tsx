import { Reveal } from "@/components/Reveal";
import { Text } from "@/components/Text";
import { certifications, leadership } from "@/content";

export function Leadership() {
  return (
    <>
      <ul className="divide-y divide-rule border-y border-rule">
        {leadership.map((item) => (
          <li key={`${item.role}-${item.org}`} className="group py-6">
            <Reveal className="grid gap-1 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
              <p className="label pt-1.5">{item.dates}</p>
              <div>
                <h3 className="font-serif text-2xl transition-colors duration-300 group-hover:text-accent">
                  {item.role}
                </h3>
                <p className="text-muted">{item.org}</p>
                {(item.detail || item.note) && (
                  <p className="mt-2 max-w-[68ch]">
                    {item.detail} {item.note && <Text value={item.note} />}
                  </p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <h3 className="label mt-14 mb-4">Certifications &amp; awards</h3>
      <ul className="divide-y divide-rule border-y border-rule">
        {certifications.map((c) => (
          <li key={c} className="py-3">
            {c}
          </li>
        ))}
      </ul>
    </>
  );
}
