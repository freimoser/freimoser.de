import { allProjects, groups } from './projects';

// Einzige Quelle für den sichtbaren FAQ-Bereich UND das FAQPage-Schema.
// Google verlangt, dass FAQ-Markup exakt dem entspricht, was auf der Seite
// steht. Beides aus demselben Array zu rendern ist die einzige Variante,
// bei der das auch in zwei Jahren noch stimmt.

export interface FaqItem {
  /** Frage, so wie sie jemand tatsächlich stellen würde. */
  q: string;
  /** Antwort als reiner Text: ohne Markup, damit sichtbarer Text und
   *  acceptedAnswer.text zeichengenau identisch sind. */
  a: string;
  /** Optionaler weiterführender Link. Gehört bewusst nicht ins Schema. */
  link?: { href: string; label: string };
}

const anzahlProjekte = allProjects.length;
const anzahlGruppen = groups.length;
const anzahlBrowserTools = allProjects.filter((p) =>
  p.tags.includes('Browser-only'),
).length;

// Zahlen unter 13 werden im Deutschen ausgeschrieben.
const ZAHLWORT = [
  'null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs',
  'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf',
];
const zahl = (n: number) => ZAHLWORT[n] ?? String(n);

const faqItemsDe: FaqItem[] = [
  {
    q: 'Wer ist S. Thomas Freimoser?',
    a:
      'Ich bin S. Thomas Freimoser, AI Engineer und bootstrapped Unternehmer aus München. ' +
      'Hauptberuflich verantworte ich als VP Data Analytics & Automation bei Petleo die ' +
      'Datenstrategie und die Automatisierungs-Pipelines des Unternehmens. Daneben baue und ' +
      `betreibe ich ${anzahlProjekte} eigene Websites, Apps und Datenprojekte in Eigenregie. ` +
      'Der rote Faden ist dabei immer derselbe: künstliche Intelligenz und saubere Daten so ' +
      'einsetzen, dass am Ende messbar Zeit oder Geld gespart wird.',
    link: { href: 'ueber-mich/', label: 'Mehr über mich' },
  },
  {
    q: 'Was macht ein VP Data Analytics & Automation?',
    a:
      'Die Rolle verbindet zwei Dinge, die in vielen Unternehmen getrennt voneinander laufen: ' +
      'Auswertung und Ausführung. Analytics heißt, die Zahlen eines Unternehmens verlässlich und ' +
      'an einer Stelle verfügbar zu machen, von der Datenquelle über die Pipeline bis zu dem ' +
      'Bericht, auf den sich eine Entscheidung wirklich stützen lässt. Automation heißt, die ' +
      'wiederkehrenden Arbeitsschritte dahinter abzulösen, heute zunehmend mit LLM-Agenten. ' +
      'Bei Petleo verantworte ich beides, von der Architektur bis zum laufenden Betrieb.',
  },
  {
    q: 'Welche Projekte betreibt S. Thomas Freimoser?',
    a:
      `Aktuell ${anzahlProjekte} eigene Projekte in ${zahl(anzahlGruppen)} Themenbereichen: ` +
      'Tiermedizin & Digital Health, Ratgeber & Wissen, Apps & Tools sowie Gaming & Daten. ' +
      'Dazu gehören unter anderem BierDurst, mein reichweitenstärkstes Projekt rund um Bier in ' +
      'Deutschland, Meta Awards mit rund 9.000 Game-of-the-Year-Auszeichnungen von über 3.000 ' +
      'Medien aus 100 Ländern, Tiermedizin in Zahlen mit belegten Branchendaten und einem ' +
      'Diagramm-Studio sowie eine Reihe von Viewern für medizinische Datenformate.',
    link: { href: 'projekte/', label: 'Alle Projekte ansehen' },
  },
  {
    q: 'Welche KI-Modelle nutzt du für deine Projekte?',
    a:
      'Ich arbeite bewusst modellübergreifend und wechsle je nach Aufgabe: Claude von Anthropic, ' +
      'GPT von OpenAI, Gemini von Google, Grok von xAI und Kimi von Moonshot, dazu Agenten-' +
      'Werkzeuge wie Devin und OpenCode sowie OpenRouter als gemeinsamen Zugang. Kein Modell ist ' +
      'in allem das beste: Umfangreiche Code-Umbauten, lange Recherchen und schnelle ' +
      'Klassifizierungen haben jeweils einen anderen Gewinner. Gebaut sind die Projekte selbst ' +
      'mit Python, TypeScript, Astro, React, Next.js und SQL.',
  },
  {
    q: 'Warum laufen so viele deiner Werkzeuge vollständig im Browser?',
    a:
      'Weil die Daten, um die es geht, niemanden sonst etwas angehen. ' +
      `${zahl(anzahlBrowserTools).charAt(0).toUpperCase()}${zahl(anzahlBrowserTools).slice(1)} ` +
      'meiner Tools verarbeiten die Datei ausschließlich lokal im Browser: kein Konto, kein ' +
      'Server, kein Upload. Ein Arztbrief, ein Laborbefund, eine Röntgenaufnahme oder ein ' +
      'Stammbaum verlässt dabei zu keinem Zeitpunkt das eigene Gerät. Technisch möglich ist das, ' +
      'weil moderne Browser Dateien selbst lesen und verarbeiten können, es also schlicht keine ' +
      'Gegenstelle braucht. Das vereinfacht nebenbei den Datenschutz erheblich: Was das Gerät nie ' +
      'verlässt, kann auch nicht abfließen.',
  },
  {
    q: 'Welche medizinischen Datenformate decken deine Viewer ab?',
    a:
      'Sechs Formate aus Praxis, Labor und Klinik: GDT (Gerätedatentransfer), LDT und BDT (Labor- ' +
      'und Behandlungsdatentransfer), HL7 v2 mit ADT-, ORU- und ORM-Nachrichten, FHIR mit ' +
      'Ressourcen, Bundles und FHIRPath-Tests, HL7 CDA R2 für Arzt- und Entlassbriefe sowie DICOM ' +
      'für Röntgen, CT, MRT und komplette Radiologie-CDs. Jeder Viewer zeigt die Datei lesbar an, ' +
      'hilft beim Finden von Fehlern und kann anonymisiert exportieren. Dazu kommt E-Rechnung ' +
      'Klartext für XRechnung und ZUGFeRD: anderes Fachgebiet, gleiches Prinzip.',
    link: { href: 'projekte/#apps', label: 'Zu den Tools' },
  },
  {
    q: 'Was kosten die Tools, und braucht man ein Konto?',
    a:
      'Sie sind kostenlos und ohne Anmeldung nutzbar: keine Registrierung, keine Testphase, keine ' +
      'Paywall. Möglich ist das, weil die Werkzeuge als statische Seiten ausgeliefert werden und ' +
      'die eigentliche Arbeit im Browser der Nutzerin oder des Nutzers stattfindet. Ohne einen ' +
      'Server, der Dateien entgegennimmt, verarbeitet und speichert, entstehen kaum laufende ' +
      'Kosten, die jemand tragen müsste.',
  },
  {
    q: 'Wie nimmt man Kontakt auf?',
    a:
      'Am direktesten über ein 30-minütiges Gespräch, das sich über Calendly buchen lässt. ' +
      'Schriftlich am schnellsten über LinkedIn oder X/Twitter, dort antworte ich in der Regel ' +
      'innerhalb von 24 Stunden. Die E-Mail-Adresse steht im Impressum, Code und offene Projekte ' +
      'liegen auf GitHub unter github.com/freimoser. Über Austausch zu KI-Projekten, ' +
      'Automatisierung und Datenformaten im Gesundheitswesen freue ich mich besonders.',
    link: { href: 'kontakt/', label: 'Kontaktwege ansehen' },
  },
];

