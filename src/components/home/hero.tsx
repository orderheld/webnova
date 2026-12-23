import Link from "next/link";
import type { Locale } from "@/content/types";
import { chf, packagePrice } from "@/content/pricing";
import { getDict } from "@/i18n/dict";
import { href } from "@/lib/routes";
import { site, whatsappLink } from "@/lib/site";
import { Icon } from "../icons";
import { Browser, Phone, shots } from "./devices";

const t = {
  de: {
    eyebrow: "Webdesign-Agentur für Schweizer KMU",
    h1: "Webseiten, die Ihrem KMU Anfragen bringen.",
    lead: (from: string) =>
      `Webnova plant, schreibt und baut Webseiten für kleine und mittlere Unternehmen in der ganzen Schweiz. Ein fester Ansprechpartner, klare Preise ab ${from} exkl. MWST und eine Seite, die auf dem Handy überzeugt und bei Google gefunden wird.`,
    call: "Anrufen",
    note: "Erstgespräch kostenlos · Antwort innert eines Arbeitstages",
    shown: "Gezeigt: GYAN Hair Salon, Biel und Winter Post, Solothurn",
    altDesk: "Startseite von GYAN Hair Salon auf dem Computer",
    altMob: "Startseite der Winter Post Solothurn auf dem Handy",
  },
  fr: {
    eyebrow: "Agence web pour les PME suisses",
    h1: "Des sites qui apportent des demandes à votre PME.",
    lead: (from: string) =>
      `Webnova conçoit, rédige et développe des sites internet pour les petites et moyennes entreprises dans toute la Suisse. Un interlocuteur fixe, des prix clairs dès ${from} hors TVA et un site qui convainc sur mobile et se trouve sur Google.`,
    call: "Appeler",
    note: "Premier entretien gratuit · Réponse sous un jour ouvrable",
    shown: "Montrés : GYAN Hair Salon, Bienne et Winter Post, Soleure",
    altDesk: "Page d'accueil de GYAN Hair Salon sur ordinateur",
    altMob: "Page d'accueil de Winter Post Soleure sur mobile",
  },
};

/**
 * Home hero (redesign 2026-12): deep Schieferblau stage, the promise in one big headline, three direct ways to get
 * in touch, and two real projects in device frames for depth. The H1 is the LCP text and renders without JS.
 */
export function StudioHero({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const c = t[locale];
  const desk = shots("gyan-hair-salon");
  const mob = shots("winterpost");
  return (
    <section aria-labelledby="home-h1" className="stage-night bg-noise relative isolate -mt-20 overflow-hidden text-white sm:-mt-[84px] lg:-mt-[88px]">
      <div className="container-x grid items-center gap-14 pb-20 pt-[8.5rem] md:pt-44 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-48">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="hero-in text-[13px] font-medium uppercase tracking-[0.16em] text-accent-light [--d:0ms]">{c.eyebrow}</p>
          <h1 id="home-h1" className="display-xl hero-in mt-4 sm:mt-6 text-balance [--d:80ms]">
            {c.h1}
          </h1>
          <p className="hero-in mt-5 max-w-[34rem] text-[16px] sm:mt-7 sm:text-[17px] leading-relaxed text-white/75 [--d:160ms] md:text-[18.5px]">{c.lead(chf(packagePrice("starter")))}</p>
          <div className="hero-in mt-7 flex flex-wrap sm:mt-10 items-center gap-3 [--d:240ms]">
            <Link
              href={href(locale, "request")}
              className="group inline-flex min-h-13 items-center gap-3 rounded-full bg-white px-7 text-[16px] font-semibold text-accent shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] transition-colors hover:bg-bright-soft"
            >
              {d.nav.cta}
              <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappLink(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center gap-2 rounded-full px-5 text-[15.5px] font-medium text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/[0.06] hover:ring-white/50"
            >
              <Icon name="chat" className="h-4 w-4 text-accent-light" />
              WhatsApp
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-13 items-center gap-2 rounded-full px-5 text-[15.5px] font-medium text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/[0.06] hover:ring-white/50"
            >
              <Icon name="phone" className="h-4 w-4 text-accent-light" />
              {c.call}
            </a>
          </div>
          <p className="hero-in mt-6 text-[14px] text-white/55 [--d:300ms]">
            {c.note} ·{" "}
            <a href={site.phoneHref} className="whitespace-nowrap text-white/75 underline decoration-white/25 underline-offset-4 hover:text-white">
              {site.phone}
            </a>
          </p>
        </div>

        {/* Two real projects: browser in front, phone overlapping its lower left corner. */}
        <figure className="hero-in relative lg:col-span-6 lg:-mr-16 xl:-mr-24 [--d:200ms]">
          <div aria-hidden="true" className="absolute -inset-x-10 -bottom-10 top-10 rounded-[3rem] bg-bright/25 blur-3xl" />
          <div className="relative pl-[10%]">
            <Browser src={desk.desktop} alt={c.altDesk} domain="gyanhairsalon.ch" priority sizes="(min-width: 1024px) 640px, 86vw" />
          </div>
          <div className="drift absolute -bottom-12 left-0 w-[24%] max-w-[170px] sm:-bottom-16">
            <Phone src={mob.mobile} alt={c.altMob} sizes="(min-width: 1024px) 190px, 27vw" />
          </div>
          <figcaption className="mt-6 pl-[28%] text-[12.5px] text-white/45">{c.shown}</figcaption>
        </figure>
      </div>
    </section>
  );
}
