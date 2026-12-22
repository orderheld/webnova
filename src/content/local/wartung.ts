import type { LocalService } from "../types";
import { prices } from "../pricing";

export const wartungLocal: LocalService[] = [
  // ---------------------------------------------------------------- Grenchen
  {
    service: "wartung",
    city: "grenchen",
    content: {
      de: {
        name: "Grenchen",
        slug: "website-wartung-grenchen",
        meta: {
          title: "Website Wartung Grenchen: Betreuung vor Ort",
          description:
            "Website Wartung in Grenchen: Updates, Backups, Sicherheit und Hosting von Ihrer lokalen Agentur an der Bettlachstrasse. Kostenlose Erstberatung anfragen.",
        },
        h1: "Website-Wartung in Grenchen: sicher, aktuell und betreut vom Nachbarn",
        lead:
          "Unser Büro liegt an der Bettlachstrasse 45 in Grenchen, Ihre Website wird also von einem Ansprechpartner betreut, den Sie persönlich kennen und direkt erreichen. Wir halten Technik, Inhalte und Sicherheit auf Stand, damit Sie sich um Ihren Betrieb kümmern können.",
        sections: [
          {
            h2: "Warum Grenchner Betriebe ihre Website pflegen sollten",
            paragraphs: [
              "In der Uhrenstadt hängen viele Firmen an Kunden, die weit weg sitzen. Zulieferer der Uhren- und Präzisionsindustrie, Maschinenbauer und Medizinaltechnik-Betriebe werden von Einkäufern aus dem In- und Ausland zuerst online geprüft. Eine Website mit Sicherheitswarnung im Browser, defekten Produktblättern oder einem Kontaktformular, das still nichts mehr versendet, kostet Vertrauen, bevor jemand zum Telefon greift. Gerade bei technischen Firmen fällt so ein Fehler oft erst nach Wochen auf.",
              "Für Läden, Restaurants und Handwerker in Grenchen zählt dagegen die Aktualität. Wer am Bahnhof Süd oder auf dem Weg zum Velodrome auf dem Smartphone nach Öffnungszeiten sucht, verlässt sich auf das, was dort steht. Veraltete Angaben, eine langsame Seite oder ein abgelaufenes SSL-Zertifikat schicken Kundschaft zur Konkurrenz. Regelmässige Wartung verhindert, dass Ihr Auftritt unbemerkt altert, während Ihr Geschäft sich weiterentwickelt.",
            ],
            bullets: [
              "Kontaktformulare und Offertanfragen, die zuverlässig ankommen",
              "Aktuelle Produktunterlagen und Datenblätter zum Download",
              "Stellenangebote, die rasch online und wieder offline sind",
              "Gültiges SSL-Zertifikat ohne Warnmeldung im Browser",
            ],
          },
          {
            h2: "Was unsere Website-Betreuung in Grenchen umfasst",
            paragraphs: [
              "Wir spielen Updates für System, Plugins und Komponenten ein, prüfen danach die wichtigsten Seiten und Formulare und erstellen regelmässig Backups. Dazu gehören die Überwachung der Erreichbarkeit, das SSL-Zertifikat und die Kontrolle der Datenschutzangaben nach nDSG. Für einen Industriebetrieb mit Produktkatalog sieht der Aufwand anders aus als für ein Coiffeurgeschäft mit Onlinebuchung, deshalb stimmen wir den Umfang auf Ihre Website ab.",
              "Neben der Technik übernehmen wir kleine inhaltliche Anpassungen: eine neue Stelle in der Produktion, geänderte Feiertagsöffnungszeiten, ein aktualisiertes Zertifikat oder Fotos einer neuen Maschine. Sie senden uns Ihre Wünsche per E-Mail oder Telefon, wir setzen sie um. Auf Wunsch kümmern wir uns auch um Hosting, Domain und E-Mail-Konten, sodass Sie für alles rund um Ihre Website eine einzige Anlaufstelle in Grenchen haben.",
            ],
          },
          {
            h2: "Kurze Wege: so arbeiten wir mit Ihnen zusammen",
            paragraphs: [
              "Am Anfang steht ein kostenloses Erstgespräch, bei Ihnen im Betrieb oder bei uns an der Bettlachstrasse. Wir schauen uns Ihre Website gemeinsam an, auch wenn sie von einer anderen Agentur stammt, und prüfen den technischen Zustand. Danach wissen Sie, welche Massnahmen sofort nötig sind und was warten kann. Erst dann erhalten Sie eine Offerte und entscheiden in Ruhe.",
              "Weil wir in Grenchen sitzen, kommen wir auch zu Betrieben in den umliegenden Gemeinden gerne vorbei, etwa wenn ein Mitarbeiter eine Einführung ins Content-Management braucht oder neue Fotos entstehen sollen. Im Alltag läuft die Betreuung unkompliziert per Telefon und E-Mail. Sie haben eine feste Ansprechperson, die Ihre Website kennt und nicht bei jeder Anfrage von vorne beginnen muss.",
            ],
          },
        ],
        faq: [
          {
            q: "Kommen Sie für die Wartung auch bei uns in Grenchen vorbei?",
            a: "Ja. Die technische Wartung erledigen wir aus der Ferne, für Besprechungen, Schulungen oder Fotos kommen wir aber gerne zu Ihnen in den Betrieb.",
          },
          {
            q: "Unsere Website wurde von einer anderen Agentur erstellt. Können Sie sie trotzdem betreuen?",
            a: "In den meisten Fällen ja. Wir prüfen zuerst Zugänge, System und Hosting und zeigen Ihnen, ob eine direkte Übernahme möglich ist oder ob vorher Anpassungen nötig sind.",
          },
          {
            q: "Können Sie auch die französische oder englische Version unserer Grenchner Firmenwebsite pflegen?",
            a: "Ja. Viele Grenchner Betriebe haben Kunden in der Romandie oder im Ausland. Wir pflegen alle Sprachversionen und achten darauf, dass Änderungen in jeder Sprache ankommen.",
          },
          {
            q: "Was kostet die Website-Wartung?",
            a: `Für Webseiten von Webnova gibt es Hosting ab ${prices.hosting} pro Monat, monatlich kündbar, mit laufenden kleinen Änderungen für ${prices.rundum}. Für Webseiten anderer Anbieter hängt der Preis vom System, der Grösse und dem gewünschten Umfang ab. Sie erhalten nach dem kostenlosen Erstgespräch eine klare Offerte.`,
          },
        ],
      },
      fr: {
        name: "Granges",
        slug: "maintenance-site-internet-granges",
        meta: {
          title: "Maintenance site internet Granges",
          description:
            "Maintenance de site internet à Granges : mises à jour, sauvegardes, sécurité et hébergement par une agence locale. Demandez votre premier conseil gratuit.",
        },
        h1: "Maintenance de site internet à Granges : un partenaire tout proche",
        lead:
          "Notre bureau se trouve à la Bettlachstrasse 45, à Granges : votre site est suivi par un interlocuteur que vous connaissez et joignez directement. Nous veillons à la technique, à la sécurité et aux contenus pour que vous restiez concentré sur votre activité.",
        sections: [
          {
            h2: "Pourquoi un site bien entretenu compte à Granges",
            paragraphs: [
              "La cité horlogère vit en grande partie de clients éloignés. Sous-traitants de l'horlogerie, mécanique de précision, medtech : avant de passer commande, les acheteurs suisses et étrangers consultent votre site. Un avertissement de sécurité dans le navigateur, une fiche technique introuvable ou un formulaire qui n'envoie plus rien suffisent à semer le doute. Et dans une entreprise technique, ce genre de panne passe souvent inaperçu pendant des semaines.",
              "Pour les commerces, artisans et restaurants de Granges, l'enjeu est plutôt la fiabilité des informations au quotidien. Les gens vérifient un horaire ou un menu sur leur téléphone, en passant à la gare ou près du Vélodrome. Des données dépassées, une page lente ou un certificat SSL expiré les envoient ailleurs. Un entretien régulier évite que votre site vieillisse en silence alors que votre entreprise, elle, avance.",
            ],
            bullets: [
              "Formulaires de contact et demandes d'offre qui arrivent vraiment",
              "Fiches produits et documents techniques à jour",
              "Offres d'emploi publiées et retirées rapidement",
              "Certificat SSL valide, sans alerte dans le navigateur",
            ],
          },
          {
            h2: "Ce que comprend notre maintenance",
            paragraphs: [
              "Nous installons les mises à jour du système, des extensions et des composants, puis contrôlons les pages et formulaires essentiels. Nous effectuons des sauvegardes régulières, surveillons la disponibilité du site, gérons le certificat SSL et vérifions vos mentions de protection des données selon la nLPD. Un fabricant avec catalogue n'a pas les mêmes besoins qu'un salon de coiffure avec réservation en ligne : nous adaptons donc le périmètre à votre site.",
              "Au-delà de la technique, nous prenons en charge les petites modifications de contenu : un nouveau poste en production, des horaires de fêtes, une certification renouvelée ou les photos d'une nouvelle machine. Il suffit de nous écrire ou de nous appeler. Si vous le souhaitez, nous gérons aussi l'hébergement, le nom de domaine et les adresses e-mail. Vous avez ainsi un seul interlocuteur à Granges pour tout ce qui touche à votre site.",
            ],
          },
          {
            h2: "Une collaboration de proximité",
            paragraphs: [
              "Tout commence par un premier entretien gratuit, chez vous ou dans nos locaux de la Bettlachstrasse. Nous examinons ensemble votre site, même s'il a été réalisé par une autre agence, et faisons le point sur son état technique. Vous savez ensuite ce qui est urgent et ce qui peut attendre. Ce n'est qu'après que vous recevez une offre, et vous décidez sans pression.",
              "Installés à Granges, nous venons volontiers chez vous, en ville comme dans les communes voisines, par exemple pour former un collaborateur à la gestion des contenus ou réaliser de nouvelles photos. Au quotidien, tout se règle simplement par téléphone ou par e-mail. Vous avez un interlocuteur attitré qui connaît votre site et n'a pas besoin de tout reprendre depuis le début à chaque demande.",
            ],
          },
        ],
        faq: [
          {
            q: "Vous déplacez-vous dans notre entreprise à Granges ?",
            a: "Oui. La maintenance technique se fait à distance, mais pour un entretien, une formation ou des photos, nous venons volontiers chez vous.",
          },
          {
            q: "Notre site a été créé par une autre agence. Pouvez-vous en assurer la maintenance ?",
            a: "Dans la plupart des cas, oui. Nous vérifions d'abord les accès, le système et l'hébergement, puis vous indiquons si une reprise directe est possible ou si des adaptations sont nécessaires.",
          },
          {
            q: "Combien de temps faut-il pour reprendre un site existant ?",
            a: "Cela dépend de l'état du site et de l'hébergement. Après l'analyse technique, nous vous communiquons un calendrier clair, y compris pour un éventuel transfert de domaine ou d'e-mails.",
          },
          {
            q: "Quel est le coût de la maintenance d'un site à Granges ?",
            a: `Pour les sites créés par Webnova, l'hébergement commence à ${prices.hosting} par mois, résiliable chaque mois, et coûte ${prices.rundum} avec les petites modifications courantes. Pour les sites d'autres prestataires, le prix dépend du système, de la taille du site et des prestations souhaitées : vous recevez une offre claire après un premier entretien gratuit.`,
          },
        ],
      },
    },
  },
  // ---------------------------------------------------------------- Biel
  {
    service: "wartung",
    city: "biel",
    content: {
      de: {
        name: "Biel",
        slug: "website-wartung-biel",
        meta: {
          title: "Website Wartung Biel: zweisprachig betreut",
          description:
            "Website Wartung in Biel: Updates, Backups und Sicherheit für Ihre zweisprachige Website, persönlich betreut. Jetzt kostenlose Erstberatung anfragen.",
        },
        h1: "Website-Wartung in Biel: beide Sprachversionen zuverlässig gepflegt",
        lead:
          "In Biel muss eine Website auf Deutsch und Französisch funktionieren, und zwar nicht nur am Tag der Lancierung. Wir betreuen Bieler Websites technisch und inhaltlich in beiden Sprachen.",
        sections: [
          {
            h2: "Zweisprachige Websites brauchen doppelte Sorgfalt",
            paragraphs: [
              "In der grössten zweisprachigen Stadt der Schweiz haben viele Firmen zwei Websites in einer. Mit der Zeit driften die Sprachversionen oft auseinander: Die deutsche Seite zeigt die neuen Öffnungszeiten, die französische noch die alten. Ein Produkt ist nur in einer Sprache beschrieben, oder der Sprachwechsel führt auf eine Fehlerseite. Kundinnen aus dem Berner Jura oder aus Neuenburg merken das sofort, und Google bewertet solche Lücken ebenfalls.",
              "Hinzu kommt die Technik hinter der Mehrsprachigkeit. Übersetzungs-Plugins, Sprachweichen und die Angaben, mit denen Suchmaschinen die richtige Version anzeigen, gehören zu den Teilen einer Website, die bei Updates am ehesten Probleme machen. Wer nach einem Systemupdate nicht beide Sprachen prüft, riskiert, dass ein Teil der Bieler Kundschaft eine fehlerhafte Seite sieht. Regelmässige Wartung behält beide Versionen im Blick.",
            ],
            bullets: [
              "Inhalte auf Deutsch und Französisch synchron halten",
              "Sprachwechsel und Sprachzuordnung für Google nach Updates testen",
              "Formulare und Bestätigungsmails in beiden Sprachen prüfen",
              "Fehlende oder verwaiste Übersetzungen aufspüren",
            ],
          },
          {
            h2: "Was wir für Bieler Unternehmen übernehmen",
            paragraphs: [
              "Zur Grundbetreuung gehören Updates von System und Erweiterungen, regelmässige Backups, das SSL-Zertifikat, Sicherheitsüberwachung und die Kontrolle nach jedem Eingriff. Für einen Präzisionsbetrieb im Umfeld der Uhrenindustrie heisst das zum Beispiel, dass Referenzseiten, Downloadbereiche und Karriereseiten in beiden Sprachen funktionieren. Für ein Startup rund um den Switzerland Innovation Park steht oft die Stabilität von Anmeldeformularen oder Integrationen im Vordergrund.",
              "Gastronomie in der Altstadt und Tourismusbetriebe am Bielersee leben von saisonalen Inhalten. Wir passen Menükarten, Sommeröffnungszeiten, Schiffs- oder Eventhinweise an, auf Deutsch und Französisch. Wenn Sie uns einen Text nur in einer Sprache liefern, besprechen wir mit Ihnen, wie die zweite Version entsteht. Auf Wunsch übernehmen wir zudem Hosting, Domain und E-Mail, damit alles bei einer Stelle liegt.",
            ],
          },
          {
            h2: "Persönliche Betreuung in Biel",
            paragraphs: [
              "Wir starten mit einem kostenlosen Erstgespräch, bei Ihnen in Biel, bei uns im Büro oder per Videocall. Dabei prüfen wir den Zustand Ihrer Website, insbesondere die Sprachstruktur, und zeigen, wo Handlungsbedarf besteht. Danach legen wir gemeinsam fest, welche Leistungen sinnvoll sind und wie Sie uns Änderungswünsche schicken. Sie können uns auf Deutsch oder Französisch schreiben.",
              "Ob Ihr Betrieb in der Altstadt oder im Industriegebiet Bözingenfeld liegt: Für Schulungen, Workshops oder neue Fotos kommen wir gerne zu Ihnen. Die laufende Wartung erledigen wir aus der Ferne und informieren Sie, wenn etwas Ihre Aufmerksamkeit braucht. Wird Ihre Website irgendwann zu alt für sinnvolle Pflege, sagen wir Ihnen das ehrlich.",
            ],
          },
        ],
        faq: [
          {
            q: "Pflegen Sie bei Änderungen beide Sprachen meiner Bieler Website?",
            a: "Ja. Wir achten darauf, dass Anpassungen auf Deutsch und Französisch umgesetzt werden. Liefern Sie einen Text nur in einer Sprache, klären wir mit Ihnen, wie die Übersetzung entsteht.",
          },
          {
            q: "Kann ich den Support auch auf Französisch erhalten?",
            a: "Ja. Sie erreichen uns per Telefon und E-Mail auf Deutsch oder Französisch, ganz wie es Ihnen und Ihrem Team in Biel besser passt.",
          },
          {
            q: "Wir haben ein saisonales Geschäft am Bielersee. Können Sie Inhalte vor der Saison anpassen?",
            a: "Gerne. Wir planen mit Ihnen, wann Saisoninhalte wie Öffnungszeiten, Angebote oder Menüs wechseln, und setzen die Änderungen in beiden Sprachen rechtzeitig um.",
          },
          {
            q: "Mit welchen Kosten muss ich rechnen?",
            a: `Für Webseiten von Webnova kostet das Hosting ab ${prices.hosting} pro Monat und ist monatlich kündbar. Bei Webseiten anderer Anbieter hängt der Aufwand vom System, der Anzahl Sprachen und dem gewünschten Umfang ab. Nach dem kostenlosen Erstgespräch erhalten Sie eine klare Offerte.`,
          },
        ],
      },
      fr: {
        name: "Bienne",
        slug: "maintenance-site-internet-bienne",
        meta: {
          title: "Maintenance site internet Bienne, bilingue",
          description:
            "Maintenance de site internet à Bienne : mises à jour, sauvegardes et sécurité pour votre site bilingue, avec un suivi personnel. Premier conseil gratuit.",
        },
        h1: "Maintenance de site internet à Bienne : vos deux langues toujours à jour",
        lead:
          "À Bienne, un site doit fonctionner en français et en allemand, et pas seulement le jour de sa mise en ligne. Nous assurons le suivi technique et éditorial des sites biennois dans les deux langues.",
        sections: [
          {
            h2: "Un site bilingue demande un suivi rigoureux",
            paragraphs: [
              "Dans la plus grande ville bilingue de Suisse, beaucoup d'entreprises gèrent en réalité deux sites en un. Avec le temps, les versions se décalent : les nouveaux horaires figurent en allemand mais pas en français, un produit n'est décrit que dans une langue, le bouton de langue mène à une page d'erreur. La clientèle du Jura bernois ou de Neuchâtel le remarque tout de suite, et Google aussi.",
              "La partie technique du multilinguisme est elle aussi fragile. Extensions de traduction, redirections linguistiques et balises qui indiquent aux moteurs de recherche quelle version afficher sont souvent les premières touchées lors d'une mise à jour. Si l'on ne contrôle qu'une langue après une intervention, une partie de la clientèle biennoise risque de tomber sur une page défectueuse. Une maintenance régulière garde un œil sur les deux.",
            ],
            bullets: [
              "Contenus français et allemands synchronisés",
              "Sélecteur de langue et balises hreflang testés après chaque mise à jour",
              "Formulaires et e-mails de confirmation vérifiés dans les deux langues",
              "Traductions manquantes ou pages orphelines repérées",
            ],
          },
          {
            h2: "Nos prestations pour les entreprises biennoises",
            paragraphs: [
              "La maintenance de base comprend les mises à jour du système et des extensions, des sauvegardes régulières, le certificat SSL, la surveillance de la sécurité et un contrôle après chaque intervention. Pour une entreprise de précision liée à l'horlogerie, cela signifie des pages de références, des espaces de téléchargement et des offres d'emploi fiables dans les deux langues. Pour une jeune pousse proche du Switzerland Innovation Park, la priorité va souvent aux formulaires d'inscription et aux intégrations.",
              "Restaurants de la vieille ville et prestataires touristiques au bord du lac de Bienne vivent au rythme des saisons. Nous adaptons cartes, horaires d'été et annonces d'événements en français et en allemand. Si vous ne nous fournissez un texte que dans une langue, nous voyons ensemble comment obtenir la seconde version. Sur demande, nous reprenons aussi l'hébergement, le domaine et les e-mails.",
            ],
          },
          {
            h2: "Un suivi personnel à Bienne",
            paragraphs: [
              "Nous commençons par un premier entretien gratuit, chez vous à Bienne, dans nos locaux ou en visioconférence. Nous analysons l'état de votre site, en particulier sa structure linguistique, et vous montrons ce qui mérite d'être corrigé. Ensuite, nous définissons ensemble les prestations utiles et la façon la plus simple de nous transmettre vos demandes, en français ou en allemand.",
              "Que votre entreprise soit dans la vieille ville ou dans la zone industrielle de Boujean, nous venons volontiers sur place pour une formation, un atelier ou des photos. La maintenance courante se fait à distance et nous vous prévenons quand une décision vous revient. Et le jour où votre site ne vaut plus la peine d'être entretenu, nous vous le disons franchement.",
            ],
          },
        ],
        faq: [
          {
            q: "Mettez-vous à jour les deux langues de mon site biennois ?",
            a: "Oui. Nous veillons à ce que chaque modification soit faite en français et en allemand. Si un texte n'existe que dans une langue, nous convenons avec vous de la manière de le traduire.",
          },
          {
            q: "Puis-je obtenir le support en français ?",
            a: "Bien sûr. Vous nous joignez par téléphone ou par e-mail en français comme en allemand, selon ce qui convient le mieux à votre équipe à Bienne.",
          },
          {
            q: "Mon activité au bord du lac est saisonnière. Pouvez-vous préparer les contenus avant la saison ?",
            a: "Volontiers. Nous planifions avec vous le changement des horaires, offres ou menus et le réalisons à temps dans les deux langues.",
          },
          {
            q: "Combien coûte la maintenance ?",
            a: `Pour les sites créés par Webnova, l'hébergement coûte dès ${prices.hosting} par mois et se résilie chaque mois. Pour les sites d'autres prestataires, cela dépend du système, du nombre de langues et des prestations souhaitées. Après un premier entretien gratuit, vous recevez une offre claire.`,
          },
        ],
      },
    },
  },
  // ---------------------------------------------------------------- Solothurn
  {
    service: "wartung",
    city: "solothurn",
    content: {
      de: {
        name: "Solothurn",
        slug: "website-wartung-solothurn",
        meta: {
          title: "Website Wartung Solothurn: Pflege und Hosting",
          description:
            "Website Wartung in Solothurn: Updates, Backups, Sicherheit und aktuelle Inhalte, persönlich betreut. Kostenlose Erstberatung anfragen.",
        },
        h1: "Website-Wartung in Solothurn: aktuell zur Saison, sicher im Alltag",
        lead:
          "Für Besprechungen kommen wir gerne zu Ihnen nach Solothurn. Wir betreuen Websites von Solothurner Betrieben so, dass sie technisch sicher bleiben und Inhalte rechtzeitig online sind.",
        sections: [
          {
            h2: "Wenn die Stadt Gäste anzieht, muss die Website bereit sein",
            paragraphs: [
              "Solothurn erlebt im Jahreslauf deutliche Spitzen. Während der Solothurner Filmtage, der Literaturtage oder an schönen Sommertagen an der Aare suchen Gäste aus der ganzen Schweiz nach Hotels, Restaurants und Geschäften in der Barockstadt. Genau dann darf eine Website weder langsam sein noch veraltete Programme oder falsche Öffnungszeiten zeigen. Was im ruhigen Februar niemand bemerkt, kann in der Hauptsaison direkt Buchungen kosten.",
              "Ein anderer Teil der Solothurner Wirtschaft braucht vor allem Verlässlichkeit. Praxen, Treuhandbüros, Anwaltskanzleien und Dienstleister rund um die Kantonshauptstadt arbeiten mit vertraulichen Anfragen. Für sie zählen ein gültiges Zertifikat, sichere Formulare und eine Datenschutzerklärung, die dem revidierten Datenschutzgesetz entspricht. Wartung bedeutet hier weniger sichtbare Neuerungen als einen Auftritt, der Vertrauen verdient und rechtlich auf Stand bleibt.",
            ],
          },
          {
            h2: "Unsere Leistungen für Solothurner Websites",
            paragraphs: [
              "Technisch kümmern wir uns um Updates von System und Erweiterungen, regelmässige Backups, das SSL-Zertifikat und die Überwachung der Erreichbarkeit. Vor Anlässen in der Stadt prüfen wir auf Wunsch gezielt Ladezeiten, Reservations- und Kontaktformulare. Für Praxen und Kanzleien legen wir den Schwerpunkt auf sichere Formulare und die regelmässige Kontrolle der Datenschutzangaben.",
              "Inhaltlich übernehmen wir das, wofür im Tagesgeschäft oft die Zeit fehlt. Ein Hotel erhält aktualisierte Arrangements, ein Café seine neue Wochenkarte, ein Fachgeschäft in der Altstadt die Hinweise auf Sonntagsverkäufe oder Weihnachtsöffnungszeiten. Sie schicken uns Text und Bilder, wir stellen sie sauber formatiert online. Auf Wunsch übernehmen wir zusätzlich Hosting, Domain und E-Mail-Postfächer.",
            ],
            bullets: [
              "Saisonale Inhalte wie Menüs, Arrangements und Anlässe",
              "Technischer Check vor besucherstarken Wochen",
              "Sichere Formulare für Praxen, Kanzleien und Treuhand",
              "Datenschutzangaben nach nDSG im Blick",
              "Hosting, Domain und E-Mail aus einer Hand",
            ],
          },
          {
            h2: "Persönlich betreut, von der Altstadt bis Zuchwil",
            paragraphs: [
              "Zu Beginn treffen wir uns zu einem kostenlosen Erstgespräch, in Ihrem Geschäft oder Büro in Solothurn, bei uns oder per Videocall. Wir sehen uns Ihre Website an, prüfen Zugänge, System und Hosting und besprechen, welche Inhalte Sie selbst pflegen möchten und welche wir übernehmen. Gemeinsam erstellen wir einen einfachen Jahresplan für wiederkehrende Anpassungen.",
              "Ob Ihr Betrieb in der Altstadt oder in der Umgebung liegt: Für Besprechungen oder eine Schulung kommen wir gerne vorbei. Die laufende Wartung erfolgt aus der Ferne, Änderungswünsche senden Sie per E-Mail oder Telefon. Sie haben eine feste Ansprechperson, die Ihren Betrieb und Ihre Saison kennt, und Sie erfahren von uns, wenn Handlungsbedarf besteht.",
            ],
          },
        ],
        faq: [
          {
            q: "Können Sie unsere Website vor den Solothurner Filmtagen oder Literaturtagen prüfen?",
            a: "Ja. Auf Wunsch kontrollieren wir vor besucherstarken Wochen Ladezeiten, Formulare und Inhalte und schalten Programmhinweise oder Spezialangebote rechtzeitig auf.",
          },
          {
            q: "Achten Sie auch auf den Datenschutz?",
            a: "Ja. Wir prüfen im Rahmen der Wartung, ob Datenschutzerklärung, Cookie-Hinweise und Formulare zu den eingesetzten Diensten passen. Eine Rechtsberatung ersetzt das nicht, wir weisen Sie aber auf offene Punkte hin.",
          },
          {
            q: "Treffen wir uns persönlich in Solothurn?",
            a: "Gerne. Das Erstgespräch und spätere Besprechungen führen wir bei Ihnen in Solothurn, bei uns im Büro oder per Videocall durch. Die technische Betreuung läuft anschliessend aus der Ferne.",
          },
          {
            q: "Wie wird der Preis für die Wartung festgelegt?",
            a: `Für Webseiten von Webnova gelten feste Preise: Hosting ${prices.hosting}, Hosting + SEO ${prices.hostingSeo} oder Rundum ${prices.rundum} pro Monat, monatlich kündbar. Für andere Webseiten richtet er sich nach System und benötigten Leistungen. Nach dem kostenlosen Erstgespräch erhalten Sie eine klare Offerte.`,
          },
        ],
      },
      fr: {
        name: "Soleure",
        slug: "maintenance-site-internet-soleure",
        meta: {
          title: "Maintenance site internet Soleure",
          description:
            "Maintenance de site internet à Soleure : mises à jour, sauvegardes, sécurité et contenus à jour, avec un suivi personnel. Demandez un premier conseil gratuit.",
        },
        h1: "Maintenance de site internet à Soleure : prêt pour la saison, sûr toute l'année",
        lead:
          "Pour les réunions, nous nous déplaçons volontiers chez vous à Soleure. Nous entretenons les sites des entreprises soleuroises pour qu'ils restent sûrs et que vos contenus soient en ligne au bon moment.",
        sections: [
          {
            h2: "Quand la ville attire du monde, le site doit suivre",
            paragraphs: [
              "Soleure connaît de vrais temps forts dans l'année. Pendant les Journées de Soleure consacrées au cinéma, les Journées littéraires ou les belles soirées d'été au bord de l'Aar, des visiteurs de toute la Suisse cherchent un hôtel, une table ou une boutique dans la cité baroque. C'est précisément à ce moment que votre site ne doit être ni lent ni dépassé. Ce qui passe inaperçu en février peut coûter des réservations en pleine saison.",
              "Une autre partie de l'économie soleuroise a surtout besoin de fiabilité. Cabinets médicaux, fiduciaires, études d'avocats et prestataires gravitant autour du chef-lieu traitent des demandes confidentielles. Pour eux, un certificat valide, des formulaires sécurisés et une déclaration de confidentialité conforme à la nLPD sont essentiels. Ici, la maintenance se voit peu, mais elle protège la confiance de vos clients.",
            ],
          },
          {
            h2: "Nos prestations pour les sites soleurois",
            paragraphs: [
              "Côté technique, nous nous occupons des mises à jour du système et des extensions, des sauvegardes régulières, du certificat SSL et de la surveillance de la disponibilité. Avant un événement en ville, nous pouvons contrôler spécifiquement la vitesse du site et les formulaires de réservation ou de contact. Pour les cabinets et études, l'accent porte sur la sécurité des formulaires et la vérification régulière des mentions de protection des données.",
              "Côté contenus, nous prenons en charge ce que le quotidien relègue souvent au second plan. Un hôtel met à jour ses forfaits, un café sa carte de la semaine, une boutique de la vieille ville ses ouvertures dominicales ou ses horaires de fin d'année. Vous nous envoyez textes et images, nous les publions proprement. Sur demande, nous gérons aussi l'hébergement, le domaine et les boîtes e-mail.",
            ],
            bullets: [
              "Contenus saisonniers : menus, forfaits, événements",
              "Contrôle technique avant les semaines de forte affluence",
              "Formulaires sécurisés pour cabinets, études et fiduciaires",
              "Mentions de protection des données selon la nLPD",
              "Hébergement, domaine et e-mails réunis chez un seul prestataire",
            ],
          },
          {
            h2: "Un suivi personnel, de la vieille ville à Zuchwil",
            paragraphs: [
              "Nous commençons par un premier entretien gratuit, dans votre commerce ou votre bureau à Soleure, dans nos locaux ou en visioconférence. Nous passons votre site en revue, vérifions les accès, le système et l'hébergement, et définissons ce que vous souhaitez gérer vous-même et ce que vous nous confiez. Ensemble, nous établissons un petit calendrier annuel des mises à jour récurrentes.",
              "Que vous soyez dans la vieille ville ou dans les environs, nous passons volontiers pour une réunion ou une formation. La maintenance courante se fait à distance et vos demandes nous parviennent par e-mail ou par téléphone. Vous avez un interlocuteur attitré qui connaît votre entreprise et votre saison, et qui vous avertit lorsqu'une action est nécessaire.",
            ],
          },
        ],
        faq: [
          {
            q: "Pouvez-vous vérifier notre site avant les Journées de Soleure ?",
            a: "Oui. Sur demande, nous contrôlons la vitesse, les formulaires et les contenus avant les périodes de forte affluence et publions à temps vos offres spéciales ou informations sur le programme.",
          },
          {
            q: "Tenez-vous compte de la protection des données ?",
            a: "Oui. Dans le cadre de la maintenance, nous vérifions que la déclaration de confidentialité, le bandeau cookies et les formulaires correspondent aux services utilisés. Cela ne remplace pas un avis juridique, mais nous vous signalons les points à régler.",
          },
          {
            q: "Est-il possible de se rencontrer à Soleure ?",
            a: "Bien sûr. Le premier entretien et les réunions suivantes ont lieu chez vous à Soleure, dans nos locaux ou en visioconférence. Le suivi technique se fait ensuite à distance.",
          },
          {
            q: "Comment le prix de la maintenance est-il fixé ?",
            a: `Pour les sites créés par Webnova, les prix sont fixes : Hébergement ${prices.hosting}, Hébergement + SEO ${prices.hostingSeo} ou Tout compris ${prices.rundum} par mois, résiliable chaque mois. Pour les autres sites, il dépend du système et des prestations nécessaires. Après un premier entretien gratuit, vous recevez une offre claire.`,
          },
        ],
      },
    },
  },
  // ---------------------------------------------------------------- Bern
  {
    service: "wartung",
    city: "bern",
    content: {
      de: {
        name: "Bern",
        slug: "website-wartung-bern",
        meta: {
          title: "Website Wartung & Betreuung Bern für KMU",
          description:
            `Website-Betreuung in Bern: Updates, Backups, Sicherheit und Hosting mit fester Ansprechperson. Für Webnova-Webseiten ab ${prices.hosting} pro Monat, monatlich kündbar.`,
        },
        h1: "Website-Wartung in Bern: zuverlässige Betreuung ohne Umwege",
        lead:
          "Wir betreuen Websites von Berner KMU, Verbänden und Dienstleistern mit einer festen Ansprechperson, die Ihre Website wirklich kennt.",
        sections: [
          {
            h2: "Warum Wartung für Berner Organisationen und KMU zählt",
            paragraphs: [
              "In der Bundesstadt arbeiten viele Unternehmen mit Verwaltung, Verbänden und Organisationen zusammen. Eine Website, die in diesem Umfeld ernst genommen wird, muss stabil, sicher und gut zugänglich sein. Veraltete Software, eine Sicherheitslücke oder ein Formular, das bei einer Ausschreibung nicht funktioniert, wirken unprofessionell. Zudem sollen Inhalte auch für Menschen mit Einschränkungen nutzbar bleiben, wenn neue Seiten oder Dokumente dazukommen.",
              "Viele Berner KMU haben ihre Website einst bei einer grösseren Agentur erstellen lassen. Nach dem Launch werden kleine Anliegen dort oft zu Tickets in einer Warteschlange, oder der ursprüngliche Ansprechpartner ist nicht mehr da. Gewerbebetriebe, Praxen und Läden unter den Lauben brauchen aber jemanden, der rasch eine Öffnungszeit ändert oder eine Fehlermeldung einordnet. Gute Wartung heisst hier vor allem: direkte Kommunikation und klare Zuständigkeit.",
            ],
            bullets: [
              "Stabile, sichere Technik für den Auftritt gegenüber Institutionen",
              "Barrierearme Inhalte auch bei neuen Seiten und PDFs",
              "Eine feste Ansprechperson statt wechselnder Ticket-Teams",
              "Rasche Umsetzung kleiner Änderungen im Tagesgeschäft",
            ],
          },
          {
            h2: "Was wir für Websites in Bern übernehmen",
            paragraphs: [
              "Wir halten System, Plugins und Komponenten aktuell, testen nach Updates die zentralen Funktionen und sichern Ihre Website regelmässig. Dazu kommen SSL-Zertifikat, Sicherheitsüberwachung und die Kontrolle der Datenschutzangaben nach nDSG. Für Verbände und Beratungsfirmen achten wir besonders auf Mitgliederbereiche, Anmeldeformulare für Veranstaltungen und Dokumentenablagen, die bei Updates gerne aus dem Tritt geraten.",
              "Bei der inhaltlichen Pflege achten wir darauf, dass neue Inhalte die bestehende Struktur nicht verwässern: korrekte Überschriften, Alternativtexte für Bilder und verständliche Linktexte. Ein Handwerksbetrieb im Berner Mittelland erhält seine neuen Referenzbilder, eine Praxis ihre Ferienabwesenheit, ein Beratungsbüro den nächsten Fachbeitrag. Sind Deutsch und Französisch gefragt, pflegen wir beide Versionen. Hosting, Domain und E-Mail übernehmen wir auf Wunsch ebenfalls.",
            ],
          },
          {
            h2: "So betreuen wir Sie in Bern und Umgebung",
            paragraphs: [
              "Wir beginnen mit einem kostenlosen Erstgespräch, vor Ort in Bern oder per Videocall. Bei bestehenden Websites prüfen wir Zugänge, Hosting und technischen Zustand und klären, was bei einer Übergabe von Ihrer bisherigen Agentur nötig ist. Wir begleiten den Wechsel so, dass Ihre Website und Ihre E-Mails möglichst ohne Unterbruch weiterlaufen.",
              "Die laufende Wartung erledigen wir effizient aus der Ferne. Für Besprechungen, Schulungen Ihres Teams oder grössere Anpassungen kommen wir zu Ihnen, ob in die Innenstadt oder nach Köniz. Sie erreichen Ihre Ansprechperson direkt per Telefon oder E-Mail, ohne Umweg über ein Account-Team. Wird ein Redesign sinnvoller als weitere Pflege, beraten wir Sie offen.",
            ],
          },
        ],
        faq: [
          {
            q: "Wir sind mit unserer bisherigen Berner Agentur nicht zufrieden. Können Sie die Wartung übernehmen?",
            a: "Ja. Wir prüfen zuerst Zugänge, Hosting und System und koordinieren die Übergabe. Ziel ist ein Wechsel, bei dem Website und E-Mail möglichst ohne Unterbruch weiterlaufen.",
          },
          {
            q: "Müssen wir für die Betreuung zu Ihnen ins Büro kommen?",
            a: "Nein. Die Wartung läuft aus der Ferne, Besprechungen führen wir per Videocall oder bei Ihnen in Bern.",
          },
          {
            q: "Achten Sie bei der Pflege auf Barrierefreiheit?",
            a: "Ja. Bei neuen Inhalten achten wir auf saubere Überschriften, Alternativtexte und gut lesbare Dokumente, damit die Website zugänglich bleibt. Für eine formelle Prüfung nach Standards beraten wir Sie gerne separat.",
          },
          {
            q: "Was kostet die Website-Wartung für ein KMU in Bern?",
            a: `Für Webseiten von Webnova gibt es drei Hosting-Pakete von ${prices.hosting} bis ${prices.rundum} pro Monat, monatlich kündbar. Für bestehende Webseiten anderer Anbieter hängt der Preis von System, Umfang und gewünschten Leistungen ab. Sie erhalten nach dem kostenlosen Erstgespräch eine klare Offerte.`,
          },
        ],
      },
      fr: {
        name: "Berne",
        slug: "maintenance-site-internet-berne",
        meta: {
          title: "Maintenance site internet Berne pour PME",
          description:
            "Maintenance de site internet à Berne : mises à jour, sauvegardes, sécurité et hébergement avec un interlocuteur attitré. Premier conseil gratuit.",
        },
        h1: "Maintenance de site internet à Berne : un suivi fiable et direct",
        lead:
          "Nous assurons la maintenance des sites de PME, associations et prestataires bernois, avec un interlocuteur attitré qui connaît vraiment votre site.",
        sections: [
          {
            h2: "Pourquoi la maintenance compte dans la ville fédérale",
            paragraphs: [
              "À Berne, de nombreuses entreprises travaillent avec l'administration fédérale, des associations et des organisations. Pour être pris au sérieux dans ce milieu, un site doit être stable, sûr et accessible. Un logiciel dépassé, une faille de sécurité ou un formulaire en panne au moment d'un appel d'offres font mauvaise impression. Et chaque nouvelle page ou document doit rester utilisable par les personnes en situation de handicap.",
              "Beaucoup de PME bernoises ont fait réaliser leur site par une grande agence. Une fois le projet terminé, les petites demandes finissent souvent dans une file de tickets, ou l'interlocuteur d'origine est parti. Or un artisan, un cabinet ou une boutique sous les arcades a besoin de quelqu'un qui modifie rapidement un horaire ou explique un message d'erreur. Une bonne maintenance, c'est d'abord une communication directe et des responsabilités claires.",
            ],
            bullets: [
              "Technique stable et sûre face aux institutions",
              "Contenus accessibles, y compris nouvelles pages et PDF",
              "Un interlocuteur attitré plutôt qu'un service de tickets",
              "Petites modifications réalisées rapidement",
            ],
          },
          {
            h2: "Ce que nous prenons en charge",
            paragraphs: [
              "Nous tenons à jour le système, les extensions et les composants, testons les fonctions clés après chaque mise à jour et sauvegardons régulièrement votre site. S'y ajoutent le certificat SSL, la surveillance de la sécurité et le contrôle des mentions de protection des données selon la nLPD. Pour les associations et bureaux de conseil, nous surveillons de près les espaces membres, les inscriptions aux événements et les bibliothèques de documents.",
              "Pour les contenus, nous veillons à ce que chaque ajout respecte la structure existante : titres corrects, textes alternatifs pour les images, liens explicites. Une entreprise artisanale de la région bernoise publie ses nouvelles réalisations, un cabinet ses absences de vacances, un bureau de conseil son dernier article. Si votre site est en allemand et en français, nous entretenons les deux versions, et nous reprenons volontiers hébergement, domaine et e-mails.",
            ],
          },
          {
            h2: "Notre façon de travailler à Berne et environs",
            paragraphs: [
              "Tout commence par un premier entretien gratuit, à Berne ou en visioconférence. Pour un site existant, nous vérifions les accès, l'hébergement et l'état technique, puis clarifions ce qu'implique la reprise depuis votre agence actuelle. Nous accompagnons la transition de façon à ce que votre site et vos e-mails continuent de fonctionner, autant que possible sans interruption.",
              "La maintenance courante se fait efficacement à distance. Pour une réunion, la formation de votre équipe ou une adaptation plus importante, nous venons chez vous, au centre-ville comme à Köniz. Vous joignez directement votre interlocuteur par téléphone ou par e-mail, sans passer par un service client. Et si une refonte devient plus judicieuse qu'un entretien prolongé, nous vous le disons franchement.",
            ],
          },
        ],
        faq: [
          {
            q: "Nous voulons quitter notre agence bernoise actuelle. Pouvez-vous reprendre la maintenance ?",
            a: "Oui. Nous vérifions d'abord les accès, l'hébergement et le système, puis coordonnons la reprise pour que le site et les e-mails continuent de fonctionner, si possible sans interruption.",
          },
          {
            q: "Faut-il venir dans vos locaux pour le suivi ?",
            a: "Non. La maintenance se fait à distance et les réunions ont lieu en visioconférence ou chez vous à Berne.",
          },
          {
            q: "Pouvez-vous gérer un site bernois en allemand et en français ?",
            a: "Oui. Le canton de Berne est bilingue et beaucoup de partenaires viennent de toute la Suisse. Nous entretenons les deux versions et veillons à ce qu'elles restent cohérentes.",
          },
          {
            q: "Quel budget prévoir pour la maintenance d'un site ?",
            a: `Pour les sites créés par Webnova, il existe trois formules d'hébergement de ${prices.hosting} à ${prices.rundum} par mois, résiliables chaque mois. Pour les sites d'autres prestataires, cela dépend du système, de l'ampleur du site et des prestations souhaitées : vous recevez une offre claire après un premier entretien gratuit.`,
          },
        ],
      },
    },
  },
];
