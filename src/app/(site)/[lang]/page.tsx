import { notFound } from "next/navigation";
import { FaqSection } from "@/components/sections";
import { StudioHero } from "@/components/home/hero";
import { WorkSection } from "@/components/home/work";
import { ContactSection, PersonSection, PriceAnswer, ProcessLine, RegionLinks, ServicesIndex } from "@/components/home/offer";
import { costAnswer } from "@/content/pricing";
import { getRoute, isLocale } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const homeMeta = {
  de: {
    // Region only in title and description (SEO check 2026-10-13, Ferhat's go 14:56); H1 and texts stay Switzerland-wide.
    title: "Webdesign Agentur Schweiz: Grenchen, Biel, Solothurn | Webnova",
    description:
      "Webseite erstellen lassen: Webdesign aus einer Hand, schnell, mobil und bei Google sichtbar. Aus Grenchen für Biel, Solothurn, Bern und die ganze Schweiz.",
  },
  fr: {
    title: "Agence web Suisse : site internet à Granges, Bienne | Webnova",
    description:
      "Faire créer le site de votre entreprise : sur mesure, rapide, mobile et visible sur Google. Depuis Granges pour Bienne, Soleure, Berne et toute la Suisse.",
  },
};

const homeFaq = {
  de: [
    { q: "Webagentur, Website-Agentur oder Webdesign-Agentur: Was ist der Unterschied?", a: "Im Alltag meinen alle drei Begriffe dasselbe: ein Team, das Webseiten plant, gestaltet und technisch umsetzt. Entscheidend ist, was enthalten ist. Webnova ist eine Webdesign Agentur für Schweizer KMU und übernimmt Konzept, Design, Texte, Entwicklung, SEO und Betreuung aus einer Hand." },
    { q: "Was kostet eine neue Webseite bei Webnova?", a: `${costAnswer("de", "website")} Alle Pakete finden Sie auf der [Preisseite](pricing).` },
    { q: "Wie lange dauert es, bis meine Webseite online ist?", a: "Eine typische KMU-Webseite ist in wenigen Wochen online. Der genaue Zeitplan hängt vom Umfang und davon ab, wie schnell Inhalte wie Texte und Bilder bereitstehen. Den Fahrplan legen wir im Konzept gemeinsam fest." },
    { q: "Wer ist mein Ansprechpartner?", a: "Ferhat Demir. Er begleitet Ihr Projekt vom Erstgespräch über die Offerte und die Umsetzung bis nach dem Launch. Sie sprechen immer mit derselben Person." },
    { q: "Arbeiten Sie in der ganzen Schweiz?", a: "Ja. Wir betreuen Unternehmen in der ganzen Deutsch- und Westschweiz, persönlich per Videocall und bei Bedarf vor Ort. Sie haben vom ersten Gespräch bis nach dem Launch eine feste Ansprechperson." },
    { q: "Bieten Sie Webseiten auch zweisprachig an?", a: "Ja, Deutsch und Französisch sind bei uns Alltag. Für Unternehmen an der Sprachgrenze und mit Kundschaft aus der Romandie ist eine zweisprachige Webseite oft der Schlüssel zu mehr Anfragen." },
    { q: "Wird meine Webseite bei Google gefunden?", a: "Technisches SEO, eine saubere Struktur, schnelle Ladezeiten und lokale Optimierung sind bei uns Standard. Auf Wunsch richten wir Ihr Google-Unternehmensprofil ein und betreuen die Suchmaschinenoptimierung laufend. Bestimmte Positionen kann seriöserweise niemand garantieren." },
    { q: "Lohnt sich eine Website-Agentur gegenüber einem Baukasten?", a: "Ein Baukasten ist günstig im Einstieg, aber Sie bauen, schreiben und optimieren selbst. Eine Website-Agentur übernimmt Struktur, Texte, Technik und SEO, damit die Seite Anfragen bringt. Wenn Sie nur eine einfache Visitenkarte brauchen und Zeit haben, kann ein Baukasten reichen. Das sagen wir Ihnen im Erstgespräch ehrlich." },
    { q: "Kann ich meine Webseite später selbst bearbeiten?", a: "Ja. Auf Wunsch erhalten Sie ein einfaches Redaktionssystem und eine kurze Einführung. Alternativ übernehmen wir Anpassungen im Rahmen eines Wartungsvertrags für Sie." },
    { q: "Gehören Webseite und Daten mir?", a: "Ja. Ihre Webseite, Ihre Inhalte und Ihre Daten gehören Ihnen. Wir vermeiden unnötige Abhängigkeiten und übergeben Ihnen alle Zugänge, die Sie brauchen." },
  ],
  fr: [
    { q: "Agence web, agence de création de sites ou agence de webdesign : quelle différence ?", a: "Au quotidien, ces termes désignent la même chose : une équipe qui planifie, conçoit et développe des sites internet. Ce qui compte, c'est ce qui est inclus. Webnova est une agence web pour les PME suisses et prend en charge concept, design, textes, développement, SEO et suivi." },
    { q: "Combien coûte un nouveau site chez Webnova ?", a: `${costAnswer("fr", "website")} Toutes les formules figurent sur la [page des tarifs](pricing).` },
    { q: "En combien de temps mon site est-il en ligne ?", a: "Un site typique de PME est en ligne en quelques semaines. Le calendrier dépend de l'envergure et de la disponibilité des contenus comme les textes et les images. Nous le fixons ensemble lors de la phase de conception." },
    { q: "Qui est mon interlocuteur ?", a: "Ferhat Demir. Il suit votre projet du premier entretien au devis, à la réalisation et jusqu'après la mise en ligne. Vous parlez toujours à la même personne." },
    { q: "Travaillez-vous dans toute la Suisse ?", a: "Oui. Nous accompagnons des entreprises dans toute la Suisse romande et alémanique, personnellement par visioconférence et sur place si nécessaire. Vous avez un interlocuteur fixe du premier entretien jusqu'après la mise en ligne." },
    { q: "Proposez-vous des sites bilingues ?", a: "Oui, le français et l'allemand font partie de notre quotidien. Pour les entreprises proches de la frontière linguistique ou avec une clientèle alémanique, un site bilingue est souvent la clé de plus de demandes." },
    { q: "Mon site sera-t-il trouvé sur Google ?", a: "SEO technique, structure propre, chargement rapide et optimisation locale sont inclus chez nous. Sur demande, nous configurons votre fiche Google et assurons le référencement dans la durée. Personne ne peut sérieusement garantir une position précise." },
    { q: "Une agence web vaut-elle mieux qu'un constructeur de sites ?", a: "Un constructeur est bon marché au départ, mais vous construisez, rédigez et optimisez vous-même. Une agence web prend en charge structure, textes, technique et SEO pour que le site génère des demandes. Si vous n'avez besoin que d'une simple carte de visite et que vous avez du temps, un constructeur peut suffire. Nous vous le disons franchement lors du premier entretien." },
    { q: "Pourrai-je modifier mon site moi-même ?", a: "Oui. Sur demande, vous recevez un système de gestion de contenu simple et une courte formation. Nous pouvons aussi effectuer les modifications pour vous dans le cadre d'un contrat de maintenance." },
    { q: "Le site et les données m'appartiennent-ils ?", a: "Oui. Votre site, vos contenus et vos données vous appartiennent. Nous évitons les dépendances inutiles et vous remettons tous les accès dont vous avez besoin." },
  ],
};

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata(lang, getRoute("home"), homeMeta[lang], { absoluteTitle: true });
}

/** Anchor ids of the home sections, per language. */
const ids = {
  de: { work: "projekte", services: "leistungen", process: "ablauf", about: "ueber-uns", contact: "kontakt", faq: "fragen" },
  fr: { work: "projets", services: "services", process: "methode", about: "a-propos", contact: "contact", faq: "questions" },
};


/**
 * Home (redesign 2026-12): what Webnova does, for whom and why in the first screen, then real projects, services
 * with starting prices, the cost answer, process, the contact person, FAQ and contact. Region links keep the
 * internal links to the city pages.
 */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const id = ids[lang];
  return (
    <>
      <StudioHero locale={lang} />
      <WorkSection locale={lang} id={id.work} />
      <ServicesIndex locale={lang} id={id.services} />
      <PriceAnswer locale={lang} />
      <ProcessLine locale={lang} id={id.process} />
      <PersonSection locale={lang} id={id.about} />
      <FaqSection locale={lang} faq={homeFaq[lang]} id={id.faq} />
      <ContactSection locale={lang} id={id.contact} />
      <RegionLinks locale={lang} />
    </>
  );
}
