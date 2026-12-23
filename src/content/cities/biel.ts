import type { City } from "../types";
import { fromPrice, packagePrice, packageSummary, prices } from "../pricing";

export const biel: City = {
  key: "biel",
  priority: "A",
  canton: "BE",
  minutesFromOffice: 20,
  nearby: ["grenchen", "lyss", "neuchatel", "solothurn"],
  geo: { lat: 47.1368, lng: 7.2468 },
  content: {
    de: {
      name: "Biel",
      slug: "webdesign-biel",
      meta: {
        title: "Webagentur Biel/Bienne: Webdesign & Webseiten",
        description:
          `Webagentur für Biel/Bienne: zweisprachige Webseiten für KMU ${fromPrice("de", packagePrice("starter"))}, Deutsch und Französisch gleichwertig, eine feste Ansprechperson. Kostenlose Erstberatung.`,
      },
      h1: "Webdesign Biel: zweisprachige Webseiten für Biel/Bienne",
      lead:
        "Sie möchten in Biel eine Webseite erstellen lassen, die auf Deutsch und Französisch überzeugt? Webnova kennt die Bedürfnisse der zweisprachigen Stadt und setzt beide Sprachversionen gleichwertig um.",
      sections: [
        {
          h2: "Biel/Bienne: eine Stadt, zwei Sprachen, ein Webauftritt",
          paragraphs: [
            "Biel ist die grösste zweisprachige Stadt der Schweiz. Im Alltag wechseln Kundinnen und Kunden ständig zwischen Deutsch und Französisch, und genau das erwarten sie auch von Ihrer Webseite. Eine automatisch übersetzte Seite wirkt schnell unprofessionell. Wir planen deshalb von Anfang an zwei gleichwertige Sprachversionen mit eigenen Texten, eigenen URLs und sauberer Sprachzuordnung für Google.",
            "Damit werden Sie sowohl bei der Suche nach «Webdesign Biel» als auch bei «création site internet Bienne» gefunden. Das erweitert die Reichweite in der Region, denn die Kundschaft aus dem Berner Jura, aus Neuenburg und aus dem Seeland sucht in ihrer eigenen Sprache. Als Webagentur für Biel übernehmen wir auf Wunsch auch die Redaktion beider Sprachversionen.",
          ],
        },
        {
          h2: "Uhrenindustrie, Startups und Seeland: was Bieler Unternehmen online brauchen",
          paragraphs: [
            "Biel ist das Zentrum der Schweizer Uhrenindustrie: Die Swatch Group hat hier ihren Hauptsitz, und Marken wie Omega und Rolex produzieren in der Stadt. Rund um diese Unternehmen arbeiten zahlreiche Zulieferer, Ingenieurbüros und Präzisionsbetriebe. Sie brauchen Webseiten, die Fachkompetenz glaubwürdig zeigen, Referenzen und Technik verständlich darstellen und helfen, qualifizierte Fachkräfte zu gewinnen.",
            "Gleichzeitig wächst in Biel eine junge Szene aus Startups, Kreativen und Technologiefirmen, unter anderem rund um den Switzerland Innovation Park und die Berner Fachhochschule. Dazu kommen Gastronomie in der Altstadt, Detailhandel in der Innenstadt und Tourismus am Bielersee. Für sie stehen lokale Sichtbarkeit, Onlinereservation, Onlineshops und Social-Media-Kampagnen im Vordergrund. Wir passen jede Homepage an diese Ziele an.",
          ],
          bullets: [
            "Zweisprachige Webseiten Deutsch/Französisch",
            "Onlineshops für Bieler Detailhändler",
            "SEO für Suchen auf Deutsch und Französisch",
            "Kassensysteme für Gastronomie am See und in der Altstadt",
          ],
        },
        {
          h2: "Persönlich in Biel, effizient per Videocall",
          paragraphs: [
            "Für das Erstgespräch, Workshops oder Fotoaufnahmen kommen wir gerne zu Ihnen, ob in die Altstadt oder ins Bözingenfeld. Zwischendurch arbeiten wir effizient per Videocall und Telefon. Sie haben während des ganzen Projekts eine feste Ansprechperson, die beide Sprachen versteht.",
            "Jedes Projekt startet mit einer kostenlosen Erstberatung und einer unverbindlichen Offerte. Danach entwickeln wir Struktur, Texte und Design gemeinsam mit Ihnen und zeigen Entwürfe früh. Nach dem Launch kümmern wir uns auf Wunsch um Wartung, Hosting, Google Ads und laufende Optimierung. So haben Bieler KMU eine persönliche Webagentur, ohne den Aufwand und Overhead einer Grossagentur.",
          ],
        },
        {
          h2: "Von der Webseite bis zur Kasse: unsere Leistungen in Biel/Bienne",
          paragraphs: [
            "In Biel/Bienne betreuen wir Unternehmen aus Handel, Gastronomie, Industrie und Dienstleistung. Neben dem Webdesign bieten wir einen [zweisprachigen Onlineshop für Biel](local:onlineshop:biel), das [Website-Redesign](local:website-redesign:biel) bestehender Seiten, [Online-Marketing mit Kampagnen in beiden Sprachen](local:online-marketing:biel) und [Grafikdesign und Logo](local:branding:biel). Restaurants und Läden in der Altstadt oder an der Nidaugasse unterstützen wir zudem mit einem [Kassensystem für Biel](local:kassensystem:biel).",
            "Wie eine Webseite auf Deutsch und Französisch technisch und sprachlich sauber umgesetzt wird, erklären wir ausführlich im Ratgeber [Zweisprachige Webseite](guide:zweisprachige-webseite). Für die Sichtbarkeit in beiden Sprachgruppen lohnt sich ausserdem ein Blick auf [SEO in Biel/Bienne](citySeo:biel) und auf unseren Ratgeber [Google-Unternehmensprofil optimieren](guide:google-unternehmensprofil).",
          ],
          bullets: [
            "Webseiten mit gleichwertiger deutscher und französischer Version",
            "Onlineshops mit TWINT und zweisprachigem Checkout",
            "Kampagnen auf Google und Meta in beiden Sprachen",
            "Wartung und Support auf Deutsch und Französisch",
          ],
        },
      ],
      faq: [
        {
          q: "Erstellen Sie Webseiten auf Deutsch und Französisch für Biel?",
          a: "Ja, zweisprachige Webseiten sind in Biel unser Standard. Jede Sprache erhält eigene Seiten und URLs, damit Google beide Versionen richtig zuordnet und Sie in beiden Sprachen gefunden werden.",
        },
        {
          q: "Kommen Sie für Besprechungen nach Biel?",
          a: "Gerne. Wir treffen Sie vor Ort oder per Videocall, ganz wie es für Sie passt.",
        },
        {
          q: "Arbeiten Sie auch für Zulieferer der Uhrenindustrie?",
          a: "Ja. Wir erstellen Webseiten für technische KMU, die ihre Kompetenz, Fertigung und Zertifizierungen klar darstellen möchten, oft mehrsprachig und mit Fokus auf Rekrutierung.",
        },
        {
          q: "Was kostet eine Webseite in Biel?",
          a: `Die Webseiten-Pakete bei Webnova kosten ${packageSummary("de")}. In Biel lohnt sich oft eine zweite Sprachversion, sie steht als eigene Position in der Offerte. Nach einer kostenlosen Erstberatung erhalten Sie eine Offerte, die genau auf Ihr Projekt zugeschnitten ist.`,
        },
        {
          q: "Schreiben Sie die französischen Texte selbst?",
          a: "Ja. Wir erstellen und überarbeiten die Texte in beiden Sprachen, damit sie für Bieler Kundschaft natürlich klingen. Bestehende Übersetzungen prüfen wir und passen sie bei Bedarf an Suchbegriffe und Tonalität an.",
        },
      ],
    },
    fr: {
      name: "Bienne",
      slug: "creation-site-internet-bienne",
      meta: {
        title: "Agence web Bienne : création de site internet",
        description:
          "Agence web pour Bienne/Biel : sites bilingues français-allemand, boutiques en ligne et référencement pour les PME. Premier conseil gratuit.",
      },
      h1: "Création de site internet à Bienne : des sites bilingues pour Biel/Bienne",
      lead:
        "Vous souhaitez un site internet qui parle aussi bien aux Biennois francophones qu'aux germanophones ? Webnova connaît bien les réalités de la ville bilingue et soigne les deux versions linguistiques de la même façon.",
      sections: [
        {
          h2: "À Bienne, votre site doit parler deux langues",
          paragraphs: [
            "Bienne est la plus grande ville bilingue de Suisse. Au guichet, au restaurant ou en réunion, on passe naturellement du français à l'allemand, et vos clients attendent la même aisance sur votre site internet. Une traduction automatique se remarque immédiatement et donne une image peu soignée. Nous concevons donc dès le départ deux versions de même qualité, avec des textes rédigés pour chaque public.",
            "Chaque langue dispose de ses propres pages et adresses, correctement signalées à Google. Vous êtes ainsi trouvé aussi bien pour « création site internet Bienne » ou « agence web Bienne » que pour « Webdesign Biel ». Pour une entreprise biennoise, c'est le moyen de toucher aussi la clientèle du Jura bernois, de Neuchâtel et du Seeland. Sur demande, nous rédigeons nous-mêmes les contenus en français.",
          ],
        },
        {
          h2: "Horlogerie, start-up et Seeland : des besoins variés",
          paragraphs: [
            "Bienne est la capitale de l'horlogerie suisse : le Swatch Group y a son siège, et des marques comme Omega et Rolex y fabriquent leurs montres. Autour d'elles gravitent de nombreux sous-traitants, bureaux d'ingénieurs et ateliers de précision. Leur site doit démontrer un savoir-faire technique, présenter clairement leurs compétences et les aider à recruter du personnel qualifié, souvent dans les deux langues.",
            "Bienne attire aussi des start-up, des créatifs et des entreprises technologiques, notamment autour du Switzerland Innovation Park et de la Haute école spécialisée bernoise. À cela s'ajoutent les restaurants de la vieille ville, les commerces du centre et le tourisme au bord du lac. Pour eux, la visibilité locale, la réservation en ligne, la vente en ligne et les campagnes sur les réseaux sociaux sont prioritaires.",
          ],
          bullets: [
            "Sites internet bilingues français-allemand",
            "Boutiques en ligne pour les commerces biennois",
            "Référencement en français et en allemand",
            "Systèmes de caisse pour restaurants et commerces",
          ],
        },
        {
          h2: "Personnel, sans la lourdeur d'une grande agence",
          paragraphs: [
            "Pour le premier entretien, un atelier ou une séance photo, nous venons volontiers chez vous, que ce soit dans la vieille ville ou aux Champs-de-Boujean. Le reste du temps, nous travaillons efficacement par visioconférence et par téléphone. Vous avez un seul interlocuteur du début à la fin, qui comprend les deux langues.",
            "Chaque projet commence par un premier conseil gratuit et une offre sans engagement. Nous élaborons ensuite avec vous la structure, les textes et le design, et vous montrons les maquettes très tôt. Après la mise en ligne, nous assurons sur demande la maintenance, l'hébergement, les campagnes Google Ads et l'optimisation continue. Une agence web à l'écoute des PME biennoises, sans frais de structure inutiles.",
          ],
        },
        {
          h2: "Du site à la caisse : nos prestations à Bienne",
          paragraphs: [
            "À Bienne, nous accompagnons des entreprises du commerce, de la restauration, de l'industrie et des services. En plus de la création de sites, nous proposons une [boutique en ligne bilingue à Bienne](local:onlineshop:biel), la [refonte de sites existants](local:website-redesign:biel), du [marketing digital avec des campagnes dans les deux langues](local:online-marketing:biel) et du [graphisme et logo](local:branding:biel). Pour les restaurants et commerces de la vieille ville ou du centre, nous installons aussi un [système de caisse à Bienne](local:kassensystem:biel).",
            "Notre article [Site internet bilingue français-allemand](guide:zweisprachige-webseite) explique en détail comment réussir techniquement et linguistiquement un site dans les deux langues. Pour la visibilité auprès des deux communautés, consultez aussi notre page [référencement à Bienne](citySeo:biel) et le guide [Optimiser sa fiche Google](guide:google-unternehmensprofil).",
          ],
          bullets: [
            "Sites avec versions française et allemande de même qualité",
            "Boutiques en ligne avec TWINT et paiement bilingue",
            "Campagnes Google et Meta dans les deux langues",
            "Maintenance et support en français et en allemand",
          ],
        },
      ],
      faq: [
        {
          q: "Réalisez-vous des sites en français et en allemand à Bienne ?",
          a: "Oui, c'est notre standard pour Bienne. Chaque langue a ses propres pages et URL, ce qui permet à Google de proposer la bonne version et d'être visible dans les deux langues.",
        },
        {
          q: "Pouvez-vous nous rencontrer à Bienne ?",
          a: "Bien sûr. Nous nous rencontrons chez vous ou en visioconférence, selon ce qui vous convient le mieux.",
        },
        {
          q: "Travaillez-vous avec des entreprises liées à l'horlogerie ?",
          a: "Oui. Nous créons des sites pour des PME techniques qui veulent présenter clairement leur savoir-faire, leurs procédés et leurs certifications, souvent en plusieurs langues et avec un volet recrutement.",
        },
        {
          q: "Combien coûte un site internet à Bienne ?",
          a: `Chez Webnova, les formules site internet coûtent ${packageSummary("fr")}. À Bienne, une deuxième version linguistique est souvent utile : elle figure comme poste séparé dans le devis. Après un premier conseil gratuit, vous recevez une offre détaillée et sans engagement.`,
        },
        {
          q: "Rédigez-vous vous-mêmes les textes allemands ?",
          a: "Oui. Nous rédigeons et relisons les textes dans les deux langues pour qu'ils sonnent naturels pour la clientèle biennoise. Nous vérifions aussi les traductions existantes et les adaptons aux mots-clés et au ton.",
        },
      ],
    },
  },
  seo: {
    de: {
      name: "Biel",
      slug: "seo-biel",
      meta: {
        title: "SEO Agentur Biel/Bienne: zweisprachig gefunden",
        description:
          "SEO für KMU in Biel/Bienne: Webseite und Google-Profil in beiden Sprachen optimiert, ehrlich gemessen und verständlich erklärt. Feste Ansprechperson, Erstberatung kostenlos.",
      },
      h1: "SEO Biel: in beiden Sprachen bei Google gefunden werden",
      lead:
        "In Biel wird auf Deutsch und Französisch gesucht. Wir optimieren Ihre Webseite und Ihr Google Unternehmensprofil so, dass Sie in beiden Sprachen sichtbar sind.",
      sections: [
        {
          h2: "Suchmaschinenoptimierung in einer zweisprachigen Stadt",
          paragraphs: [
            "In Biel sucht ein Teil der Kundschaft nach «Coiffeur Biel», ein anderer nach «coiffeur Bienne». Wer nur eine Sprache optimiert, verschenkt einen grossen Teil der lokalen Nachfrage. Bei der Suchmaschinenoptimierung in Biel arbeiten wir darum mit zwei Keyword-Sets, zwei Sprachversionen der Webseite und einer korrekten Kennzeichnung, damit Google jeder Person die passende Sprache zeigt.",
            "Auch das Google Unternehmensprofil sollte beide Sprachen berücksichtigen, etwa in der Beschreibung, bei Leistungen und in Antworten auf Bewertungen. Viele Bieler Betriebe unterschätzen das. Dabei ist gerade die Zweisprachigkeit ein Vorteil gegenüber Mitbewerbern aus rein deutschsprachigen oder rein französischsprachigen Städten. Gut umgesetzt erreichen Sie damit Kundschaft aus dem Seeland, dem Berner Jura und Neuenburg.",
          ],
        },
        {
          h2: "Lokales SEO für Bieler Branchen",
          paragraphs: [
            "Für Restaurants, Bars und Geschäfte in der Bieler Altstadt und der Innenstadt zählt vor allem die Kartenansicht von Google: vollständiges Profil, aktuelle Öffnungszeiten, gute Fotos und regelmässige Bewertungen. Für Dienstleister wie Treuhänder, Praxen oder Handwerker sind zusätzlich gut strukturierte Leistungsseiten wichtig, die zeigen, welche Gemeinden rund um Biel Sie bedienen.",
            "Technische Firmen und Zulieferer der Uhrenindustrie wollen oft nicht nur lokal gefunden werden, sondern von Einkäufern und Fachkräften weit über Biel hinaus. Hier setzen wir auf Fachinhalte, saubere technische Grundlagen und mehrsprachige Seiten. Für Startups im Raum Biel entwickeln wir Inhalte, die neue Angebote überhaupt erst auffindbar machen, auch wenn noch niemand nach dem Produktnamen sucht.",
          ],
          bullets: [
            "Keyword-Recherche Deutsch und Französisch",
            "Google Unternehmensprofil zweisprachig optimiert",
            "Technisches SEO und hreflang-Umsetzung",
            "Inhalte für Leistungen und Einzugsgebiet",
          ],
        },
        {
          h2: "Ihre SEO-Agentur für Biel, persönlich vor Ort",
          paragraphs: [
            "Wir kommen gerne nach Biel, wenn ein Treffen vor Ort sinnvoll ist, etwa für den Start, Fotos für das Unternehmensprofil oder die Besprechung der Resultate. Die laufende Arbeit erledigen wir effizient aus dem Büro und berichten Ihnen regelmässig, was wir gemacht haben und was es bewirkt. Verständlich, ohne Fachchinesisch und in Ihrer Sprache.",
            "Am Anfang steht eine kostenlose Erstberatung mit einem Blick auf Ihre aktuelle Sichtbarkeit in beiden Sprachen. Danach erhalten Sie eine unverbindliche Offerte mit konkreten Massnahmen. Eine Garantie für Platz 1 geben wir nicht, weil das niemand seriös kann. Was wir zusichern: sorgfältige Arbeit, Transparenz und eine feste Ansprechperson für Ihr Unternehmen in Biel.",
          ],
        },
        {
          h2: "Ratgeber und weitere Leistungen",
          paragraphs: [
            "Die Grundlagen für bessere Rankings in beiden Sprachen finden Sie in unseren Ratgebern [Lokales SEO für KMU](guide:lokales-seo-kmu) und [Zweisprachige Webseite](guide:zweisprachige-webseite). Wer sein Profil in Google Maps selbst verbessern möchte, folgt der Anleitung [Google-Unternehmensprofil optimieren](guide:google-unternehmensprofil).",
            "Oft braucht es neben SEO auch eine technisch moderne Webseite. Dann ist [Webdesign in Biel/Bienne](city:biel) oder ein [Website-Redesign](local:website-redesign:biel) der erste Schritt. Für Händler mit Laden lohnt sich die Kombination mit einem [Onlineshop in Biel](local:onlineshop:biel).",
          ],
        },
      ],
      faq: [
        {
          q: "Was kostet SEO in Biel?",
          a: `Das hängt vom Ausgangspunkt ab. Für Webseiten von Webnova gibt es die laufende Optimierung im Paket Hosting + SEO für ${prices.hostingSeo} pro Monat. Die Einrichtung des Google-Unternehmensprofils kostet ab ${prices.gbpSetup}, die Betreuung ${prices.gbpMonthly} pro Monat. Für bestehende Webseiten anderer Anbieter erhalten Sie nach der kostenlosen Erstberatung eine Offerte. Alle Preise exkl. MWST.`,
        },
        {
          q: "Muss ich meine Webseite für SEO in Biel zweisprachig machen?",
          a: "Es ist nicht Pflicht, aber sehr empfehlenswert. Mit zwei Sprachversionen werden Sie bei deutschen und französischen Suchen gefunden und erreichen deutlich mehr potenzielle Kunden in der Region.",
        },
        {
          q: "Wie wichtig ist das Google Unternehmensprofil in Biel?",
          a: "Für lokale Suchen ist es der wichtigste Faktor. Ein vollständiges Profil mit Fotos, Leistungen und echten Bewertungen entscheidet oft, ob Sie in der Kartenansicht erscheinen.",
        },
        {
          q: "Wie messen Sie den Erfolg?",
          a: "Wir verfolgen Rankings, Besuche, Anrufe und Anfragen über die Google Search Console, eine cookielose Besucherstatistik und das Unternehmensprofil. Sie erhalten regelmässig einen kurzen, verständlichen Bericht.",
        },
        {
          q: "Sollen Ortsnamen auf Deutsch und Französisch vorkommen?",
          a: "Ja. Auf der deutschen Seite verwenden Sie primär «Biel», auf der französischen «Bienne», und an passenden Stellen die Doppelform Biel/Bienne. So decken Sie beide Suchgewohnheiten ab.",
        },
      ],
    },
    fr: {
      name: "Bienne",
      slug: "referencement-bienne",
      meta: {
        title: "Référencement Bienne : agence SEO bilingue",
        description:
          "Référencement à Bienne : SEO bilingue français-allemand et profil d'entreprise Google pour les PME biennoises. Premier conseil gratuit.",
      },
      h1: "Référencement à Bienne : visible sur Google dans les deux langues",
      lead:
        "À Bienne, on cherche en français comme en allemand. Nous optimisons votre site et votre profil d'entreprise Google pour que vous soyez visible auprès des deux communautés.",
      sections: [
        {
          h2: "Le référencement dans une ville bilingue",
          paragraphs: [
            "À Bienne, une partie de vos clients tape « garage Bienne », l'autre « Garage Biel ». Optimiser une seule langue revient à laisser de côté une grande partie de la demande locale. Pour le référencement à Bienne, nous travaillons donc avec deux listes de mots-clés, deux versions du site et un balisage correct, afin que Google présente à chacun la bonne langue.",
            "Le profil d'entreprise Google doit lui aussi refléter le bilinguisme : description, prestations et réponses aux avis. Beaucoup d'entreprises biennoises le négligent. Pourtant, le bilinguisme est un véritable avantage face aux concurrents de villes unilingues. Bien exploité, il vous ouvre la clientèle du Jura bernois, de Neuchâtel et du Seeland, en plus de celle de Bienne.",
          ],
        },
        {
          h2: "Un SEO local adapté aux secteurs biennois",
          paragraphs: [
            "Pour les restaurants, bars et commerces de la vieille ville et du centre, c'est la carte de Google qui fait la différence : profil complet, horaires à jour, belles photos et avis réguliers. Les prestataires comme les fiduciaires, cabinets médicaux ou artisans ont en plus besoin de pages de services bien construites, qui indiquent clairement les communes desservies autour de Bienne.",
            "Les entreprises techniques et les sous-traitants de l'horlogerie veulent souvent être trouvés bien au-delà de Bienne, par des acheteurs et des spécialistes. Nous misons alors sur des contenus techniques, une base solide et des pages multilingues. Pour les start-up de la région, nous créons des contenus qui rendent une offre nouvelle visible, même quand personne ne cherche encore son nom.",
          ],
          bullets: [
            "Recherche de mots-clés en français et en allemand",
            "Profil d'entreprise Google bilingue",
            "SEO technique et balises hreflang",
            "Contenus pour vos services et votre zone desservie",
          ],
        },
        {
          h2: "Votre agence SEO pour Bienne, en contact direct",
          paragraphs: [
            "Nous venons volontiers à Bienne lorsqu'une rencontre est utile : lancement du projet, photos pour votre profil Google ou présentation des résultats. Le travail courant se fait efficacement depuis notre bureau, et nous vous expliquons régulièrement ce qui a été fait et avec quel effet. Clairement, sans jargon, et en français si vous le souhaitez.",
            "Tout commence par un premier conseil gratuit avec une analyse de votre visibilité dans les deux langues. Vous recevez ensuite une offre sans engagement avec des mesures concrètes. Nous ne garantissons pas la première place, car aucune agence sérieuse ne peut le faire. Nous garantissons en revanche un travail soigné, de la transparence et un interlocuteur fixe.",
          ],
        },
        {
          h2: "Conseils et autres prestations",
          paragraphs: [
            "Les bases d'un meilleur positionnement dans les deux langues se trouvent dans nos articles [Référencement local pour PME](guide:lokales-seo-kmu) et [Site internet bilingue](guide:zweisprachige-webseite). Pour améliorer vous-même votre présence dans Google Maps, suivez le guide [Optimiser sa fiche Google](guide:google-unternehmensprofil).",
            "Souvent, le SEO demande aussi un site techniquement moderne. La [création de site à Bienne](city:biel) ou une [refonte](local:website-redesign:biel) est alors la première étape. Pour les commerçants avec magasin, une [boutique en ligne à Bienne](local:onlineshop:biel) complète idéalement le référencement.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte le référencement à Bienne ?",
          a: `Cela dépend du point de départ. Pour les sites créés par Webnova, l'optimisation continue est comprise dans la formule Hébergement + SEO à ${prices.hostingSeo} par mois. La mise en place du profil d'entreprise Google coûte dès ${prices.gbpSetup}, son suivi ${prices.gbpMonthly} par mois. Pour un site existant d'un autre prestataire, vous recevez un devis après le premier entretien gratuit. Tous les prix hors TVA.`,
        },
        {
          q: "Mon site doit-il être bilingue pour bien se positionner à Bienne ?",
          a: "Ce n'est pas obligatoire, mais fortement recommandé. Avec deux versions linguistiques, vous apparaissez dans les recherches en français et en allemand et touchez beaucoup plus de clients potentiels.",
        },
        {
          q: "Quel est le rôle du profil d'entreprise Google ?",
          a: "Pour les recherches locales, c'est le facteur le plus important. Un profil complet, avec photos, prestations et avis authentiques, décide souvent de votre présence sur la carte.",
        },
        {
          q: "Comment mesurez-vous les résultats ?",
          a: "Nous suivons les positions, les visites, les appels et les demandes via Google Search Console, une statistique de visites sans cookies et le profil d'entreprise. Vous recevez un rapport court et compréhensible à intervalles réguliers.",
        },
        {
          q: "Faut-il mentionner les noms de lieux en français et en allemand ?",
          a: "Oui. Sur la page française, utilisez surtout « Bienne », sur la page allemande « Biel », et aux endroits pertinents la forme double Biel/Bienne. Vous couvrez ainsi les deux habitudes de recherche.",
        },
      ],
    },
  },
};
