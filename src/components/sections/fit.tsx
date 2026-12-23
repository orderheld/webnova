import { Icon } from "@/components/icons";
import { structure } from "@/content/structure";
import type { Locale } from "@/content/types";
import { SectionHead } from "./head";

/** "Passen wir zusammen?": honest fit and no-fit as two hairline lists side by side, no prices. */
export function FitSection({ locale, fit, pos = false }: { locale: Locale; fit?: { yes: string[]; no: string[] }; pos?: boolean }) {
  const s = structure[locale];
  const f = fit ?? (pos ? s.posFit : s.fit);
  return (
    <section className="container-x section-y">
      <SectionHead eyebrow={s.fitEyebrow} title={s.fitTitle} lead={s.fitLead} />
      <div className="grid gap-12 border-t border-ink/15 pt-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="flex items-center gap-3 font-display text-[21px] font-semibold tracking-[-0.01em]">
            <Icon name="check" className="h-5 w-5 text-bright" strokeWidth={2.6} />
            {s.fitYesTitle}
          </h3>
          <ul className="mt-5">
            {f.yes.map((t) => (
              <li key={t} className="flex gap-3 border-b border-ink/10 py-4 text-[15.5px] leading-relaxed">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-bright" strokeWidth={2.6} />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="flex items-center gap-3 font-display text-[21px] font-semibold tracking-[-0.01em] text-ink-soft">
            <Icon name="close" className="h-5 w-5 text-muted" strokeWidth={2.4} />
            {s.fitNoTitle}
          </h3>
          <ul className="mt-5">
            {f.no.map((t) => (
              <li key={t} className="flex gap-3 border-b border-ink/10 py-4 text-[15.5px] leading-relaxed text-ink-soft">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
