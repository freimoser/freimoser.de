// Werdegang — Quelle: LinkedIn-Profil (Stand Dezember 2026).
// Eine Quelle für die Zeitleiste auf der Über-mich-Seite und das Person-Schema.

import type { Lang } from '../i18n';

export interface Role {
  title: string;
  titleEn?: string;
  from: string; // YYYY-MM
  to?: string; // YYYY-MM, leer = aktuell
}

export interface Station {
  org: string;
  url?: string;
  place: { de: string; en: string };
  roles: Role[];
  summary: { de: string; en: string };
  points: { de: string[]; en: string[] };
}

export const career: Station[] = [
  {
    org: 'Petleo',
    place: { de: 'München · remote', en: 'Munich · remote' },
    roles: [
      { title: 'Interim Chief Operating Officer', from: '2025-10' },
      { title: 'Mitglied des Advisory Boards', titleEn: 'Member of the Board of Advisors', from: '2024-06' },
      { title: 'VP Data Analytics & Automation', from: '2024-06', to: '2025-09' },
      { title: 'Chief Operating Officer', from: '2022-01', to: '2024-06' },
      { title: 'Chief Customer Officer & Late Co-Founder', from: '2021-09', to: '2022-01' },
    ],
    summary: {
      de: 'Software für Tierarztpraxen. Als Late Co-Founder eingestiegen, persönlich investiert und vom gründergeführten Start-up zu einer Organisation mit rund 30 Mitarbeitenden skaliert.',
      en: 'Software for veterinary practices. Joined as a late co-founder, invested personally and scaled it from a founder-led start-up to an organisation of around 30 people.',
    },
    points: {
      de: [
        'Erste Finanzierungsrunde über 500.000 € mit gesichert, Customer Success und Support aufgebaut',
        'Als COO verantwortlich für Customer Success, Support, Finanzen, HR und Liquiditätsplanung',
        'Kundenbetrieb in DACH skaliert, ohne dass das Team im gleichen Maß wachsen musste',
        'Petleo zum AI-first-Unternehmen umgebaut und petleo.ai als strategisches Produkt mit etabliert',
        'Seit Oktober 2025 erneut Interim COO: Finanzierung gesichert, stabilisiert, Kurs auf Profitabilität',
      ],
      en: [
        'Helped secure the first €500k funding round, built customer success and support',
        'As COO responsible for customer success, support, finance, HR and liquidity planning',
        'Scaled customer operations across DACH without headcount growing at the same rate',
        'Led the shift to an AI-first company and helped establish petleo.ai as a strategic product',
        'Interim COO again since October 2025: secured funding, stabilised the company, steered toward profitability',
      ],
    },
  },
  {
    org: 'Flexchange-Medical GmbH',
    place: { de: 'remote-first', en: 'remote-first' },
    roles: [{ title: 'Co-Founder & Geschäftsführer', titleEn: 'Co-Founder & Managing Director', from: '2019-09' }],
    summary: {
      de: 'Bootstrapped Health-Tech: Interoperabilitäts-Infrastruktur für Digital-Health-Anwendungen, Labore und Praxissoftware. Ohne Risikokapital gegründet, profitabel seit dem ersten vollen Geschäftsjahr.',
      en: 'Bootstrapped health tech: interoperability infrastructure for digital health apps, laboratories and practice software. Built without venture capital, profitable since its first full year.',
    },
    points: {
      de: [
        'Produktidee, Geschäftsmodell und Positionierung selbst entwickelt',
        'Technologie im Einsatz in mehr als 2.000 Arztpraxen',
        'Verteiltes Team aus rund 10 Mitarbeitenden und externen Fachleuten',
        'Enterprise-Vertrieb, Partnerschaften und Go-to-Market in eigener Verantwortung',
      ],
      en: [
        'Developed the product concept, business model and positioning',
        'Technology in use at more than 2,000 medical practices',
        'Distributed team of around 10 employees and external specialists',
        'Own enterprise sales, partnerships and go-to-market',
      ],
    },
  },
  {
    org: 'TeleClinic',
    place: { de: 'München', en: 'Munich' },
    roles: [
      { title: 'Billing & Technical Operations Manager', from: '2019-04', to: '2021-09' },
      { title: 'Freelancer IT-Infrastruktur', titleEn: 'Freelancer, IT infrastructure', from: '2018-12', to: '2019-03' },
    ],
    summary: {
      de: 'Abrechnung und technischen Betrieb für den Schritt der Telemedizin in die gesetzliche Krankenversicherung aufgebaut.',
      en: 'Built billing and technical operations for the telemedicine provider’s move into German statutory health insurance.',
    },
    points: {
      de: [
        'Go-to-Market-Strategie für Leistungen in der GKV entwickelt',
        'Abrechnungslogik und Erstattungsprozesse mit den Kassenärztlichen Vereinigungen umgesetzt',
        'Team für medizinische Abrechnung aufgebaut und geführt',
      ],
      en: [
        'Developed the go-to-market strategy for statutory health insurance services',
        'Implemented billing logic and reimbursement processes with German health insurance associations',
        'Built and led the medical billing team',
      ],
    },
  },
  {
    org: 'MicroNova · SC Service Concept · P&L EDV Systeme',
    place: { de: 'München & Unterschleißheim', en: 'Munich & Unterschleissheim' },
    roles: [
      { title: 'Specialist Customer Success eHealth', from: '2017-11', to: '2019-04' },
      { title: 'Lead Project Executive eHealth Solutions', from: '2015-09', to: '2017-11' },
      { title: 'Project Executive eHealth Solutions', from: '2013-09', to: '2015-09' },
      { title: 'Technical Lead', from: '2012-01', to: '2013-09' },
      { title: 'EDV-Techniker', titleEn: 'IT Technician', from: '2010-07', to: '2011-12' },
    ],
    summary: {
      de: 'Neun Jahre Healthcare-IT von der Pike auf: direkt aus der Berufsschule in die Praxis-EDV, später technische Leitung und eHealth-Projekte bis zur Interoperabilitätsplattform ViViAN.',
      en: 'Nine years of healthcare IT from the ground up: straight from vocational school into practice IT, later technical lead and eHealth projects up to the ViViAN interoperability platform.',
    },
    points: {
      de: [
        'Praxissoftware, Datenmigrationen, Schulungen und Support für Arztpraxen',
        'Einführung von VisioDoc, später ViViAN, mitgestaltet',
        'Komplexe Healthcare-IT-Projekte und Kundenbeziehungen verantwortet',
        'Parallel dazu in Vollzeit den Abschluss als staatlich geprüfter Informatiktechniker gemacht',
      ],
      en: [
        'Practice software, data migrations, training and support for medical practices',
        'Helped roll out VisioDoc, which later became ViViAN',
        'Led complex healthcare IT projects and customer relationships',
        'Completed a full-time qualification as a state-certified IT engineer alongside',
      ],
    },
  },
];

