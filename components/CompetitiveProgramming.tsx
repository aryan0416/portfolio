import { Text } from "@/components/Text";
import { TextLink } from "@/components/TextLink";
import { competitiveProgramming as cp } from "@/content";

export function CompetitiveProgramming() {
  return (
    <>
      <dl className="divide-y divide-rule border-y border-rule">
        {cp.profiles.map((p) => (
          <div
            key={p.platform}
            data-reveal=""
            className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-6"
          >
            <dt className="label">{p.platform}</dt>
            <dd>
              <Text value={p.detail} />
            </dd>
            <dd className="font-mono text-sm">
              <TextLink href={p.href} arrow>
                Profile
              </TextLink>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6">
        Main language: <span className="font-mono">{cp.language}</span>. <Text value={cp.note} />
      </p>
      <p className="mt-3">
        Side project: <TextLink href={cp.sideProject.href}>{cp.sideProject.label}</TextLink>
      </p>
    </>
  );
}
