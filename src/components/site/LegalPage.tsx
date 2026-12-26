import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { Badge } from "./ui";

export interface LegalSection {
  title: string;
  content: string;
}

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  /** Human-readable revision date, e.g. "April 2026". */
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <SiteHeader />
      <main className="relative z-10 rounded-b-[56px] bg-canvas px-5 pb-[100px] pt-[140px] shadow-[0_32px_64px_24px_#0a0a0a] md:rounded-b-[96px] md:pb-[140px] md:pt-[180px]">
        <div className="mx-auto max-w-[800px]">
          <div className="flex flex-col items-center text-center">
            <Badge>Legal</Badge>
            <h1 className="display mt-6 text-[clamp(2.25rem,4.86vw,4.375rem)]">{title}</h1>
            <p className="mt-4 text-[15px] text-muted">Last updated {updated}</p>
          </div>

          <ol className="mt-14 flex flex-col gap-3">
            {sections.map((section, index) => (
              <li key={section.title} className="rounded-[12px] border border-line bg-surface p-6 md:p-8">
                <h2 className="flex items-baseline gap-3 text-[18px] tracking-[-0.03em] text-ink">
                  <span className="text-[13px] text-muted tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </h2>
                <p className="mt-3 text-[16px] text-muted text-pretty">{section.content}</p>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <SiteFooter reveal={false} />
    </>
  );
}
