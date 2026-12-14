type FlowDiagramProps = {
  figure: number;
  caption: string;
  steps: string[];
};

/** Captioned box-and-arrow diagram. An ordered list underneath, so it reads well to screen readers. */
export function FlowDiagram({ figure, caption, steps }: FlowDiagramProps) {
  if (steps.length === 0) return null;

  return (
    <figure className="my-8">
      <ol className="flex flex-wrap items-center gap-y-3 rounded-sm border border-rule bg-paper-deep/60 p-5">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center">
            <span className="border border-ink/70 bg-paper px-2.5 py-1.5 font-mono text-xs leading-tight">
              {step}
            </span>
            {i < steps.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 28 10"
                className="mx-1.5 h-2.5 w-7 text-muted"
                fill="none"
                stroke="currentColor"
              >
                <path d="M0 5h25M21 1l4 4-4 4" strokeWidth="1" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="label mt-3 normal-case tracking-normal">
        Fig. {figure} — {caption}
      </figcaption>
    </figure>
  );
}
