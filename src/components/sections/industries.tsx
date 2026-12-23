import Link from "next/link";
import { Icon } from "@/components/icons";
import { industries } from "@/content/industries";
import { industryUi } from "@/content/industries/ui";
import { structure } from "@/content/structure";
import type { Locale } from "@/content/types";
import { href } from "@/lib/routes";
import { SectionHead } from "./head";

/** Index of all industry pages: numbered, typographic, three columns on desktop. */
export function IndustriesTeaser({ locale, exclude, title, lead }: { locale: Locale; exclude?: string; title?: string; lead?: string }) {
  const s = structure[locale];
  const list = industries.filter((i) => i.key !== exclude);
  return (
    <section className="container-x section-y">
      <SectionHead
        eyebrow={s.industriesEyebrow}
        title={title ?? s.industriesTitle}
        lead={lead ?? s.industriesLead}
        action={
          <Link href={href(locale, "industries")} className="link-arrow">
            {industryUi[locale].allIndustries}
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        }
      />
      <IndustryIndex locale={locale} list={list} />
    </section>
  );
}

export function IndustryIndex({ locale, list = industries, cols = 3 }: { locale: Locale; list?: typeof industries; cols?: 2 | 3 }) {
  return (
    <ul className={`grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-10 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {list.map((i, n) => (
        <li key={i.key} className="border-b border-ink/10">
          <Link href={href(locale, `industry:${i.key}`)} className="group flex items-baseline gap-4 py-4">
            <span className="w-6 shrink-0 font-display text-[13px] font-semibold tabular-nums text-muted">{String(n + 1).padStart(2, "0")}</span>
            <span className="flex-1 font-display text-[17px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">{i.content[locale].navLabel}</span>
            <Icon name="arrow" className="h-4 w-4 self-center text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
