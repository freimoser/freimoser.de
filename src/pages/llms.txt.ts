import type { APIRoute } from 'astro';
import { groups } from '../data/projects';
import { faqItems } from '../data/faq';

// llms.txt nach der Konvention von https://llmstxt.org
// Bewusst als Endpoint und nicht als Datei in public/: so stammen die
// Projektlinks aus derselben Quelle wie die Seite /projekte/ und können
// nicht auseinanderlaufen.

const SITE = 'https://freimoser.de';

const seiten = [
  ['Startseite', '/', 'Überblick über Schwerpunkte und die wichtigsten Projekte.'],
  ['Projekte', '/projekte/', 'Alle Projekte nach Themen sortiert, jeweils mit Beschreibung und Link.'],
  ['Über mich', '/ueber-mich/', 'Hintergrund, beruflicher Schwerpunkt, Tech-Stack und eingesetzte KI-Werkzeuge.'],
  ['Kontakt', '/kontakt/', 'Kontaktwege, Terminbuchung über Calendly und Profile.'],
  ['English: Home', '/en/', 'English version of the home page, including the FAQ.'],
  ['English: Projects', '/en/projects/', 'All projects with English descriptions.'],
  ['English: About', '/en/about/', 'Background, focus areas and tools, in English.'],
  ['English: Contact', '/en/contact/', 'Contact options and call booking, in English.'],
];

const zeile = (titel: string, url: string, text: string) => `- [${titel}](${url}): ${text}`;

export const GET: APIRoute = () => {
  const anzahl = groups.reduce((n, g) => n + g.projects.length, 0);

  const teile: string[] = [
    '# S. Thomas Freimoser',
    '',
    '> Operator und Gründer aus München, Digital Health & SaaS. Interim COO bei Petleo, ' +
      'Co-Founder und Geschäftsführer der Flexchange-Medical GmbH (Interoperabilität für ' +
      `Praxissoftware, Labore und Digital-Health-Apps) und Betreiber von ${anzahl} eigenen ` +
      'Websites, Apps und Datenprojekten.',
    '',
    'Werdegang: seit 2010 in Healthcare-IT (P&L EDV Systeme, SC Service Concept, MicroNova), ' +
      '2019–2021 TeleClinic (Abrechnung & technischer Betrieb), seit 2019 Flexchange-Medical, ' +
      'seit 2021 Petleo (Chief Customer Officer, COO, VP Data Analytics & Automation, seit ' +
      '10/2025 Interim COO und Advisory Board).',
    '',
    'Schwerpunkte sind Skalierung von Betrieb und Teams, KI-gestützte Automatisierung, LLM-Agenten sowie ' +
      'Praxis-IT und Datenformate im Gesundheits- und Veterinärbereich (GDT, LDT/BDT, HL7 v2, ' +
      'FHIR, CDA, DICOM). Ein Großteil der Werkzeuge läuft vollständig im Browser: ohne Konto, ' +
      'ohne Server und ohne Datei-Upload. Die Website ist zweisprachig: Deutsch unter /, Englisch unter /en/.',
    '',
    '## Website',
    '',
    ...seiten.map(([t, p, d]) => zeile(t, `${SITE}${p}`, d)),
  ];

  for (const g of groups) {
    teile.push('', `## ${g.title}`, '', `${g.intro}`, '');
    for (const p of g.projects) {
      teile.push(zeile(p.name, p.url, p.description));
    }
  }

  // Die Fragen stammen aus derselben Quelle wie der sichtbare FAQ-Bereich der
  // Startseite. Als Liste formatiert, damit die Struktur der llms.txt-Konvention
  // (H2 + Liste) erhalten bleibt.
  teile.push('', '## Häufige Fragen', '');
  for (const f of faqItems('de')) {
    teile.push(`- **${f.q}** ${f.a}`);
  }

  teile.push(
    '',
    '## Optional',
    '',
    zeile('Impressum', `${SITE}/impressum/`, 'Anbieterkennzeichnung nach § 5 DDG.'),
    zeile('Datenschutz', `${SITE}/datenschutz/`, 'Datenschutzerklärung der Website.'),
    '',
  );

  return new Response(teile.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
