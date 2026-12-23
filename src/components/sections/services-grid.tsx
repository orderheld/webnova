import Link from "next/link";
import { Icon } from "@/components/icons";
import { structure } from "@/content/structure";
import type { Locale } from "@/content/types";
import { getDict } from "@/i18n/dict";
import { serviceGroups } from "@/lib/nav";
import { href } from "@/lib/routes";
import { SectionHead } from "./head";

/**
 * All services as hairline link lists, grouped like the mega menu (Website / Sichtbarkeit & Marketing / Kasse & Shop).
 * `compact` drops the descriptions: used as "related services" at the end of service and city pages.
 */
export function ServicesGrid({
  locale,
  current,
  title,
  lead,
  compact,
}: {
  locale: Locale;
  current?: string;
  title?: string;
  lead?: string;
  compact?: boolean;
}) {
  const d = getDict(locale);
  const s = structure[locale];
  const groups = serviceGroups(locale, current);
  return (
    <section className="container-x section-y">
      <SectionHead
        eyebrow={s.servicesEyebrow}
        title={title ?? s.servicesTitle}
        lead={lead}
        action={
          <Link href={href(locale, "services")} className="link-arrow">
            {d.nav.allServices}
            <Icon name="arrow" className="h-4 w-4" />
          </Link>
        }
      />
      <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
        {groups.map((g) => (
          <div key={g.key}>
            <h3 className="border-b border-ink/15 pb-3 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-accent">{g.label}</h3>
            <ul>
              {g.items.map((it) => {
                const here = it.href === current;
                return (
                  <li key={it.href} className="border-b border-ink/10">
                    <Link href={it.href} aria-current={here ? "page" : undefined} className={`group flex items-start gap-3 ${compact ? "py-3.5" : "py-5"}`}>
                      <span className="min-w-0 flex-1">
                        <span className={`block font-display text-[16.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors group-hover:text-accent ${here ? "text-accent" : "text-ink"}`}>{it.label}</span>
                        {!compact && it.text && <span className="mt-1.5 block text-[14px] leading-relaxed text-muted">{it.text}</span>}
                      </span>
                      <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
