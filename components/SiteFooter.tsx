import { site } from "@/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-column flex-col gap-2 px-gutter py-10 font-mono text-label text-muted sm:flex-row sm:justify-between">
        <p>
          {site.name} · {site.location}
        </p>
        <p>Designed &amp; built by {site.name} · {site.builtYear}</p>
      </div>
    </footer>
  );
}
