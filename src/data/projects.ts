export interface Project {
  name: string;
  /** Englischer Name, falls er vom deutschen abweicht. */
  nameEn?: string;
  url: string;
  domain: string;
  description: string;
  descriptionEn: string;
  tags: string[];
  image?: string;
  featured?: boolean;
}

export interface ProjectGroup {
  id: string;
  title: string;
  titleEn: string;
  intro: string;
  introEn: string;
  projects: Project[];
}

export const groups: ProjectGroup[] = [
  {
    id: 'tiermedizin',
    title: 'Tiermedizin & Digital Health',
    titleEn: 'Veterinary & Digital Health',
    intro: 'Daten und Werkzeuge für die Tiermedizin, die Branche, in der ich als COO von Petleo zu Hause bin.',
    introEn: 'Data and tools for veterinary medicine, the industry I work in as COO of Petleo.',
    projects: [
      {
        name: 'Tiermedizin in Zahlen',
        nameEn: 'Veterinary Medicine in Numbers',
        url: 'https://tiermedizin-in-zahlen.org/',
        domain: 'tiermedizin-in-zahlen.org',
        description: 'Zahlen zu Tierärzten, Praxen und Haustieren in Deutschland, jede mit Quelle. Dazu ein Studio, das animierte Diagramme direkt im Browser als MP4 erzeugt.',
        descriptionEn: 'Figures on vets, practices and pets in Germany, each with a source. Plus a studio that renders animated charts as MP4 right in the browser.',
        tags: ['Daten', 'Tiermedizin', 'D3', 'React'],
        image: 'tiermedizin-in-zahlen.webp',
        featured: true,
      },
      {
        name: 'GDT Viewer',
        url: 'https://freimoser.github.io/gdt-viewer/',
        domain: 'freimoser.github.io/gdt-viewer',
        description: 'GDT-Dateien (Gerätedatentransfer) im Browser lesen und konforme Testdaten nach GDT 2.1 und 3.x erzeugen. Läuft komplett lokal, ohne Upload.',
        descriptionEn: 'Read GDT files (German device data transfer) in the browser and generate compliant test data for GDT 2.1 and 3.x. Runs fully locally, no upload.',
        tags: ['Tool', 'Praxis-IT', 'Browser-only'],
        image: 'gdt-viewer.webp',
      },
      {
        name: 'Die digitale Tierarztpraxis',
        nameEn: 'The Digital Vet Practice',
        url: 'https://tiermedizin-in-digital.org/',
        domain: 'tiermedizin-in-digital.org',
        description: 'Marktübersicht mit über 90 Anbietern digitaler Lösungen für Tierarztpraxen im DACH-Raum in 14 Feldern, von Praxissoftware über KI-Dokumentation bis Videosprechstunde. Alphabetisch, ohne Rangfolge und ohne Bewertung.',
        descriptionEn: 'Market overview of more than 90 providers of digital solutions for veterinary practices in the DACH region across 14 fields, from practice software to AI documentation and video consultations. Alphabetical, no ranking, no rating.',
        tags: ['Marktübersicht', 'Tiermedizin', 'Praxis-IT'],
      },
    ],
  },
  {
    id: 'ratgeber',
    title: 'Ratgeber & Wissen',
    titleEn: 'Guides & Knowledge',
    intro: 'Handgeschriebene Inhalte zu klaren Themen, mit Rechnern und Quellen.',
    introEn: 'Hand-written content on clear topics, with calculators and sources.',
    projects: [
      {
        name: 'BierDurst',
        url: 'https://bierdurst.org/',
        domain: 'bierdurst.org',
        description: 'Alles über Bier in Deutschland: Biersorten, Vergleiche, Rechner, Regionen und Oktoberfest-Infos, verständlich erklärt. Mein reichweitenstärkstes Projekt.',
        descriptionEn: 'Everything about beer in Germany: styles, comparisons, calculators, regions and Oktoberfest info, explained clearly. My project with the widest reach.',
        tags: ['Ratgeber', 'Astro', 'Rechner'],
        image: 'bierdurst.webp',
        featured: true,
      },
      {
        name: 'TickSpot – Zecken finden',
        nameEn: 'TickSpot – Find Ticks',
        url: 'https://zecken-finden.org/',
        domain: 'zecken-finden.org',
        description: 'Zecken in Sekunden mit der Handykamera finden, dazu Wissen rund um Zeckenschutz und richtiges Entfernen.',
        descriptionEn: 'Find ticks in seconds with your phone camera, plus practical knowledge on tick protection and safe removal.',
        tags: ['Gesundheit', 'Kamera-App', 'Ratgeber'],
        image: 'zecken-finden.webp',
        featured: true,
      },
      {
        name: 'Wasserfasten',
        nameEn: 'Water Fasting',
        url: 'https://wasserfasten.fyi/',
        domain: 'wasserfasten.fyi',
        description: 'Wasserfasten zum Abnehmen, begleitet von einem zertifizierten Ernährungsberater: ehrliche Zahlen, klare Sicherheitsregeln und die Phase danach.',
        descriptionEn: 'Water fasting for weight loss, guided by a certified nutrition consultant: honest numbers, clear safety rules and the phase afterwards.',
        tags: ['Gesundheit', 'Ratgeber', 'Astro'],
        image: 'wasserfasten.webp',
      },
      {
        name: 'SolarBalkon Ratgeber',
        nameEn: 'Balcony Solar Guide',
        url: 'https://freimoser.github.io/balkonkraftwerk-ratgeber/',
        domain: 'freimoser.github.io/balkonkraftwerk-ratgeber',
        description: 'Balkonkraftwerk kaufen, anmelden und Strom sparen: unabhängige Kaufberatung und Schritt-für-Schritt-Anleitungen für Mieter und Eigentümer.',
        descriptionEn: 'Buying, registering and saving with a balcony solar plant: independent buying advice and step-by-step guides for tenants and owners.',
        tags: ['Energie', 'Ratgeber'],
        image: 'solarbalkon.webp',
      },
      {
        name: 'Balkon bepflanzen',
        nameEn: 'Balcony Planting',
        url: 'https://freimoser.github.io/balkon-bepflanzen.de/',
        domain: 'freimoser.github.io/balkon-bepflanzen.de',
        description: 'Praxisnaher Ratgeber für Balkongärtner in Deutschland: welche Pflanzen zu Sonne, Schatten und Jahreszeit passen, vom Einsteiger-Tipp bis zum Profi-Trick.',
        descriptionEn: 'Hands-on guide for balcony gardeners in Germany: which plants suit sun, shade and season, from beginner tips to pro tricks.',
        tags: ['Garten', 'Ratgeber'],
        image: 'balkon-bepflanzen.webp',
      },
    ],
  },
  {
    id: 'apps',
    title: 'Apps & Tools',
    titleEn: 'Apps & Tools',
    intro: 'Kleine Anwendungen, die ein konkretes Problem lösen, meist ohne Konto und ohne Server. Die Viewer für medizinische Datenformate liegen nah an meiner Arbeit zu Interoperabilität bei Flexchange-Medical.',
    introEn: 'Small applications that solve one concrete problem, mostly without account or server. The viewers for medical data formats sit close to my interoperability work at Flexchange-Medical.',
    projects: [
      {
        name: 'Konfliktlotse',
        url: 'https://konfliktlotse.app/',
        domain: 'konfliktlotse.app',
        description: 'Konkrete Gesprächshilfe für Alltagskonflikte: Konflikt auswählen und Schritt für Schritt den richtigen Weg für das schwierige Gespräch finden.',
        descriptionEn: 'Practical help for everyday conflicts: pick your situation and find, step by step, the right way into the difficult conversation.',
        tags: ['App', 'Kommunikation'],
        image: 'konfliktlotse.webp',
        featured: true,
      },
      {
        name: 'FamilyTree Free',
        url: 'https://familytree-free.com/de/',
        domain: 'familytree-free.com',
        description: 'Stammbaum kostenlos erstellen, ohne Anmeldung. Der Familienbaum bleibt auf dem eigenen Gerät, keine Cloud, eine Datei als Sicherung.',
        descriptionEn: 'Build a family tree for free, without sign-up. The tree stays on your own device: no cloud, one file as backup.',
        tags: ['App', 'Privacy', 'Browser-only'],
        image: 'familytree-free.webp',
      },
      {
        name: 'Solvitalk',
        url: 'https://solvitalk.com/',
        domain: 'solvitalk.com',
        description: 'Spazieren gehen und dabei reden: 25 Minuten mit jemandem, den dasselbe Thema umtreibt, per Google Meet.',
        descriptionEn: 'Go for a walk and talk: 25 minutes with someone who cares about the same topic, via Google Meet.',
        tags: ['Community', 'Web-App'],
        image: 'solvitalk.webp',
      },
      {
        name: 'ICS Editor',
        url: 'https://freimoser.github.io/ics-editor/',
        domain: 'freimoser.github.io/ics-editor',
        description: 'ICS-Dateien und Google-Kalender-Exporte im Browser öffnen, bearbeiten, aufteilen und für den Import vorbereiten, auch bei Dateien über Googles 1-MB-Grenze. Kostenlos und ohne Upload.',
        descriptionEn: 'Open, edit, split and prepare ICS files and Google Calendar exports in the browser, including files above Google’s 1 MB import limit. Free, no upload.',
        tags: ['Tool', 'Kalender', 'Browser-only'],
        image: 'ics-editor.webp',
      },
      {
        name: 'LDT & BDT Viewer',
        url: 'https://freimoser.github.io/ldt-bdt-viewer/',
        domain: 'freimoser.github.io/ldt-bdt-viewer',
        description: 'LDT- und BDT-Dateien aus Labor und Praxissoftware im Browser öffnen, Laborwerte lesen, Fehler finden und anonymisieren. Kostenlos und ohne Upload.',
        descriptionEn: 'Open LDT and BDT files from labs and practice software in the browser, read lab values, find errors and anonymise. Free, no upload.',
        tags: ['Tool', 'Labordaten', 'Browser-only'],
        image: 'ldt-bdt-viewer.webp',
      },
      {
        name: 'E-Rechnung Klartext',
        url: 'https://freimoser.github.io/e-rechnung-klartext/',
        domain: 'freimoser.github.io/e-rechnung-klartext',
        description: 'XRechnung und ZUGFeRD lesbar anzeigen, prüfen, Fehlercodes verstehen und als PDF speichern. Kostenlos und ohne Upload.',
        descriptionEn: 'Display XRechnung and ZUGFeRD e-invoices in readable form, validate them, understand error codes and save as PDF. Free, no upload.',
        tags: ['Tool', 'E-Rechnung', 'Browser-only'],
        image: 'e-rechnung-klartext.webp',
      },
      {
        name: 'DICOM Viewer',
        url: 'https://freimoser.github.io/dicom-viewer/',
        domain: 'freimoser.github.io/dicom-viewer',
        description: 'Röntgen-, CT- und MRT-Bilder und ganze Radiologie-CDs im Browser ansehen, anonym als PNG oder JPG exportieren. Kostenlos und ohne Upload, mit Beispieldateien zum Ausprobieren.',
        descriptionEn: 'View X-ray, CT and MRI images and entire radiology CDs in the browser, export anonymously as PNG or JPG. Free, no upload, with sample files to try.',
        tags: ['Tool', 'Medizinische Bilder', 'Browser-only'],
        image: 'dicom-viewer.webp',
      },
      {
        name: 'CDA Viewer',
        url: 'https://freimoser.github.io/cda-viewer/',
        domain: 'freimoser.github.io/cda-viewer',
        description: 'Arztbriefe und Entlassbriefe im Format HL7 CDA R2 als lesbares Dokument im Browser anzeigen, mit Kopfdaten, Abschnitten und codierten Einträgen. Kostenlos und ohne Upload.',
        descriptionEn: 'Display doctor’s letters and discharge summaries in HL7 CDA R2 as a readable document in the browser, with header data, sections and coded entries. Free, no upload.',
        tags: ['Tool', 'Arztbrief', 'Browser-only'],
        image: 'cda-viewer.webp',
      },
      {
        name: 'Viewer für FHIR-Daten',
        nameEn: 'FHIR Viewer',
        url: 'https://freimoser.github.io/fhir-viewer/',
        domain: 'freimoser.github.io/fhir-viewer',
        description: 'FHIR-Ressourcen und Bundles als JSON oder XML lesbar anzeigen, Referenzen auflösen und FHIRPath-Ausdrücke testen. Kostenlos und ohne Upload.',
        descriptionEn: 'Display FHIR resources and bundles as readable JSON or XML, resolve references and test FHIRPath expressions. Free, no upload.',
        tags: ['Tool', 'FHIR', 'Browser-only'],
        image: 'fhir-viewer.webp',
      },
      {
        name: 'Viewer für HL7-v2-Nachrichten',
        nameEn: 'HL7 v2 Viewer',
        url: 'https://freimoser.github.io/hl7v2-viewer/',
        domain: 'freimoser.github.io/hl7v2-viewer',
        description: 'HL7-v2-Nachrichten (ADT, ORU, ORM) einfügen und in Segmente, Felder und Komponenten zerlegt lesen, anonymisieren und exportieren. Kostenlos und ohne Upload.',
        descriptionEn: 'Paste HL7 v2 messages (ADT, ORU, ORM) and read them broken down into segments, fields and components; anonymise and export. Free, no upload.',
        tags: ['Tool', 'HL7', 'Browser-only'],
        image: 'hl7v2-viewer.webp',
      },
      {
        name: 'KinoTom',
        url: 'https://freimoser.github.io/kinotom/',
        domain: 'freimoser.github.io/kinotom',
        description: 'Kuratierter Katalog frei zugänglicher Filme: Kurzfilme, Open Movies und KI-Filme zum direkten Anschauen.',
        descriptionEn: 'A curated catalogue of freely available films: short films, open movies and AI films to watch right away.',
        tags: ['Katalog', 'Filme', 'Open Movies'],
        image: 'kinotom.webp',
      },
      {
        name: 'Journey Journal',
        url: 'https://freimoser.github.io/journey-journal-web/',
        domain: 'freimoser.github.io/journey-journal-web',
        description: 'Privates Tagebuch für die eigene Körper-Transformation: tägliche Foto- und Video-Check-ins, automatisch im eigenen Google Drive gesichert, nie in der Handy-Galerie.',
        descriptionEn: 'A private diary for your own body transformation: daily photo and video check-ins, backed up to your own Google Drive, never in the phone gallery.',
        tags: ['App', 'Privacy', 'Google Drive'],
        image: 'journey-journal.webp',
      },
      {
        name: 'Easy Photo Editor',
        url: 'https://freimoser.github.io/easy-photo-editor/',
        domain: 'freimoser.github.io/easy-photo-editor',
        description: 'Druckfertige Collagen für Fotoabzüge (dm, Photobook oder eigene Maße) direkt im Browser, ohne Upload.',
        descriptionEn: 'Print-ready collages for photo prints (dm, Photobook or custom sizes) right in the browser, no upload.',
        tags: ['Tool', 'Browser-only'],
        image: 'easy-photo-editor.webp',
      },
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming & Daten',
    titleEn: 'Gaming & Data',
    intro: 'Datenprojekte rund um Videospiele.',
    introEn: 'Data projects around video games.',
    projects: [
      {
        name: 'MyNextGameFinder',
        url: 'https://nextgamefinder.org/',
        domain: 'nextgamefinder.org',
        description: 'Acht Fragen zu Stimmung, Zeit und Geschmack, danach Spielempfehlungen, die wirklich zum Abend passen.',
        descriptionEn: 'Eight questions about mood, time and taste, then game recommendations that actually fit your evening.',
        tags: ['Gaming', 'Empfehlungen', 'Next.js'],
        image: 'nextgamefinder.webp',
        featured: true,
      },
      {
        name: 'Meta Awards',
        url: 'https://metaawards.org/',
        domain: 'metaawards.org',
        description: 'Welches Spiel hat wirklich Game of the Year gewonnen? Rund 9.000 GOTY-Awards von über 3.000 Medien aus 100 Ländern, Jahr für Jahr gezählt.',
        descriptionEn: 'Which game really won Game of the Year? Around 9,000 GOTY awards from over 3,000 outlets in 100 countries, counted year by year.',
        tags: ['Gaming', 'Datenbank', 'Python'],
        image: 'metaawards.webp',
        featured: true,
      },
    ],
  },
];

export const allProjects = groups.flatMap((g) => g.projects);
export const featuredProjects = allProjects.filter((p) => p.featured);

/** Übersetzungen der Tags. Nicht aufgeführte Tags sind in beiden Sprachen gleich. */
const TAGS_EN: Record<string, string> = {
  Daten: 'Data',
  Tiermedizin: 'Veterinary',
  'Praxis-IT': 'Practice IT',
  Marktübersicht: 'Market overview',
  Ratgeber: 'Guide',
  Rechner: 'Calculators',
  Gesundheit: 'Health',
  'Kamera-App': 'Camera app',
  Energie: 'Energy',
  Garten: 'Garden',
  Kommunikation: 'Communication',
  Kalender: 'Calendar',
  Labordaten: 'Lab data',
  'Medizinische Bilder': 'Medical imaging',
  Arztbrief: 'Clinical documents',
  Katalog: 'Catalogue',
  Filme: 'Films',
  Empfehlungen: 'Recommendations',
  Datenbank: 'Database',
};

export const localize = (p: Project, lang: 'de' | 'en') => ({
  ...p,
  name: lang === 'en' ? p.nameEn ?? p.name : p.name,
  description: lang === 'en' ? p.descriptionEn : p.description,
  tags: lang === 'en' ? p.tags.map((t) => TAGS_EN[t] ?? t) : p.tags,
});

export const browserOnlyCount = allProjects.filter((p) => p.tags.includes('Browser-only')).length;
