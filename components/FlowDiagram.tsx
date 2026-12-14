type FlowDiagramProps = {
  figure: number;
  caption: string;
  steps: string[];
};

/**
 * Captioned box-and-arrow diagram; it draws itself step by step on scroll
 * (see Animations.tsx). Built on an ordered list, so it reads well to screen readers.
 */
export function FlowDiagram({ figure, caption, steps }: FlowDiagramProps) {
  if (steps.length === 0) return null;

  return (
    <figure className="my-8">
      <ol
        data-diagram=""
        className="flex flex-wrap items-center gap-y-3 rounded-sm border border-rule bg-ink/[0.03] p-5"
      >
        {steps.map((step, i) => (
          <li key={step} className="flex items-center">
            {i > 0 && (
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
            <span
              data-box=""
              className="border border-ink/70 bg-paper px-2.5 py-1.5 font-mono text-xs leading-tight transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              {step}
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="label mt-3 tracking-normal normal-case">
        Fig. {figure} — {caption}
      </figcaption>
    </figure>
  );
}
