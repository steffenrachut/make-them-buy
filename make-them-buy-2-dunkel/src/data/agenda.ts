import megafon from '../assets/agenda/tag-1-megafon-hell.jpg';
import tickets from '../assets/agenda/tag-2-tickets-hell.jpg';
import magnet from '../assets/agenda/tag-3-magnet-hell.jpg';

// Copy 1:1 aus Figma 803:973. Tag 4, Tag 5 und alle Daten sind Platzhalter.
const platzhalter = (n: number) => [
	`<b>Platzhalter:</b> Wie du hier den ersten Lernpunkt von Tag ${n} beschreibst – in etwa dieser Länge, mit einem Kernbegriff.`,
	`<b>Platzhalter:</b> Der zweite Punkt von Tag ${n} erklärt, was die Teilnehmerin konkret mitnimmt und warum das ihr Business verändert – ungefähr so lang wie hier.`,
	`<b>Platzhalter:</b> Der dritte Punkt von Tag ${n} schließt mit einem klaren Ergebnis ab, das sie nach diesem Tag umsetzen kann (Text folgt von Verena & Steffen).`,
];
export const tage = [
	{ titel: 'Die Sichtbarkeitslüge', bild: megafon, alt: 'Rotes Megafon', punkte: [
		'Erfahre, warum du trotz Content, „Sichtbarkeit“ <b>keine Planbarkeit</b> hast – und warum die Gurus daran Schuld sind.',
		'<b>Die unbequeme Wahrheit</b> darüber, warum Menschen wirklich bei dir kaufen – und warum 90 % deines Contents komplett ignoriert wird (auch in Webinaren & Workshops).',
		'Du lernst die unsichtbaren <b>Trust Cycles</b> kennen, die darüber entscheiden, wann Menschen kaufen – und wie Top Female Brands genau diese Momente nutzen, um in wenigen Tagen mehr zu verdienen als andere in Monaten.',
	] },
	{ titel: 'Das 5-Day Cashflow System™', bild: tickets, alt: 'Fünf rote Tickets, mit einer Büroklammer zusammengehalten', punkte: [
		'Wie du <b>in wenigen Tagen mehr Nachfrage</b> aufbaust als die meisten in Wochen – ohne täglich online zu sein oder auszubrennen.',
		'Der exakte Ablauf, mit dem <b>Cashflow-Challenges</b> aus Aufmerksamkeit Vertrauen machen – und aus Vertrauen zahlende Kunden (Bye-bye Hoffnungsmarketing).',
		'<b>Exklusiver Funnel-Breakdown</b> der SHEVOLUTION: Wie Verena mit einer einzigen Cashflow-Challenge in nur 7 Tagen <b>1 Mio. Euro</b> generiert hat – und wie du ihre Learnings für dein Business nutzt.',
	] },
	{ titel: 'Deine neue Lead-Attraction Engine', bild: magnet, alt: 'Roter Hufeisenmagnet', punkte: [
		'Wie du <b>planbar qualifizierte Leads</b> in deine Challenges bringst – ohne ständig neue Inhalte zu produzieren.',
		'Wie du mit einem super-simplen Meta Ads Setup aus dem Content-Hamsterrad ausbrichst und den <b>Grundstein für 7-stellige Jahresumsätze</b> legst (und dabei deutlich weniger arbeitest als jetzt).',
		'Wie aus Challenge-Teilnehmern <b>High-Ticket-Käufer</b> werden – ohne Druck, ohne Hardselling und ohne diese unangenehmen „Jetzt musst du kaufen“-Momente.',
	] },
	{ titel: '[Platzhalter] Modultitel für Tag 4', bild: null, alt: '', punkte: platzhalter(4) },
	{ titel: '[Platzhalter] Modultitel für Tag 5', bild: null, alt: '', punkte: platzhalter(5) },
];

