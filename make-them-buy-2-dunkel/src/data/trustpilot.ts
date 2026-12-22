// Zahlen von Trustpilot. Beim Bauen der Seite frisch geholt, sonst gelten die festen Werte (Stand 22.12.2026).
// Quelle: gleiche Kennung wie im TrustBox-Widget auf social-academy.at. Besucher laden dabei nichts von Trustpilot.
let wert = 4.8, anzahl = 293;
try {
	const r = await fetch('https://widget.trustpilot.com/trustbox-data/53aa8807dec7e10d38f59f32?businessUnitId=6225f8827b7f411253cbddb8&locale=de-DE', { signal: AbortSignal.timeout(4000) });
	const b = (await r.json()).businessUnit;
	if (b.trustScore > 0 && b.numberOfReviews.total > 0) { wert = b.trustScore; anzahl = b.numberOfReviews.total; }
} catch { /* offline: feste Werte */ }
export const trustpilot = { wert: wert.toLocaleString('de-DE', { minimumFractionDigits: 1 }), anzahl, link: 'https://de.trustpilot.com/review/social-academy.at' };
