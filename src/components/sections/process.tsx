import { ButtonLink } from "@/components/button";
import { structure } from "@/content/structure";
import type { Locale, Point } from "@/content/types";
import { getDict } from "@/i18n/dict";
import { href } from "@/lib/routes";
import { SectionHead } from "./head";

const metaText = {
  de: (n: number) => `${n} Phasen · eine Ansprechperson · Sie entscheiden bei jedem Schritt`,
  fr: (n: number) => `${n} phases · un seul interlocuteur · vous décidez à chaque étape`,
};

/** The phases as a connected timeline on the Schieferblau stage. Pages can pass their own steps. */
export function ProcessSection({ locale, steps, title, lead, id }: { locale: Locale; steps?: Point[]; title?: string; lead?: string; id?: string }) {
  const d = getDict(locale);
  const s = structure[locale];
  const list = steps?.length ? steps : d.home.process;
  const cols = list.length === 4 ? "lg:grid-cols-4" : list.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-5";
  // Redesign 2026-12: numbered steps on hairlines, the same as on the home page.
  return (
    <section id={id} className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHead eyebrow={s.processEyebrow} title={title ?? (list.length === 5 ? s.processTitle : d.home.processTitle)} lead={lead ?? s.processLead} />
        <p className="-mt-6 mb-10 text-[14px] text-muted">{metaText[locale](list.length)}</p>
        <ol className={`grid sm:grid-cols-2 ${cols}`}>
          {list.map((p, n) => (
            <li key={p.title} className="reveal relative border-t-2 border-line pb-8 pt-6 sm:pr-6">
              <span aria-hidden="true" className="absolute -top-[2px] left-0 h-[2px] w-12 bg-accent" />
              <span className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] text-accent/20">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-[19px] font-semibold leading-[1.3]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={href(locale, "request")}>{d.nav.cta}</ButtonLink>
          <span className="text-[14px] text-muted">{d.common.free}</span>
        </div>
      </div>
    </section>
  );
}