// Englische Fassung. Inhaltlich identisch, Links zeigen auf die /en/-Seiten.
const faqItemsEn: FaqItem[] = [
  {
    q: 'Who is S. Thomas Freimoser?',
    a:
      'I am S. Thomas Freimoser, an AI engineer and bootstrapped entrepreneur based in Munich. ' +
      'In my day job as VP Data Analytics & Automation at Petleo I own the company’s data ' +
      `strategy and automation pipelines. On the side I build and run ${anzahlProjekte} websites, ` +
      'apps and data projects of my own. The common thread is always the same: using artificial ' +
      'intelligence and clean data so that, in the end, time or money is measurably saved.',
    link: { href: 'en/about/', label: 'More about me' },
  },
  {
    q: 'What does a VP Data Analytics & Automation do?',
    a:
      'The role joins two things that run separately in many companies: analysis and execution. ' +
      'Analytics means making a company’s numbers reliable and available in one place, from the ' +
      'data source through the pipeline to the report a decision can actually rest on. ' +
      'Automation means replacing the recurring work behind it, increasingly with LLM agents. ' +
      'At Petleo I am responsible for both, from architecture to day-to-day operations.',
  },
  {
    q: 'Which projects does S. Thomas Freimoser run?',
    a:
      `Currently ${anzahlProjekte} projects of my own in ${anzahlGruppen} areas: veterinary & ` +
      'digital health, guides & knowledge, apps & tools, and gaming & data. They include ' +
      'BierDurst, my project with the widest reach, all about beer in Germany; Meta Awards with ' +
      'around 9,000 Game of the Year awards from over 3,000 outlets in 100 countries; Tiermedizin ' +
      'in Zahlen with sourced industry data and a chart studio; and a series of viewers for ' +
      'medical data formats.',
    link: { href: 'en/projects/', label: 'See all projects' },
  },
  {
    q: 'Which AI models do you use for your projects?',
    a:
      'I deliberately work across models and switch depending on the task: Claude by Anthropic, ' +
      'GPT by OpenAI, Gemini by Google, Grok by xAI and Kimi by Moonshot, plus agent tools such as ' +
      'Devin and OpenCode, with OpenRouter as a shared gateway. No model is best at everything: ' +
      'large code refactors, long research and fast classification each have a different winner. ' +
      'The projects themselves are built with Python, TypeScript, Astro, React, Next.js and SQL.',
  },
  {
    q: 'Why do so many of your tools run entirely in the browser?',
    a:
      'Because the data involved is nobody else’s business. ' +
      `${anzahlBrowserTools} of my tools process the file exclusively in the browser: no account, ` +
      'no server, no upload. A doctor’s letter, a lab report, an X-ray or a family tree never ' +
      'leaves your own device. This works because modern browsers can read and process files ' +
      'themselves, so there is simply no need for a server on the other end. It also makes data ' +
      'protection much simpler: what never leaves the device cannot leak.',
  },
  {
    q: 'Which medical data formats do your viewers cover?',
    a:
      'Six formats from practice, lab and hospital: GDT (device data transfer), LDT and BDT (lab ' +
      'and treatment data transfer), HL7 v2 with ADT, ORU and ORM messages, FHIR with resources, ' +
      'bundles and FHIRPath tests, HL7 CDA R2 for doctor’s letters and discharge summaries, and ' +
      'DICOM for X-ray, CT, MRI and complete radiology CDs. Each viewer displays the file in ' +
      'readable form, helps find errors and can export anonymised data. On top of that, ' +
      'E-Rechnung Klartext handles XRechnung and ZUGFeRD e-invoices: different field, same idea.',
    link: { href: 'en/projects/#apps', label: 'Go to the tools' },
  },
  {
    q: 'What do the tools cost, and do I need an account?',
    a:
      'They are free and work without sign-up: no registration, no trial, no paywall. That is ' +
      'possible because the tools are delivered as static pages and the actual work happens in ' +
      'the user’s browser. Without a server that receives, processes and stores files, there are ' +
      'hardly any running costs anyone would have to cover.',
  },
  {
    q: 'How can I get in touch?',
    a:
      'Most directly by booking a 30-minute call via Calendly. In writing, fastest via LinkedIn or ' +
      'X/Twitter, where I usually reply within 24 hours. My email address is in the legal notice, ' +
      'and code and open projects are on GitHub at github.com/freimoser. I especially enjoy ' +
      'exchanges about AI projects, automation and data formats in healthcare.',
    link: { href: 'en/contact/', label: 'See contact options' },
  },
];

export const faqItems = (lang: 'de' | 'en'): FaqItem[] => (lang === 'en' ? faqItemsEn : faqItemsDe);

/** mainEntity für das FAQPage-Schema, wortgleich zum sichtbaren Text. */
export const faqMainEntity = (lang: 'de' | 'en') =>
  faqItems(lang).map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  }));
