import type { Service } from "../types";
import { chf, extraPagePrice, kmuMaxPages, prices } from "../pricing";

export const websiteKmu: Service = {
  key: "website-kmu",
  group: "web",
  icon: "briefcase",
  related: ["firmenwebsite", "local-seo", "wartung"],
  content: {
    de: {
      slug: "website-fuer-kmu",
      navLabel: "Website für KMU",
      meta: {
        title: `Homepage für KMU erstellen lassen: ab ${prices.starter}`,
        description:
          "Website für Schweizer KMU: klar, schnell, bei Google sichtbar und einfach zu pflegen. Feste Preise pro Paket, ein Ansprechpartner, Deutsch und Französisch.",
      },
      eyebrow: "Website für KMU",
      h1: "Website für KMU: professionell, sichtbar und einfach zu pflegen",
      lead:
        "Wir bauen Websites für kleine und mittlere Unternehmen, die neben dem Tagesgeschäft funktionieren müssen: verständlich, schnell, bei Google auffindbar und so aufgebaut, dass Interessenten Sie kontaktieren.",
      features: [
        {
          title: "Klare Botschaft",
          text: "Besucher verstehen in wenigen Sekunden, was Sie anbieten, für wen und in welcher Region. Ohne Fachjargon und ohne Umwege.",
        },
        {
          title: "Eine Seite pro Leistung",
          text: "Jede wichtige Leistung erhält eine eigene Seite. Das hilft Interessenten bei der Entscheidung und Google bei der Einordnung.",
        },
        {
          title: "Kontakt in einem Klick",
          text: "Telefon, WhatsApp und ein kurzes Anfrageformular sind auf jeder Seite erreichbar, besonders auf dem Smartphone.",
        },
        {
          title: "SEO-Grundlagen inklusive",
          text: "Titel, Beschreibungen, saubere Struktur, strukturierte Daten und schnelle Ladezeiten gehören zum Standard, nicht zu einem Zusatzpaket.",
        },
        {
          title: "Selbst pflegen, ohne Stress",
          text: "Öffnungszeiten, Texte oder News passen Sie selbst an. Oder Sie geben Änderungen einfach an uns weiter.",
        },
        {
          title: "Recht und Datenschutz",
          text: "Impressum, Datenschutzerklärung nach nDSG und datensparsame Formulare sind Teil der Umsetzung.",
        },
      ],
      problemsTitle: "Kennen Sie diese Probleme?",
      problems: [
        {
          title: "Die Website ist da, aber es kommen keine Anfragen",
          text: "Die Seite sieht ordentlich aus, doch Telefon und Postfach bleiben ruhig. Meist fehlen eine klare Botschaft, sichtbare Kontaktwege und Seiten zu den einzelnen Leistungen.",
        },
        {
          title: "Bei Google findet man eher die Konkurrenz",
          text: "Wer nach Ihrer Leistung und Ihrem Ort sucht, landet bei anderen Anbietern. Ihre Website taucht erst auf, wenn man den Firmennamen kennt.",
        },
        {
          title: "Keine Zeit für die Website",
          text: "Im Alltag zählt das Kerngeschäft. Änderungen bleiben liegen, weil das System kompliziert ist oder niemand mehr weiss, wie es funktioniert.",
        },
        {
          title: "Auf dem Handy mühsam",
          text: "Text zu klein, Buttons zu nah beieinander, Ladezeit zu lang. Dabei kommen bei vielen KMU die meisten Besuche vom Smartphone.",
        },
      ],
      benefitsTitle: "Was eine gute KMU-Website für Sie leistet",
      benefits: [
        {
          title: "Mehr passende Anfragen",
          text: "Die Website beantwortet die typischen Fragen Ihrer Kundschaft vorab. Wer sich meldet, weiss bereits, was Sie anbieten, und passt besser zu Ihnen.",
        },
        {
          title: "Weniger Aufwand am Telefon",
          text: "Öffnungszeiten, Einzugsgebiet, Ablauf und häufige Fragen stehen klar auf der Website. Das spart Ihnen und Ihrem Team Zeit.",
        },
        {
          title: "Vertrauen auf den ersten Blick",
          text: "Ein moderner, ruhiger Auftritt mit echten Fotos und klaren Aussagen wirkt seriös. Gerade bei Dienstleistungen entscheidet das oft über die Kontaktaufnahme.",
        },
        {
          title: "Ein Ansprechpartner statt vieler Schnittstellen",
          text: "Konzept, Design, Technik, SEO und Betreuung kommen aus einer Hand. Sie müssen nicht zwischen Grafiker, Programmierer und Hoster vermitteln.",
        },
      ],
      process: [
        {
          title: "Erstgespräch",
          text: "Wir klären Ziele, Zielgruppe, Leistungen und Region. Das Gespräch ist kostenlos und unverbindlich, vor Ort oder per Video.",
        },
        {
          title: "Konzept und Offerte",
          text: "Sie erhalten eine Seitenstruktur, einen Zeitplan und eine transparente Offerte. Erst nach Ihrer Zusage geht es los.",
        },
        {
          title: "Design und Inhalte",
          text: "Wir gestalten den Auftritt passend zu Ihrer Marke und bringen die Texte in eine Form, die für Menschen und Suchmaschinen funktioniert.",
        },
        {
          title: "Umsetzung und Tests",
          text: "Die Website wird technisch umgesetzt, auf Smartphone, Tablet und Desktop geprüft und für Google vorbereitet.",
        },
        {
          title: "Launch und Betreuung",
          text: "Nach der Aufschaltung zeigen wir Ihnen, wie Sie Inhalte ändern. Auf Wunsch übernehmen wir Updates, Backups und kleine Anpassungen.",
        },
      ],
      fit: {
        yes: [
          "Sie führen ein KMU, einen Handwerksbetrieb, eine Praxis oder einen Dienstleistungsbetrieb und möchten online mehr Anfragen erhalten.",
          "Sie wünschen einen festen Ansprechpartner, der Ihr Projekt vom Erstgespräch bis nach dem Launch begleitet.",
          "Sie möchten eine Website, die Ihnen gehört, ohne Abhängigkeit von einem geschlossenen Baukasten.",
          "Sie sind bereit, Ihr Fachwissen in die Inhalte einzubringen. Den Rest strukturieren und formulieren wir mit Ihnen.",
        ],
        no: [
          "Sie suchen die günstigste Vorlage und möchten alles selbst aufbauen. Dafür sind Baukastensysteme oft die bessere Wahl.",
          "Sie erwarten eine Ranking-Garantie bei Google. Eine solche gibt es bei seriöser Arbeit nicht.",
          "Sie brauchen ein grosses Konzernportal mit vielen Abteilungen, Schnittstellen und Freigabestufen.",
        ],
      },
      sections: [
        {
          h2: "Warum KMU eine andere Website brauchen als Konzerne",
          paragraphs: [
            "Ein kleines oder mittleres Unternehmen hat selten eine eigene Marketingabteilung. Die Website muss deshalb ohne ständige Betreuung funktionieren und trotzdem aktuell wirken. Sie soll die wichtigsten Fragen beantworten, Vertrauen aufbauen und Interessenten zu einem Anruf, einer Nachricht oder einer Anfrage führen. Für Imagefilme, verschachtelte Menüs oder Effekte ohne Zweck ist in diesem Alltag wenig Platz.",
            "Ebenso wichtig ist die Region. Viele KMU arbeiten in einem klaren Einzugsgebiet, oft auch zweisprachig. Eine Website für KMU zeigt deshalb deutlich, wo Sie tätig sind, in welchen Sprachen Sie beraten und wie man Sie am schnellsten erreicht. Diese Angaben sind nicht nur für Menschen wichtig, sondern auch für Google und zunehmend für KI-Suchen, die Unternehmen anhand klarer Fakten einordnen.",
            "Schliesslich zählt die Pflege. Wenn das Ändern von Öffnungszeiten oder eines Teamfotos eine halbe Stunde dauert, passiert es nicht. Wir bauen Websites so, dass alltägliche Anpassungen einfach sind und grössere Änderungen sauber geplant werden können. Ob dafür ein Homepage-Baukasten genügt oder eine Agentur die bessere Wahl ist, zeigt der Vergleich [Homepage-Baukasten oder Webagentur](guide:baukasten-oder-agentur).",
          ],
        },
        {
          h2: "Was in Ihrer KMU-Website enthalten ist",
          paragraphs: [
            "Jedes Projekt beginnt mit Ihren Zielen. Trotzdem gibt es Bausteine, die sich bei fast allen KMU bewähren. Wir legen sie gemeinsam fest und passen Umfang und Tiefe an Ihr Angebot an. Was eine gute Startseite, Leistungsseiten und die rechtlichen Seiten im Detail brauchen, lesen Sie auch im Ratgeber [Was eine KMU-Webseite wirklich braucht](guide:kmu-webseite-checkliste).",
          ],
          bullets: [
            "Startseite mit klarer Botschaft, Leistungsübersicht und Kontaktmöglichkeiten",
            "Eigene Seiten für Ihre wichtigsten Leistungen, mit typischen Fragen und Antworten",
            "Über-uns-Seite mit echten Personen und Fotos",
            "Kontaktseite mit Adresse, Karte, Öffnungszeiten und Formular",
            "Impressum und Datenschutzerklärung nach Schweizer Recht",
            "Technisches SEO: Titel, Beschreibungen, strukturierte Daten, Sitemap und schnelle Ladezeiten",
            "Anbindung an Google Search Console und, wenn gewünscht, datensparsame Statistik",
            "Auf Wunsch zweisprachig auf Deutsch und Französisch mit eigenen URLs pro Sprache",
          ],
        },
        {
          h2: "Gefunden werden: lokal, auf Google und in KI-Suchen",
          paragraphs: [
            "Eine schöne Website ohne Besucher nützt wenig. Darum planen wir die Sichtbarkeit von Anfang an mit. Jede Leistungsseite erhält einen Titel und eine Beschreibung, die zu den Suchbegriffen Ihrer Kundschaft passen. Strukturierte Daten helfen Google, Firmenname, Adresse, Öffnungszeiten und häufige Fragen korrekt zu erkennen.",
            "Für Betriebe mit regionaler Kundschaft ist zudem das Google-Unternehmensprofil entscheidend. Wie Sie Profil, Verzeichniseinträge und Bewertungen zusammenbringen, zeigen wir auf der Seite [Local SEO](service:local-seo). Wer zusätzlich in Antworten von ChatGPT, Perplexity oder den Google AI Overviews auftauchen möchte, findet die Grundlagen unter [Sichtbarkeit in KI-Suchen](service:ki-sichtbarkeit). Für die laufende Optimierung bieten wir [Suchmaschinenoptimierung](service:seo) als eigene Leistung an.",
          ],
        },
        {
          h2: "Ihre Website gehört Ihnen",
          paragraphs: [
            "Viele KMU merken erst beim Wechsel des Anbieters, dass Domain, Inhalte oder Zugänge nicht auf sie laufen. Bei uns ist das von Anfang an geklärt: Die Domain läuft auf Ihr Unternehmen, Sie erhalten die Zugänge zu den wichtigen Diensten, und die Inhalte gehören Ihnen. Bevor das Projekt startet, erhalten Sie eine klare Offerte ohne versteckte Kosten.",
            "Nach dem Launch können Sie selbst weiterarbeiten oder die Betreuung an uns übergeben. Mit einem [Wartungsvertrag](service:wartung) kümmern wir uns um Updates, Backups und Sicherheit, damit Sie sich auf Ihr Geschäft konzentrieren können. Bevor Sie sich für eine Agentur entscheiden, lohnt sich ein Blick in unseren Ratgeber [Webagentur wählen](guide:webagentur-waehlen).",
          ],
        },
        {
          h2: "Neubau oder Überarbeitung?",
          paragraphs: [
            "Sie haben bereits eine Website und sind unsicher, ob sich ein Neubau lohnt? Dann starten Sie mit unserem [kostenlosen Website-Check](page:website-check). Wir sehen uns Ihre Seite an und sagen Ihnen ehrlich, ob eine Überarbeitung reicht oder ein [Relaunch](service:website-redesign) sinnvoller ist.",
          ],
        },
      ],
      faq: [
        {
          q: "Was kostet eine Website für KMU?",
          a: `Unser Paket KMU mit bis zu 5 Seiten (jede weitere ${chf(extraPagePrice)}, bis ${kmuMaxPages} Seiten), eigenem Design, Kontaktformular, Online-Terminen, Google-Grundlagen und eingerichtetem Google-Unternehmensprofil kostet einmalig ab ${prices.kmu}. Für einen Onepager gibt es Starter ab ${prices.starter}, für bis zu 10 Seiten Professional ab ${prices.professional}, Onlineshops und grössere Projekte ab ${prices.shop}. Hosting gibt es ab ${prices.hosting} pro Monat, monatlich kündbar. Welche Faktoren den Preis bestimmen, erklärt unser Ratgeber «Was kostet eine Webseite?».`,
        },
        {
          q: "Wie lange dauert es, bis die Website online ist?",
          a: "Die Dauer hängt vor allem vom Umfang und davon ab, wie schnell Texte und Bilder bereitstehen. Einen realistischen Zeitplan legen wir im Erstgespräch gemeinsam fest.",
        },
        {
          q: "Brauche ich als kleines Unternehmen überhaupt eine eigene Website?",
          a: "Ein Google-Profil und Social Media sind wichtig, gehören Ihnen aber nicht und bieten wenig Platz für Ihre Leistungen. Eine eigene Website ist der Ort, an dem Sie alles Wichtige selbst bestimmen und den Google, Verzeichnisse und KI-Suchen als Quelle verwenden.",
        },
        {
          q: "Kann ich die Website später selbst bearbeiten?",
          a: "Ja. Alltägliche Inhalte wie Texte, Bilder oder Öffnungszeiten können Sie selbst anpassen. Bei der Übergabe zeigen wir Ihnen, wie das geht. Grössere Erweiterungen planen wir gerne mit Ihnen.",
        },
        {
          q: "Erstellen Sie auch die Texte?",
          a: "Sie bringen Ihr Fachwissen ein, wir strukturieren und formulieren die Inhalte so, dass sie verständlich sind und bei Google gefunden werden. Auf Wunsch schreiben wir die Texte auf Basis eines Gesprächs.",
        },
        {
          q: "Ist die Website auch auf Französisch möglich?",
          a: "Ja. Wir arbeiten auf Deutsch und Französisch und setzen zweisprachige Websites mit eigenen URLs pro Sprache um, damit beide Versionen bei Google gefunden werden.",
        },
        {
          q: "Wem gehört die Website nach dem Projekt?",
          a: "Ihnen. Die Domain läuft auf Ihr Unternehmen, Sie erhalten die nötigen Zugänge, und die Inhalte gehören Ihnen. Sie bleiben frei, mit wem Sie weiterarbeiten.",
        },
        {
          q: "Ist SEO in der Website enthalten?",
          a: "Die technischen SEO-Grundlagen sind bei uns Standard: saubere Struktur, Titel, Beschreibungen, strukturierte Daten, Sitemap und schnelle Ladezeiten. Laufende Optimierung und lokales SEO bieten wir zusätzlich an.",
        },
        {
          q: "Was unterscheidet eine Webagentur von einem Baukasten?",
          a: "Mit einem Baukasten bauen Sie selbst, meist mit Vorlagen und Einschränkungen bei Technik und SEO. Eine Webagentur, Website-Agentur oder Webdesign-Agentur übernimmt Konzept, Design, Technik und Sichtbarkeit und begleitet Sie auch nach dem Launch.",
        },
        {
          q: "Arbeiten Sie nur in einer bestimmten Region?",
          a: "Nein. Wir betreuen KMU in der ganzen Schweiz. Besprechungen finden vor Ort oder per Video statt, auf Deutsch oder Französisch.",
        },
      ],
      ctaTitle: "Ihre KMU-Website besprechen",
      ctaText:
        "Erzählen Sie uns kurz von Ihrem Unternehmen. Wir melden uns innert eines Arbeitstages für ein kostenloses Erstgespräch.",
    },
    fr: {
      slug: "site-internet-pme",
      navLabel: "Site pour PME",
      meta: {
        title: "Site internet pour PME : clair et visible",
        description:
          "Site internet pour PME suisses : clair, rapide, visible sur Google, simple à gérer. Un seul interlocuteur, en français et en allemand. Demandez conseil.",
      },
      eyebrow: "Site internet pour PME",
      h1: "Site internet pour PME : professionnel, visible et simple à gérer",
      lead:
        "Nous créons des sites pour les petites et moyennes entreprises qui doivent fonctionner à côté du quotidien : compréhensibles, rapides, trouvables sur Google et pensés pour que les visiteurs vous contactent.",
      features: [
        {
          title: "Un message clair",
          text: "Les visiteurs comprennent en quelques secondes ce que vous proposez, pour qui et dans quelle région. Sans jargon ni détour.",
        },
        {
          title: "Une page par prestation",
          text: "Chaque prestation importante a sa propre page. Cela aide les prospects à se décider et Google à vous classer.",
        },
        {
          title: "Contact en un clic",
          text: "Téléphone, WhatsApp et un court formulaire sont accessibles sur chaque page, surtout sur smartphone.",
        },
        {
          title: "Bases SEO incluses",
          text: "Titres, descriptions, structure propre, données structurées et chargement rapide font partie du standard, pas d'une option.",
        },
        {
          title: "Facile à mettre à jour",
          text: "Horaires, textes ou actualités : vous les modifiez vous-même. Ou vous nous transmettez simplement vos changements.",
        },
        {
          title: "Droit et protection des données",
          text: "Mentions légales, déclaration de confidentialité selon la nLPD et formulaires sobres en données font partie du projet.",
        },
      ],
      problemsTitle: "Vous reconnaissez-vous ?",
      problems: [
        {
          title: "Le site existe, mais les demandes n'arrivent pas",
          text: "Le site a l'air correct, pourtant le téléphone reste silencieux. Il manque souvent un message clair, des contacts visibles et des pages par prestation.",
        },
        {
          title: "Sur Google, on trouve plutôt la concurrence",
          text: "Qui cherche votre prestation et votre localité tombe sur d'autres entreprises. Votre site n'apparaît que si l'on connaît déjà votre nom.",
        },
        {
          title: "Pas le temps pour le site",
          text: "Au quotidien, c'est le métier qui compte. Les modifications attendent, parce que le système est compliqué ou que plus personne ne sait comment il fonctionne.",
        },
        {
          title: "Pénible sur mobile",
          text: "Texte trop petit, boutons trop serrés, chargement trop long. Or, pour beaucoup de PME, la majorité des visites viennent du smartphone.",
        },
      ],
      benefitsTitle: "Ce qu'un bon site de PME vous apporte",
      benefits: [
        {
          title: "Des demandes plus pertinentes",
          text: "Le site répond d'avance aux questions de vos clients. Ceux qui vous contactent savent déjà ce que vous proposez.",
        },
        {
          title: "Moins de temps au téléphone",
          text: "Horaires, zone desservie, déroulement et questions fréquentes sont clairement indiqués. Vous et votre équipe gagnez du temps.",
        },
        {
          title: "La confiance au premier regard",
          text: "Une présentation moderne et calme, avec de vraies photos et des messages clairs, inspire le sérieux. Pour un prestataire, c'est souvent décisif.",
        },
        {
          title: "Un seul interlocuteur",
          text: "Concept, design, technique, SEO et suivi sont réunis chez un seul prestataire. Vous n'avez pas à coordonner graphiste, développeur et hébergeur.",
        },
      ],
      process: [
        {
          title: "Premier entretien",
          text: "Nous clarifions objectifs, public cible, prestations et région. L'entretien est gratuit et sans engagement, sur place ou en visio.",
        },
        {
          title: "Concept et devis",
          text: "Vous recevez une structure de pages, un calendrier et un devis transparent. Nous commençons seulement après votre accord.",
        },
        {
          title: "Design et contenus",
          text: "Nous concevons une présentation fidèle à votre marque et donnons à vos textes une forme qui fonctionne pour les visiteurs et les moteurs de recherche.",
        },
        {
          title: "Réalisation et tests",
          text: "Le site est développé, testé sur smartphone, tablette et ordinateur, puis préparé pour Google.",
        },
        {
          title: "Mise en ligne et suivi",
          text: "Après la mise en ligne, nous vous montrons comment modifier vos contenus. Sur demande, nous gérons mises à jour, sauvegardes et petites adaptations.",
        },
      ],
      fit: {
        yes: [
          "Vous dirigez une PME, une entreprise artisanale, un cabinet ou une société de services et voulez plus de demandes en ligne.",
          "Vous souhaitez un interlocuteur fixe, du premier entretien jusqu'après la mise en ligne.",
          "Vous voulez un site qui vous appartient, sans dépendre d'un constructeur fermé.",
          "Vous êtes prêt à partager votre savoir-faire. Nous structurons et rédigeons le reste avec vous.",
        ],
        no: [
          "Vous cherchez le modèle le moins cher et voulez tout construire vous-même. Un constructeur de sites est alors souvent plus adapté.",
          "Vous attendez une garantie de classement sur Google. Un travail sérieux ne peut pas en donner.",
          "Vous avez besoin d'un grand portail d'entreprise avec de nombreux services, interfaces et niveaux de validation.",
        ],
      },
      sections: [
        {
          h2: "Pourquoi une PME a besoin d'un autre site qu'une grande entreprise",
          paragraphs: [
            "Une petite ou moyenne entreprise a rarement un service marketing. Le site doit donc fonctionner sans suivi permanent tout en restant actuel. Il répond aux questions principales, inspire confiance et mène les visiteurs vers un appel, un message ou une demande. Dans ce quotidien, il y a peu de place pour des menus imbriqués ou des effets sans but.",
            "La région compte tout autant. Beaucoup de PME travaillent dans une zone bien définie, souvent dans deux langues. Un site de PME indique clairement où vous intervenez, dans quelles langues vous conseillez et comment vous joindre rapidement. Ces informations servent aux visiteurs, mais aussi à Google et de plus en plus aux recherches par IA, qui classent les entreprises à partir de faits clairs.",
            "Enfin, la mise à jour. Si changer des horaires ou une photo d'équipe prend une demi-heure, cela ne se fait pas. Nous construisons des sites où les modifications courantes sont simples et où les évolutions plus importantes se planifient proprement. Un créateur de site suffit-il, ou une agence est-elle le meilleur choix ? Le comparatif [Créateur de site ou agence web](guide:baukasten-oder-agentur) vous aide à décider.",
          ],
        },
        {
          h2: "Ce que comprend votre site de PME",
          paragraphs: [
            "Chaque projet part de vos objectifs. Certains éléments ont toutefois fait leurs preuves pour presque toutes les PME. Nous les définissons ensemble et adaptons l'ampleur à votre offre. Notre guide [Ce dont un site de PME a vraiment besoin](guide:kmu-webseite-checkliste) détaille la page d'accueil, les pages de prestations et les pages juridiques.",
          ],
          bullets: [
            "Page d'accueil avec un message clair, un aperçu des prestations et les contacts",
            "Une page par prestation importante, avec les questions fréquentes",
            "Page « À propos » avec de vraies personnes et de vraies photos",
            "Page de contact avec adresse, carte, horaires et formulaire",
            "Mentions légales et déclaration de confidentialité selon le droit suisse",
            "SEO technique : titres, descriptions, données structurées, sitemap et chargement rapide",
            "Connexion à Google Search Console et, si souhaité, statistiques sobres en données",
            "Sur demande, site bilingue français-allemand avec des URL propres à chaque langue",
          ],
        },
        {
          h2: "Être trouvé : localement, sur Google et dans les recherches IA",
          paragraphs: [
            "Un beau site sans visiteurs sert peu. Nous planifions donc la visibilité dès le départ. Chaque page de prestation reçoit un titre et une description adaptés aux recherches de vos clients. Les données structurées aident Google à reconnaître correctement nom, adresse, horaires et questions fréquentes.",
            "Pour une clientèle régionale, la fiche Google Business Profile est déterminante. Nous expliquons comment combiner fiche, annuaires et avis sur la page [Référencement local](service:local-seo). Pour apparaître aussi dans les réponses de ChatGPT, Perplexity ou des aperçus IA de Google, consultez [Visibilité dans les recherches IA](service:ki-sichtbarkeit). L'optimisation continue est proposée dans notre offre [SEO](service:seo).",
          ],
        },
        {
          h2: "Votre site vous appartient",
          paragraphs: [
            "Beaucoup de PME découvrent au moment de changer de prestataire que le domaine, les contenus ou les accès ne sont pas à leur nom. Chez nous, c'est clair dès le départ : le domaine est enregistré au nom de votre entreprise, vous recevez les accès aux services importants et les contenus vous appartiennent. Avant le début du projet, vous recevez un devis clair, sans coûts cachés.",
            "Après la mise en ligne, vous pouvez continuer seul ou nous confier le suivi. Avec un [contrat de maintenance](service:wartung), nous gérons mises à jour, sauvegardes et sécurité. Avant de choisir une agence, notre guide [Choisir une agence web](guide:webagentur-waehlen) vous aide à comparer.",
          ],
        },
        {
          h2: "Nouveau site ou refonte ?",
          paragraphs: [
            "Vous avez déjà un site et doutez qu'un nouveau site en vaille la peine ? Commencez par notre [analyse de site gratuite](page:website-check). Nous examinons votre site et vous disons franchement si une amélioration suffit ou si une [refonte](service:website-redesign) est plus judicieuse.",
          ],
        },
      ],
      faq: [
        {
          q: "Combien coûte un site internet pour PME ?",
          a: `Notre formule PME, avec jusqu'à 5 pages (chaque page supplémentaire ${chf(extraPagePrice)}, jusqu'à ${kmuMaxPages} pages), un design propre, un formulaire de contact, les rendez-vous en ligne, les bases Google et la fiche Google Business Profile créée, coûte à partir de ${prices.kmu} en paiement unique. Pour un site d'une page, Starter coûte à partir de ${prices.starter}, pour jusqu'à 10 pages Professional coûte à partir de ${prices.professional}, les boutiques en ligne et les projets plus grands commencent à ${prices.shop}. L'hébergement commence à ${prices.hosting} par mois, résiliable chaque mois. Notre guide « Combien coûte un site internet ? » explique les facteurs de coût.`,
        },
        {
          q: "Combien de temps faut-il pour mettre le site en ligne ?",
          a: "La durée dépend surtout de l'ampleur et de la disponibilité des textes et des images. Nous fixons ensemble un calendrier réaliste lors du premier entretien.",
        },
        {
          q: "Une petite entreprise a-t-elle vraiment besoin d'un site ?",
          a: "Une fiche Google et les réseaux sociaux sont importants, mais ne vous appartiennent pas et offrent peu de place pour vos prestations. Votre propre site est l'endroit que vous maîtrisez et que Google, les annuaires et les recherches IA utilisent comme source.",
        },
        {
          q: "Puis-je modifier le site moi-même ?",
          a: "Oui. Vous pouvez adapter vous-même textes, images ou horaires. Nous vous montrons comment lors de la remise. Les évolutions plus importantes, nous les planifions volontiers avec vous.",
        },
        {
          q: "Rédigez-vous aussi les textes ?",
          a: "Vous apportez votre savoir-faire, nous structurons et rédigeons les contenus pour qu'ils soient compréhensibles et trouvés sur Google. Sur demande, nous écrivons les textes à partir d'un entretien.",
        },
        {
          q: "Le site peut-il être en français et en allemand ?",
          a: "Oui. Nous travaillons en français et en allemand et réalisons des sites bilingues avec des URL propres à chaque langue, pour que les deux versions soient trouvées.",
        },
        {
          q: "À qui appartient le site après le projet ?",
          a: "À vous. Le domaine est à votre nom, vous recevez les accès nécessaires et les contenus vous appartiennent. Vous restez libre de choisir avec qui vous continuez.",
        },
        {
          q: "Le SEO est-il compris ?",
          a: "Les bases du SEO technique sont standard chez nous : structure propre, titres, descriptions, données structurées, sitemap et chargement rapide. L'optimisation continue et le référencement local sont proposés en plus.",
        },
        {
          q: "Quelle différence entre une agence web et un constructeur de sites ?",
          a: "Avec un constructeur, vous construisez vous-même, avec des modèles et des limites techniques et SEO. Une agence web prend en charge concept, design, technique et visibilité et vous accompagne après la mise en ligne.",
        },
        {
          q: "Travaillez-vous seulement dans une région ?",
          a: "Non. Nous accompagnons des PME dans toute la Suisse. Les rendez-vous ont lieu sur place ou en visio, en français ou en allemand.",
        },
      ],
      ctaTitle: "Parlons de votre site de PME",
      ctaText:
        "Présentez-nous brièvement votre entreprise. Nous vous répondons dans un délai d'un jour ouvrable pour un premier entretien gratuit.",
    },
  },
};
