/**
 * Ratgeber auf madetofind.de/ratgeber. Neuer Artikel = weiteres Objekt unten, Seite und Übersicht entstehen automatisch.
 * Comic-Szenen liegen in public/ratgeber/: <szene>0 = Einstieg, <szene>1, 2, 3 … = je Schritt.
 * Pro Szene zwei Dateien: "w1.webp" (24 Bilder, 4 x 6, je 720 x 406) und "w1p.webp" (letztes Bild als Vorschau).
 */

export interface Schritt { titel: string; absaetze: string[]; liste?: string[] }

export interface Ratgeber {
  slug: string;
  szene: string;
  titel: string;
  untertitel: string;
  seitentitel: string;    // Titel für Google
  beschreibung: string;   // Text für Google (ca. 150 Zeichen)
  datum: string;          // ISO, z. B. "2026-11-05"
  einleitung: string;
  /** YouTube-Link. Erst wenn hier etwas steht, erscheint "Lieber als Video?" auf der Seite. */
  video?: string;
  schritte: Schritt[];
  helfer: { name: string; suche: string }[];
}

export const RATGEBER: Ratgeber[] = [
  {
    slug: "weihnachtsdeko-verstauen",
    szene: "w",
    titel: "Weihnachtsdeko verstauen",
    untertitel: "Christbaum abschmücken ohne Chaos",
    seitentitel: "Weihnachtsdeko verstauen: Christbaum abschmücken ohne Chaos",
    beschreibung: "Christbaumkugeln bruchsicher lagern, Lichterketten ohne Knoten aufrollen und alles so verstauen, dass du es nächstes Jahr in Minuten wiederfindest.",
    datum: "2026-12-24",
    einleitung: "Nach den Feiertagen muss alles schnell wieder in den Keller – und genau dann entsteht das Chaos fürs nächste Jahr: verknotete Lichterketten, zerbrochene Kugeln und Kisten, in denen alles durcheinander liegt. Mit ein paar Handgriffen beim Abschmücken sparst du dir im nächsten Dezember viel Zeit und Nerven.",
    schritte: [
      {
        titel: "In der richtigen Reihenfolge abschmücken",
        absaetze: [
          "Arbeite von außen nach innen und von oben nach unten: zuerst Lametta und Girlanden, dann Kugeln und Anhänger, zum Schluss die Lichterkette. So verhakt sich nichts, und die Kette bleibt beim Abnehmen nicht an den Kugeln hängen.",
          "Leg dir vorher alle Boxen bereit und sortiere direkt beim Abnehmen – nicht erst alles auf einen Haufen legen.",
        ],
      },
      {
        titel: "Christbaumkugeln bruchsicher lagern",
        absaetze: [
          "Am sichersten liegen Kugeln in Boxen mit Fächern: Jede Kugel bekommt ihren eigenen Platz, nichts reibt aneinander, und du siehst sofort, ob etwas fehlt. Solche Kugelboxen gibt es mit Trennwänden aus Pappe oder Kunststoff, oft für unterschiedliche Kugelgrößen.",
          "Ohne spezielle Box geht es auch mit Eierkartons oder Getränkekartons mit Trennstegen – pro Fach eine Kugel, empfindliche Stücke zusätzlich in Seidenpapier wickeln.",
        ],
        liste: [
          "Schwere Kugeln nach unten, leichte und filigrane nach oben",
          "Aufhänger abnehmen oder nach innen klappen, damit sie nichts zerkratzen",
          "Kaputte Kugeln gleich aussortieren, nicht „fürs nächste Jahr“ aufheben",
        ],
      },
      {
        titel: "Lichterketten ohne Knotenchaos aufrollen",
        absaetze: [
          "Lichterketten sollten nie lose in eine Kiste geworfen werden. Wickle sie auf – am besten auf eine Kabeltrommel oder einen speziellen Lichterketten-Aufroller. Die gibt es als Spule mit Kurbel oder als flache Wickelplatte.",
          "Der günstige Trick: ein Stück stabile Pappe mit zwei Einschnitten an den Seiten. Den Stecker im ersten Einschnitt festklemmen, die Kette locker aufwickeln und das Ende im zweiten Einschnitt sichern.",
        ],
        liste: [
          "Vor dem Verstauen einmal einstecken und prüfen, ob alles leuchtet",
          "Bei batteriebetriebenen Ketten die Batterien herausnehmen, damit sie nicht auslaufen",
          "Jede Kette beschriften: Länge, innen oder außen, warm- oder kaltweiß",
        ],
      },
      {
        titel: "Nach Themen packen statt alles in eine Kiste",
        absaetze: [
          "Pack die Deko so, wie du sie im nächsten Jahr auch wieder brauchst – dann musst du nur die eine passende Box holen.",
        ],
        liste: [
          "Baumschmuck (Kugeln, Anhänger, Spitze)",
          "Lichterketten und Verlängerungskabel",
          "Fensterdeko und Schwibbögen",
          "Außendeko für Balkon und Garten",
          "Adventskranz-Zubehör, Krippe, Kerzenhalter",
          "Geschenkpapier, Bänder und Anhänger",
        ],
      },
      {
        titel: "Der richtige Lagerort",
        absaetze: [
          "Weihnachtsdeko wird elf Monate nicht gebraucht – sie darf also weiter weg stehen, zum Beispiel im obersten Regalfach im Keller oder auf dem Dachboden. Achte darauf, dass es dort trocken ist, sonst leiden Pappboxen und Stoffdeko.",
          "Kerzen gehören nicht an einen Ort, der im Sommer sehr warm wird – dort werden sie weich und verformen sich. Ein künstlicher Baum hält am längsten in einer passenden Aufbewahrungstasche.",
        ],
      },
      {
        titel: "Festhalten, was in welcher Box ist",
        absaetze: [
          "Im nächsten Dezember weiß niemand mehr, in welchem Karton die Baumspitze war. Mach beim Einpacken ein Foto vom Inhalt jeder Box und notiere, wo sie steht.",
          "In „MaDe to find“ legst du dafür zum Beispiel den Keller als Ablageort an, jede Deko-Box als Fach und die wichtigsten Stücke als Gegenstände – mit Foto. Nächstes Jahr suchst du einfach nach „Lichterkette außen“ und weißt sofort, wo sie liegt. Mit einer Gruppe sieht die ganze Familie dasselbe.",
        ],
      },
    ],
    helfer: [
      { name: "Aufbewahrungsbox für Christbaumkugeln mit Fächern", suche: "Aufbewahrungsbox Christbaumkugeln mit Fächern" },
      { name: "Aufroller für Lichterketten", suche: "Lichterkette Aufroller Aufbewahrung" },
      { name: "Aufbewahrungstasche für den künstlichen Weihnachtsbaum", suche: "Aufbewahrungstasche künstlicher Weihnachtsbaum" },
      { name: "Aufbewahrungsbox für Geschenkpapier", suche: "Aufbewahrungsbox Geschenkpapier Rollen" },
    ],
  },
  {
    slug: "keller-aufraeumen",
    szene: "k",
    titel: "Keller aufräumen",
    untertitel: "In 6 Schritten zu dauerhafter Ordnung",
    seitentitel: "Keller aufräumen: In 6 Schritten zu dauerhafter Ordnung",
    beschreibung: "So räumst du deinen Keller in einem Wochenende auf: aussortieren, Kategorien bilden, Boxen beschriften und alles später wiederfinden.",
    datum: "2026-11-05",
    einleitung: "Im Keller landet alles, was „irgendwann mal“ gebraucht wird – und genau deshalb findet man es nie. Mit einem klaren Ablauf schaffst du es an einem Wochenende, und mit einer einfachen Methode bleibt es auch danach ordentlich.",
    schritte: [
      {
        titel: "Alles raus und ehrlich sortieren",
        absaetze: [
          "Bring alles an einen Ort, an dem du Platz hast, zum Beispiel in die Garage oder auf den Flur. Bilde drei Stapel: behalten, verschenken oder verkaufen, entsorgen.",
          "Eine gute Faustregel: Was du seit zwei Jahren nicht benutzt hast und nicht aus emotionalen Gründen aufbewahrst, kann gehen.",
        ],
      },
      {
        titel: "Kategorien statt Zufall",
        absaetze: [
          "Sortiere das, was bleibt, nach Kategorien – nicht nach Größe oder Fundort.",
        ],
        liste: [
          "Werkzeug & Heimwerken",
          "Saisonales (Weihnachten, Camping, Garten)",
          "Haushalt & Vorräte",
          "Dokumente & Erinnerungen",
          "Sport & Freizeit",
        ],
      },
      {
        titel: "Feste Plätze festlegen",
        absaetze: [
          "Jede Kategorie bekommt einen festen Platz, am besten in einem eigenen Regalfach. Oft Gebrauchtes steht auf Augenhöhe, Selten-Gebrauchtes ganz oben oder unten.",
        ],
      },
      {
        titel: "Einheitliche Boxen und klare Beschriftung",
        absaetze: [
          "Gleiche, stapelbare Boxen sparen Platz und sehen ruhig aus. Beschrifte jede Box von außen mit Inhalt und Datum – so musst du nie wieder fünf Kartons öffnen.",
        ],
      },
      {
        titel: "Ordnung festhalten, damit du alles wiederfindest",
        absaetze: [
          "Der größte Fehler: Man räumt auf, aber nach drei Monaten weiß niemand mehr, was in welcher Kiste steckt. Schreib deshalb auf, was wo liegt – am einfachsten digital, mit Foto und Suchfunktion.",
          "Genau dafür gibt es „MaDe to find“: Du legst den Keller als Ablageort an, erfasst Kisten und Fächer und findest jeden Gegenstand später über die Suche.",
        ],
      },
      {
        titel: "Einmal im Jahr kurz prüfen",
        absaetze: [
          "Plane einen festen Termin, zum Beispiel im Herbst, und sortiere nur kurz nach. So bleibt aus dem Wochenend-Projekt kein Großprojekt.",
        ],
      },
    ],
    helfer: [
      { name: "Stapelbare Aufbewahrungsboxen mit Deckel", suche: "Aufbewahrungsbox mit Deckel stapelbar" },
      { name: "Steckregal für den Keller", suche: "Kellerregal Steckregal belastbar" },
      { name: "Etiketten zum Beschriften", suche: "Etiketten selbstklebend Beschriftung Aufbewahrung" },
    ],
  },
  {
    slug: "inventarliste-hausrat",
    szene: "i",
    titel: "Inventarliste für die Hausratversicherung",
    untertitel: "So erstellst du sie richtig",
    seitentitel: "Inventarliste für die Hausratversicherung: So erstellst du sie richtig",
    beschreibung: "Warum eine Inventarliste im Schadensfall hilft und wie du sie mit Fotos, Belegen und Seriennummern Schritt für Schritt anlegst.",
    datum: "2026-11-05",
    einleitung: "Nach einem Einbruch, Brand oder Wasserschaden muss man oft belegen, was man besaß. Wer eine aktuelle Inventarliste hat, ist klar im Vorteil – und sie lässt sich mit etwas Struktur schnell anlegen.",
    schritte: [
      {
        titel: "Warum sich eine Inventarliste lohnt",
        absaetze: [
          "Im Schadensfall fragt die Versicherung nach Gegenständen und deren Wert. Ohne Liste vergisst man Dinge schnell – gerade Kleinteile, die zusammen viel Geld ausmachen. Welche Nachweise deine Versicherung konkret verlangt, steht in deinen Vertragsbedingungen oder erfährst du bei deinem Versicherer.",
        ],
      },
      {
        titel: "Was in die Liste gehört",
        absaetze: [
          "Für jeden wichtigen Gegenstand lohnen sich diese Angaben:",
        ],
        liste: [
          "Bezeichnung und Anzahl",
          "Ablageort (Raum, Schrank, Fach)",
          "Foto",
          "Kaufdatum und Kaufpreis, wenn bekannt",
          "Seriennummer bei Elektronik",
          "Beleg oder Rechnung als Foto",
        ],
      },
      {
        titel: "Raum für Raum vorgehen",
        absaetze: [
          "Geh Zimmer für Zimmer durch und beginne mit den wertvollsten Bereichen: Wohnzimmer (Technik), Arbeitszimmer, Schlafzimmer (Schmuck, Kleidung), Keller und Garage (Werkzeug, Fahrräder).",
          "Fotografiere Schränke offen und geschlossen. Ein Foto pro Schrank mit sichtbarem Inhalt ist schon eine gute Grundlage.",
        ],
      },
      {
        titel: "Digital statt Zettelwirtschaft",
        absaetze: [
          "Eine Liste auf Papier brennt mit der Wohnung ab. Digital ist sie jederzeit verfügbar – auf dem Handy und in der Cloud. In „MaDe to find“ legst du Ablageorte und Gegenstände mit Foto an, und alles bleibt durchsuchbar und von überall erreichbar.",
        ],
      },
      {
        titel: "Aktuell halten",
        absaetze: [
          "Ergänze größere Neuanschaffungen gleich beim Kauf und prüfe die Liste einmal im Jahr. So bleibt sie ohne großen Aufwand aktuell.",
        ],
      },
    ],
    helfer: [
      { name: "Archivboxen für Belege und Dokumente", suche: "Archivbox Ordner Dokumente Aufbewahrung" },
      { name: "Feuerfeste Dokumentenbox", suche: "feuerfeste Dokumentenbox abschließbar" },
      { name: "Etikettendrucker", suche: "Etikettendrucker Beschriftungsgerät" },
    ],
  },
];

export const findeRatgeber = (slug: string) => RATGEBER.find((r) => r.slug === slug);

export const amazonLink = (suche: string) => `https://www.amazon.de/s?${new URLSearchParams({ k: suche, tag: "madetofind0d-21" })}`;
