import type { City } from "../types";
import { prices } from "../pricing";

export const solothurn: City = {
  key: "solothurn",
  priority: "A",
  canton: "SO",
  minutesFromOffice: 20,
  nearby: ["grenchen", "biel", "olten", "burgdorf"],
  geo: { lat: 47.2088, lng: 7.5323 },
  content: {
    de: {
      name: "Solothurn",
      slug: "webdesign-solothurn",
      meta: {
        title: "Webagentur Solothurn: Webdesign & Webseiten",
        description:
          "Webagentur für Solothurn: Webdesign, Homepage, Onlineshop und lokales SEO für Gastronomie, Handel und KMU. Kostenlose Erstberatung bei Webnova.",
      },
      h1: "Webdesign Solothurn: Webseiten für die Barockstadt",
      lead:
        "Webnova erstellt Webseiten und Onlineshops für Unternehmen in Solothurn. Persönliche Treffen in der Altstadt sind für uns selbstverständlich.",
      sections: [
        {
          h2: "Eine Webagentur, die Solothurn kennt",
          paragraphs: [
            "Wir kennen die Stadt, ihre Gewerbebetriebe und die Erwartungen der Solothurner Kundschaft. Wenn Sie in Solothurn eine Webseite erstellen lassen möchten, treffen wir Sie gerne in Ihrem Geschäft, in Ihrem Büro oder bei einem Kaffee an der Aare. Direkt und mit klaren Absprachen.",
            "Als Webagentur für Solothurn betreuen wir Projekte jeder Grösse: von der übersichtlichen Homepage für ein Fachgeschäft über die mehrsprachige Firmenwebseite bis zum Onlineshop. Wir beginnen immer mit Ihren Zielen und Ihrer Zielgruppe. Erst danach entstehen Struktur, Texte und Gestaltung. So bekommen Sie eine Webseite, die Ihr Unternehmen ehrlich zeigt und Anfragen bringt.",
          ],
        },
        {
          h2: "Altstadt, Tourismus und Gastronomie: was Solothurn online braucht",
          paragraphs: [
            "Solothurn gilt als schönste Barockstadt der Schweiz und ist als Ambassadorenstadt bekannt. Die Altstadt mit der St.-Ursen-Kathedrale, die Aare und Anlässe wie die Solothurner Filmtage oder die Literaturtage ziehen Gäste aus der ganzen Schweiz an. Für Hotels, Restaurants, Cafés und Geschäfte bedeutet das: Wer online überzeugt, gewinnt Besucher, die die Stadt noch nicht kennen.",
            "Für Gastronomie und Detailhandel in Solothurn entwickeln wir Webseiten mit stimmungsvollen Bildern, aktuellen Menüs, Reservationsmöglichkeiten und guter Sichtbarkeit in Google Maps. Für Dienstleister, verwaltungsnahe Betriebe, Praxen und das Gewerbe rund um die Kantonshauptstadt stehen dagegen Vertrauen, Klarheit und einfache Kontaktwege im Vordergrund. Beides gestalten wir mobil optimiert, barrierearm und schnell ladend.",
          ],
          bullets: [
            "Webseiten für Hotels, Restaurants und Cafés",
            "Onlineshops für Fachgeschäfte der Altstadt",
            "Lokales SEO und Google Unternehmensprofil",
            "Kassensysteme für Gastronomie und Detailhandel",
          ],
        },
        {
          h2: "So läuft Ihr Webprojekt in Solothurn ab",
          paragraphs: [
            "Am Anfang steht eine kostenlose Erstberatung bei Ihnen in Solothurn, bei uns im Büro oder per Video. Wir schauen uns Ihren aktuellen Auftritt an, besprechen Wünsche und Zeitplan und erstellen eine unverbindliche Offerte. Danach erarbeiten wir die Webseite in klaren Etappen, Sie sehen früh erste Entwürfe und können jederzeit Feedback geben. Texte und Fotos organisieren wir auf Wunsch mit.",
            "Nach dem Launch sind wir weiterhin für Sie da. Wir übernehmen Wartung, Sicherheitsupdates und Hosting, pflegen saisonale Inhalte wie Menükarten oder Veranstaltungen und betreuen auf Wunsch Google- und Meta-Kampagnen, etwa vor grossen Anlässen in der Stadt. Für Gastronomiebetriebe richten wir zusätzlich Kassensysteme ein. Alles aus einer Hand und mit einer festen Ansprechperson.",
          ],
        },
        {
          h2: "Unsere Leistungen für Solothurner KMU",
          paragraphs: [
            "Solothurn lebt von Altstadtgeschäften, Gastronomie, Kultur und einem starken Gewerbe in der ganzen Region. Für diese Betriebe bieten wir neben dem Webdesign einen [Onlineshop für Solothurner Läden](local:onlineshop:solothurn), das [Website-Redesign](local:website-redesign:solothurn) bestehender Auftritte, [Online-Marketing auf Google und Social Media](local:online-marketing:solothurn) sowie [Grafikdesign und Corporate Design](local:branding:solothurn). Restaurants und Geschäfte in der Altstadt unterstützen wir mit einem [Kassensystem für Solothurn](local:kassensystem:solothurn).",
            "Während der Filmtage, der Literaturtage oder an Markttagen suchen besonders viele Gäste unterwegs nach Restaurants, Läden und Öffnungszeiten. Ein gepflegtes Google-Unternehmensprofil ist dann genauso wichtig wie die Webseite, siehe unseren Ratgeber [Google-Unternehmensprofil optimieren](guide:google-unternehmensprofil). Alles zur Suchmaschinenoptimierung vor Ort finden Sie unter [SEO in Solothurn](citySeo:solothurn).",
          ],
          bullets: [
            "Webseiten für Gastronomie, Hotellerie und Kultur",
            "Onlineshops mit Click & Collect für Altstadtgeschäfte",
            "Zweisprachige Seiten für Gäste aus der Romandie",
            "Wartung und kurzfristige Anpassungen",
          ],
        },
      ],
      faq: [
        {
          q: "Treffen Sie Kunden direkt in Solothurn?",
          a: "Ja, gerne. Für Erstgespräche, Workshops oder Fotos kommen wir zu Ihnen.",
        },
        {
          q: "Erstellen Sie auch Webseiten für Restaurants in der Solothurner Altstadt?",
          a: "Ja. Wir gestalten Webseiten mit Menükarten, Reservationsmöglichkeit und Google-Maps-Optimierung und können auf Wunsch auch ein passendes Kassensystem einrichten.",
        },
        {
          q: "Kann ich meine Webseite selbst bearbeiten?",
          a: "Ja. Wir richten ein einfaches Content-Management ein und zeigen Ihnen in einer kurzen Schulung, wie Sie Texte, Bilder und Angebote selbst anpassen.",
        },
        {
          q: "Lohnt sich ein Onlineshop für ein Geschäft in der Solothurner Altstadt?",
          a: "Oft ja, besonders in Kombination mit Abholung im Laden. Kundinnen und Kunden prüfen online Verfügbarkeit und Öffnungszeiten und kommen dann gezielt vorbei. Was dabei rechtlich und bei der Zahlung mit TWINT zu beachten ist, erklärt unser Ratgeber zum Onlineshop in der Schweiz.",
        },
      ],
    },
    fr: {
      name: "Soleure",
      slug: "creation-site-internet-soleure",
      meta: {
        title: "Agence web Soleure : création de site internet",
        description:
          "Agence web pour Soleure : création de site internet, boutique en ligne et référencement local pour la restauration, le commerce et les PME.",
      },
      h1: "Création de site internet à Soleure, la ville baroque",
      lead:
        "Webnova crée des sites internet et des boutiques en ligne pour les entreprises de Soleure. Nous nous déplaçons volontiers dans la vieille ville pour vous rencontrer.",
      sections: [
        {
          h2: "Une agence web qui connaît Soleure",
          paragraphs: [
            "Nous connaissons la ville, son artisanat et les attentes de sa clientèle. Si vous souhaitez faire créer votre site internet à Soleure, nous vous rencontrons volontiers dans votre commerce, votre bureau ou autour d'un café au bord de l'Aar. Des échanges simples et directs.",
            "Notre agence web accompagne à Soleure des projets de toutes tailles : site vitrine pour un magasin spécialisé, site d'entreprise multilingue ou boutique en ligne. Nous partons toujours de vos objectifs et de votre clientèle. La structure, les textes et le design viennent ensuite. Le résultat : un site qui présente votre entreprise de façon authentique et génère des demandes.",
          ],
        },
        {
          h2: "Vieille ville, tourisme et gastronomie",
          paragraphs: [
            "Soleure passe pour la plus belle ville baroque de Suisse et porte le surnom de ville des ambassadeurs. Sa vieille ville, la cathédrale Saint-Ours, l'Aar et des événements comme les Journées de Soleure du cinéma ou les Journées littéraires attirent des visiteurs de tout le pays, y compris de Suisse romande. Un site soigné, si possible bilingue, aide à séduire ce public.",
            "Pour la restauration et le commerce soleurois, nous réalisons des sites avec de belles photos, des menus à jour, la réservation en ligne et une bonne présence sur Google Maps. Pour les prestataires de services et les entreprises gravitant autour de la capitale cantonale, ce sont la confiance, la clarté et la simplicité du contact qui priment. Dans tous les cas, nos sites sont rapides et adaptés au mobile.",
          ],
          bullets: [
            "Sites pour hôtels, restaurants et cafés",
            "Boutiques en ligne pour les commerces de la vieille ville",
            "Référencement local et profil d'entreprise Google",
            "Systèmes de caisse pour la restauration et le commerce",
          ],
        },
        {
          h2: "Déroulement de votre projet à Soleure",
          paragraphs: [
            "Tout commence par un premier conseil gratuit, chez vous à Soleure, dans notre bureau ou en visioconférence. Nous analysons votre présence actuelle, discutons de vos souhaits et du calendrier, puis vous remettons une offre sans engagement. Le site se construit ensuite par étapes claires : vous voyez rapidement les premières maquettes et donnez votre avis à tout moment.",
            "Après la mise en ligne, nous restons disponibles pour la maintenance, les mises à jour de sécurité et l'hébergement. Nous pouvons aussi actualiser vos contenus saisonniers, comme les cartes ou les événements, et gérer des campagnes Google et Meta avant les grands rendez-vous de la ville. Pour les restaurants, nous installons également des systèmes de caisse.",
          ],
        },
        {
          h2: "Nos prestations pour les PME soleuroises",
          paragraphs: [
            "Soleure vit de ses commerces de la vieille ville, de sa restauration, de sa culture et d'un artisanat actif dans toute la région. Pour ces entreprises, nous proposons en plus de la création de sites une [boutique en ligne pour les commerces soleurois](local:onlineshop:solothurn), la [refonte de sites existants](local:website-redesign:solothurn), du [marketing digital sur Google et les réseaux sociaux](local:online-marketing:solothurn) ainsi que du [graphisme et identité visuelle](local:branding:solothurn). Pour les restaurants et magasins, nous installons aussi un [système de caisse à Soleure](local:kassensystem:solothurn).",
            "Pendant les Journées de Soleure, les Journées littéraires ou les jours de marché, de nombreux visiteurs cherchent sur leur téléphone restaurants, boutiques et horaires. Une fiche Google soignée est alors aussi importante que le site, voir notre guide [Optimiser sa fiche Google](guide:google-unternehmensprofil). Tout sur le référencement sur place se trouve sur la page [référencement à Soleure](citySeo:solothurn).",
          ],
          bullets: [
            "Sites pour la restauration, l'hôtellerie et la culture",
            "Boutiques en ligne avec retrait en magasin",
            "Pages en allemand et en français pour les visiteurs",
            "Maintenance et adaptations rapides",
          ],
        },
      ],
      faq: [
        {
          q: "Rencontrez-vous vos clients à Soleure ?",
          a: "Oui, volontiers. Nous venons chez vous pour le premier entretien, un atelier ou une séance photo.",
        },
        {
          q: "Un site bilingue est-il utile pour un commerce soleurois ?",
          a: "Souvent, oui. Soleure accueille de nombreux visiteurs romands. Une version française bien rédigée améliore leur expérience et votre visibilité dans les recherches en français.",
        },
        {
          q: "Pourrai-je modifier mon site moi-même ?",
          a: "Oui. Nous mettons en place un système de gestion de contenu simple et vous formons pour que vous puissiez adapter textes, images et offres en toute autonomie.",
        },
        {
          q: "Une boutique en ligne vaut-elle la peine pour un magasin de la vieille ville ?",
          a: "Souvent oui, surtout avec le retrait en magasin. Les clients vérifient en ligne la disponibilité et les horaires, puis passent directement. Notre article sur la boutique en ligne en Suisse explique ce qu'il faut savoir sur le droit et le paiement avec TWINT.",
        },
      ],
    },
  },
  seo: {
    de: {
      name: "Solothurn",
      slug: "seo-solothurn",
      meta: {
        title: "SEO Agentur Solothurn: Suchmaschinenoptimierung",
        description:
          "SEO in Solothurn: lokale Suchmaschinenoptimierung und Google Unternehmensprofil für Gastronomie, Handel und KMU. Kostenlose Erstberatung.",
      },
      h1: "SEO Solothurn: mehr Sichtbarkeit in der lokalen Google-Suche",
      lead:
        "Ob Restaurant in der Altstadt oder Dienstleister in der Region: Wir sorgen dafür, dass Sie bei Google gefunden werden, wenn jemand in Solothurn nach Ihrem Angebot sucht.",
      sections: [
        {
          h2: "Wie in Solothurn gesucht wird",
          paragraphs: [
            "Solothurn hat zwei Arten von Suchenden. Einheimische aus der Stadt und den umliegenden Gemeinden suchen nach Handwerkern, Ärzten, Treuhändern oder Geschäften in ihrer Nähe. Gäste, die für einen Tagesausflug, die Filmtage oder einen Spaziergang an der Aare kommen, suchen nach Restaurants, Hotels, Cafés und Sehenswürdigkeiten. Beide Gruppen nutzen fast immer Google und meistens das Smartphone.",
            "Suchmaschinenoptimierung in Solothurn heisst darum, beide Gruppen gezielt anzusprechen. Für Einheimische zählen klare Leistungsseiten und ein starkes Google Unternehmensprofil. Für Gäste kommen gute Fotos, Öffnungszeiten, Bewertungen und oft eine französische oder englische Version dazu. Wir analysieren zuerst, welche Suchbegriffe für Ihr Geschäft wirklich relevant sind, und richten die Optimierung danach aus.",
          ],
        },
        {
          h2: "Google Unternehmensprofil und Webseite gemeinsam optimieren",
          paragraphs: [
            "Das Google Unternehmensprofil entscheidet, ob Sie in der Kartenansicht erscheinen. Wir prüfen Kategorien, Leistungen, Beschreibung, Fotos und Öffnungszeiten, inklusive Sonderöffnungszeiten an Feiertagen oder während grosser Anlässe in der Stadt. Ausserdem sorgen wir dafür, dass Name, Adresse und Telefonnummer überall identisch sind, auf Ihrer Webseite ebenso wie bei local.ch, search.ch und weiteren Verzeichnissen.",
            "Parallel optimieren wir Ihre Webseite: Seitentitel und Beschreibungen, Struktur, Ladezeit, mobile Darstellung und Inhalte, die Ihre Leistungen und Ihren Standort klar benennen. Für Betriebe mit Kundschaft aus dem ganzen Kanton Solothurn erstellen wir sinnvolle Inhalte zum Einzugsgebiet, ohne in leere, austauschbare Ortsseiten abzurutschen, die Google heute eher abstraft als belohnt.",
          ],
          bullets: [
            "SEO-Check von Webseite und Unternehmensprofil",
            "Keyword-Recherche für Solothurn und Umgebung",
            "Optimierung von Texten, Titeln und Ladezeit",
            "Strategie für echte Kundenbewertungen",
          ],
        },
        {
          h2: "Ihre SEO-Agentur für Solothurn",
          paragraphs: [
            "Für Fotos Ihres Lokals, eine Schulung zur Pflege des Unternehmensprofils oder das Besprechen der Resultate kommen wir gerne vorbei. Die laufende Optimierung erledigen wir aus dem Büro und informieren Sie regelmässig mit einem kurzen Bericht, der zeigt, wie sich Rankings, Besuche und Anfragen entwickeln.",
            "Wir starten mit einer kostenlosen Erstberatung und einer ehrlichen Einschätzung, was in Ihrer Branche in Solothurn realistisch ist. Danach erhalten Sie eine unverbindliche Offerte. Eine Rankinggarantie geben wir nicht, aber eine nachvollziehbare Arbeitsweise. Auf Wunsch ergänzen wir SEO mit Google Ads, zum Beispiel für saisonale Angebote oder besondere Anlässe in der Stadt.",
          ],
        },
        {
          h2: "Ratgeber und passende Leistungen",
          paragraphs: [
            "Für Restaurants, Hotels und Läden in Solothurn entscheidet oft der Kartenblock in Google, ob Gäste den Weg zu Ihnen finden. Die wichtigsten Schritte erklärt unser Ratgeber [Lokales SEO für KMU](guide:lokales-seo-kmu). Wer viele Gäste aus der Romandie hat, profitiert zusätzlich von einer [zweisprachigen Webseite](guide:zweisprachige-webseite).",
            "Läuft die bestehende Seite langsam oder sieht auf dem Smartphone nicht gut aus, bringt ein [Website-Redesign in Solothurn](local:website-redesign:solothurn) meist mehr als einzelne SEO-Massnahmen. Für Aktionen und Saisonangebote ergänzen wir SEO mit [Online-Marketing in Solothurn](local:online-marketing:solothurn).",
          ],
        },
      ],
      faq: [
        {
          q: "Was kostet SEO in Solothurn?",
          a: `Das hängt vom Ausgangspunkt ab. Für Webseiten von Webnova gibt es die laufende Optimierung im Paket Hosting + SEO für ${prices.hostingSeo} pro Monat. Die Einrichtung des Google-Unternehmensprofils kostet ab ${prices.gbpSetup}, die Betreuung ${prices.gbpMonthly} pro Monat. Für bestehende Webseiten anderer Anbieter erhalten Sie nach der kostenlosen Erstberatung eine Offerte. Alle Preise exkl. MWST.`,
        },
        {
          q: "Lohnt sich SEO für ein Restaurant in Solothurn?",
          a: "Ja. Viele Gäste entscheiden über Google Maps, wo sie essen. Ein optimiertes Unternehmensprofil mit guten Fotos und Bewertungen bringt oft direkt mehr Reservationen.",
        },
        {
          q: "Wie lange dauert es, bis SEO-Massnahmen wirken?",
          a: "Beim Unternehmensprofil sehen Sie oft nach wenigen Wochen Veränderungen. Für die Webseite rechnen wir mit mehreren Monaten, bis sich stabile Positionen einstellen.",
        },
        {
          q: "Betreuen Sie auch Firmen aus der Region Solothurn, nicht nur aus der Stadt?",
          a: "Ja, wir arbeiten für Unternehmen aus dem ganzen Kanton Solothurn und berücksichtigen das tatsächliche Einzugsgebiet bei der Optimierung.",
        },
        {
          q: "Hilft ein Google-Profil auch Betrieben ausserhalb der Altstadt?",
          a: "Ja. Für Betriebe in Zuchwil, Bellach, Langendorf oder Biberist gilt dasselbe Prinzip: vollständiges Profil, passende Kategorien, echte Bewertungen und eine Webseite, die das Einzugsgebiet klar nennt.",
        },
      ],
    },
    fr: {
      name: "Soleure",
      slug: "referencement-soleure",
      meta: {
        title: "Référencement Soleure : agence SEO locale",
        description:
          "Référencement à Soleure : SEO local et profil d'entreprise Google pour restaurants, commerces et PME. Premier conseil gratuit avec Webnova.",
      },
      h1: "Référencement à Soleure : gagnez en visibilité sur Google",
      lead:
        "Restaurant de la vieille ville ou prestataire de la région : nous faisons en sorte que l'on vous trouve sur Google lorsqu'on cherche votre offre à Soleure.",
      sections: [
        {
          h2: "Comment on cherche à Soleure",
          paragraphs: [
            "À Soleure, deux publics utilisent Google. Les habitants de la ville et des communes voisines cherchent un artisan, un médecin, une fiduciaire ou un commerce proche. Les visiteurs, venus pour une excursion, les Journées du cinéma ou une promenade le long de l'Aar, cherchent un restaurant, un hôtel ou un café. Presque tous le font depuis leur téléphone.",
            "Le référencement à Soleure consiste donc à toucher ces deux publics. Pour les habitants, il faut des pages de services claires et un solide profil d'entreprise Google. Pour les visiteurs, ce sont les photos, les horaires, les avis et souvent une version française ou anglaise qui comptent. Nous identifions les recherches pertinentes pour votre activité et orientons l'optimisation en conséquence.",
          ],
        },
        {
          h2: "Profil d'entreprise Google et site internet, ensemble",
          paragraphs: [
            "Le profil d'entreprise Google détermine votre présence sur la carte. Nous vérifions catégories, prestations, description, photos et horaires, y compris les horaires spéciaux des jours fériés ou des grands événements. Nous veillons aussi à ce que le nom, l'adresse et le numéro de téléphone soient identiques partout : sur votre site, sur local.ch, search.ch et les autres annuaires.",
            "En parallèle, nous optimisons votre site : titres et descriptions, structure, vitesse, affichage mobile et contenus qui nomment clairement vos prestations et votre localisation. Pour les entreprises dont la clientèle vient de tout le canton, nous rédigeons des contenus utiles sur la zone desservie, plutôt que des pages vides par localité que Google pénalise aujourd'hui.",
          ],
          bullets: [
            "Analyse du site et du profil Google",
            "Recherche de mots-clés pour Soleure et environs",
            "Optimisation des textes, titres et vitesse",
            "Stratégie pour obtenir de vrais avis clients",
          ],
        },
        {
          h2: "Votre agence SEO pour Soleure",
          paragraphs: [
            "Pour photographier votre établissement, vous former à la gestion de votre profil ou vous présenter les résultats, nous passons volontiers chez vous. L'optimisation courante se fait depuis notre bureau, et vous recevez régulièrement un court rapport montrant l'évolution des positions, des visites et des demandes.",
            "Nous commençons par un premier conseil gratuit et une évaluation honnête de ce qui est réaliste dans votre secteur. Vous recevez ensuite une offre sans engagement. Pas de garantie de classement, mais une méthode transparente. Sur demande, nous complétons le référencement naturel par des annonces Google Ads, par exemple pour des offres saisonnières ou des événements.",
          ],
        },
        {
          h2: "Conseils et prestations utiles",
          paragraphs: [
            "Pour les restaurants, hôtels et commerces de Soleure, le bloc carte de Google décide souvent si les visiteurs trouvent le chemin jusqu'à vous. Les étapes principales sont expliquées dans [Référencement local pour PME](guide:lokales-seo-kmu). Avec beaucoup de visiteurs alémaniques et romands, un [site bilingue](guide:zweisprachige-webseite) est un plus.",
            "Si votre site actuel est lent ou mal adapté au mobile, une [refonte de site à Soleure](local:website-redesign:solothurn) apporte généralement plus que des mesures SEO isolées. Pour les actions et offres saisonnières, nous complétons le SEO avec du [marketing digital à Soleure](local:online-marketing:solothurn).",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte le référencement à Soleure ?",
          a: `Cela dépend du point de départ. Pour les sites créés par Webnova, l'optimisation continue est comprise dans la formule Hébergement + SEO à ${prices.hostingSeo} par mois. La mise en place du profil d'entreprise Google coûte dès ${prices.gbpSetup}, son suivi ${prices.gbpMonthly} par mois. Pour un site existant d'un autre prestataire, vous recevez un devis après le premier entretien gratuit. Tous les prix hors TVA.`,
        },
        {
          q: "Le référencement est-il utile pour un restaurant à Soleure ?",
          a: "Oui. De nombreux clients choisissent leur restaurant sur Google Maps. Un profil optimisé, avec de belles photos et de bons avis, se traduit souvent directement par plus de réservations.",
        },
        {
          q: "Combien de temps faut-il pour voir des résultats ?",
          a: "Pour le profil d'entreprise, des changements apparaissent souvent après quelques semaines. Pour le site, il faut généralement plusieurs mois avant d'obtenir des positions stables.",
        },
        {
          q: "Travaillez-vous aussi pour des entreprises de la région de Soleure ?",
          a: "Oui, nous accompagnons des entreprises de tout le canton de Soleure et tenons compte de leur véritable zone de clientèle lors de l'optimisation.",
        },
        {
          q: "Une fiche Google aide-t-elle aussi hors de la vieille ville ?",
          a: "Oui. Pour les entreprises de Zuchwil, Bellach, Langendorf ou Biberist, le principe est le même : fiche complète, catégories adaptées, vrais avis et un site qui nomme clairement la zone desservie.",
        },
      ],
    },
  },
};
