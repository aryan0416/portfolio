import { Reveal } from "@/components/Reveal";
import { Text } from "@/components/Text";
import { certifications, leadership } from "@/content";

export function Leadership() {
  return (
    <>
      <ul className="space-y-8">
        {leadership.map((item) => (
          <li key={item.role}>
            <Reveal>
              <h3 className="font-serif text-2xl">{item.role}</h3>
              <p className="mt-1">
                {item.detail} {item.note && <Text value={item.note} />}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
      <h3 className="label mb-4 mt-14">Certifications &amp; awards</h3>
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
