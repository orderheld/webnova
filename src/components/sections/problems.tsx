import Link from "next/link";
import { Icon } from "@/components/icons";
import { problems } from "@/content/problems";
import { structure } from "@/content/structure";
import type { Locale, Point } from "@/content/types";
import { hasRoute, href } from "@/lib/routes";
import { SectionHead } from "./head";

/**
 * "Kennen Sie diese Probleme?": either the page's own problems (points) or links to the problem pages
 * (all of them, or the keys given). Problem pages that do not exist are skipped.
 */
export function ProblemsSection({
  locale,
  keys,
  points,
  title,
  lead,
}: {
  locale: Locale;
  keys?: string[];
  points?: Point[];
  title?: string;
  lead?: string;
}) {
  const s = structure[locale];
  const list = (keys ? keys.map((k) => problems.find((p) => p.key === k)) : problems)
    .filter((p) => p !== undefined)
    .filter((p) => hasRoute(`problem:${p.key}`));
  if (!points?.length && !list.length) return null;
  return (
    <section className="container-x section-y">
      <SectionHead
        eyebrow={s.problemsEyebrow}
        title={title ?? s.problemsTitle}
        lead={lead ?? s.problemsLead}
        action={
          !points?.length && hasRoute("problems") ? (
            <Link href={href(locale, "problems")} className="link-arrow">
              {s.problemsMore}
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          ) : undefined
        }
      />
      {points?.length ? (
        <ol className="grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-10">
          {points.map((p, n) => (
            <li key={p.title} className="reveal grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-ink/10 py-7">
              <span className="pt-1 font-display text-[15px] font-semibold tabular-nums text-bright">{String(n + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-[19px] font-semibold leading-[1.3] tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="border-t border-ink/15">
          {list.map((p) => (
            <li key={p.key} className="border-b border-ink/10">
              <Link href={href(locale, `problem:${p.key}`)} className="group grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <h3 className="font-display text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] transition-colors group-hover:text-accent md:col-span-4">{p.content[locale].navLabel}</h3>
                <p className="text-[15px] leading-relaxed text-ink-soft md:col-span-5">{p.content[locale].h1}</p>
                <span className="flex items-center gap-2 text-[14px] font-semibold text-bright md:col-span-3 md:justify-end">
                  {p.content[locale].solutionTitle}
                  <Icon name="arrow" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
