import { structure } from "@/content/structure";
import type { Locale } from "@/content/types";

/** True facts about Webnova as a quiet hairline row under the hero. No numbers, ratings or awards. */
export function TrustFacts({ locale, className = "" }: { locale: Locale; className?: string }) {
  const s = structure[locale];
  return (
    <section aria-label={s.trustLabel} className={`bg-bg-2 ${className}`}>
      <dl className="container-x grid gap-x-8 py-8 sm:grid-cols-2 md:py-10 lg:grid-cols-5">
        {s.trust.map((f) => (
          <div key={f.title} className="border-t border-ink/15 py-4">
            <dt className="text-[14.5px] font-semibold leading-snug text-ink">{f.title}</dt>
            <dd className="mt-1 text-[13px] leading-relaxed text-muted">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
