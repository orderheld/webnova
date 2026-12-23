import { HeroCtas } from "@/components/blocks";
import { structure } from "@/content/structure";
import type { Locale } from "@/content/types";
import { SectionHead } from "./head";

/** "Ihre nächsten Schritte": Erstgespräch, Offerte, Umsetzung, as connected steps on the dark stage. */
export function NextSteps({ locale }: { locale: Locale }) {
  const s = structure[locale];
  return (
    <section className="stage-night section-y text-white">
      <div className="container-x">
        <SectionHead dark eyebrow={s.stepsEyebrow} title={s.stepsTitle} lead={s.stepsLead} />
        <ol className="grid border-t border-white/15 md:grid-cols-3 md:gap-10">
          {s.steps.map((st, n) => (
            <li key={st.title} className="reveal border-b border-white/10 py-7 md:border-b-0">
              <span className="block font-display text-[44px] font-semibold leading-none tracking-[-0.04em] text-white/20 tabular-nums">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 font-display text-[21px] font-semibold leading-[1.3] tracking-[-0.01em]">{st.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/70">{st.text}</p>
            </li>
          ))}
        </ol>
        <HeroCtas locale={locale} note className="mt-10" />
      </div>
    </section>
  );
}
