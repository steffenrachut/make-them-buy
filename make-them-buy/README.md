# Make Them Buy – Landingpage

Landingpage der 5-Tage-Challenge „Make Them Buy" (1. bis 5. Februar 2027), gebaut mit [Astro](https://astro.build).

## Lokal starten

```
npm install
npm run dev
```

`npm run build` erzeugt die fertige Seite im Ordner `dist/`. Das sind normale Dateien, die auf Vercel oder jedem Webspace laufen.

## Aufbau

- `src/pages/index.astro`: die Seite, setzt die Abschnitte zusammen.
- `src/components/`: je Abschnitt eine Desktop-Fassung (`Hero.astro`) und eine Handy-Fassung (`MHero.astro`). Unter 900 px Breite ist die Handy-Fassung sichtbar, darüber die Desktop-Fassung.
- `src/layouts/Base.astro`: Grundgerüst, Schriften, Button-Stil und der Countdown.
- `src/assets/`: die Bilder. Astro rechnet sie beim Bauen in passende Größen um.

## Noch offen

- Platzhalter in eckigen Klammern: `[UHRZEIT]`, `[GESAMTWERT]`, `[WERT]`, `[BONUS 1]`, `[BONUS 2]`, `[NISCHE]`, `[DAUER PRO TAG]`, `[REGELUNG ZU AUFZEICHNUNGEN]`.
- Die drei Porträts an der Wand sind Platzhalterbilder und müssen vor dem Launch durch echte, freigegebene Fotos ersetzt werden.
- Die Buttons führen bisher nur zum Abschnitt „Dein Platz am Tisch". Das Anmeldeformular fehlt noch.
- Impressum, Datenschutz und AGB sind noch nicht verlinkt.
- Tracking und Cookie-Abfrage fehlen noch.
- Die Startzeit des Countdowns steht in `src/layouts/Base.astro` und ist vorläufig auf Mitternacht gesetzt.
- In `src/layouts/Base.astro` steht `noindex`. Vor dem Launch entfernen.