export interface Education {
  title: { de: string; en: string };
  school: string;
  years: string;
  note?: { de: string; en: string };
}

export const education: Education[] = [
  {
    title: { de: 'Staatlich geprüfter Informatiktechniker', en: 'State-certified IT engineer (Informatiktechniker)' },
    school: 'GBS-Technikum',
    years: '2013 – 2015',
    note: {
      de: 'DQR/EQR-Niveau 6, dieselbe Niveaustufe wie ein Bachelor. Softwareentwicklung, Systemtechnik und technische Projektleitung.',
      en: 'EQF/DQR level 6, the same level as a bachelor’s degree. Software development, systems engineering and technical project leadership.',
    },
  },
  {
    title: { de: 'Staatlich geprüfter technischer Assistent für Informatik', en: 'State-certified technical assistant in computer science' },
    school: 'GBS Berufsschule',
    years: '2008 – 2010',
  },
];

export const volunteering = {
  title: { de: 'Mentor beim #WirVsVirus-Hackathon', en: 'Mentor at the #WirVsVirus hackathon' },
  years: '2020',
  note: {
    de: 'Hackathon und Umsetzungsprogramm gemeinsam mit der Bundesregierung in der Corona-Krise.',
    en: 'Hackathon and implementation programme run with the German federal government during the Covid-19 crisis.',
  },
};

const MONTHS = {
  de: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sep.', 'Okt.', 'Nov.', 'Dez.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const fmt = (ym: string, lang: Lang) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[lang][m - 1]} ${y}`;
};

export const period = (r: Role, lang: Lang) =>
  `${fmt(r.from, lang)} – ${r.to ? fmt(r.to, lang) : lang === 'de' ? 'heute' : 'present'}`;

export const roleTitle = (r: Role, lang: Lang) => (lang === 'en' && r.titleEn ? r.titleEn : r.title);

/** Jahre in Healthcare-IT & Digital Health seit dem Berufseinstieg. */
// Einstieg im Juli 2010: Vor Juli zählt das laufende Jahr noch nicht als voll.
const now = new Date();
export const yearsInHealthIt = now.getUTCFullYear() - 2010 - (now.getUTCMonth() < 6 ? 1 : 0);
