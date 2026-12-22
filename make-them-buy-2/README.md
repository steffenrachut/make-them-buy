# Make. Them. Buy. – Landingpage, Version 2

Zweite Fassung der Landingpage, gebaut mit [Astro](https://astro.build). Unabhängig vom Ordner `make-them-buy`.

## Lokal starten

```
npm install
npm run dev
```

`npm run build` erzeugt die fertige Seite im Ordner `dist/`.

## Vorschau auf Vercel

Eigenes Projekt aus diesem Repo anlegen und als „Root Directory“ `make-them-buy-2` wählen.

- `/` Hauptfassung (erste zwei Sektionen dunkel)
- `/hell/` helle Fassung zum Vergleich
- `/hell-1/` helle Fassung „Roter Faden“
- `/hell-2/` helle Fassung „Tageslicht“

## Aufbau

- `src/components/Seite.astro`: Reihenfolge der Sektionen
- `src/components/sektionen/`: eine Datei je Sektion
- `src/data/event.ts`: Termin und Ticket-Link (Platzhalter)
- `src/layouts/Base.astro`: Grundgerüst, enthält `noindex` (vor dem Launch entfernen)
