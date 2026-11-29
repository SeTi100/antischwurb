# Rollback der Live-Seite (L-06)

**Wann:** Die Live-Seite unter <https://antischwurb.seti100m.workers.dev/> ist nach einem Merge kaputt (leere Seite, falsche Inhalte, fehlende Header) und eine Korrektur dauert länger als ein paar Minuten. Ein Live-Check-Issue mit Label `betrieb` ist oft der erste Hinweis.

**Adresse:** Es gibt keine eigene Domain (`E-041`). Die Seite bleibt auf `workers.dev`. Ein Rollback betrifft deshalb nur diese eine Adresse.

## Weg 1: Cloudflare-Dashboard (empfohlen, 2 Minuten)

1. Im [Cloudflare-Dashboard](https://dash.cloudflare.com/) **Workers & Pages** öffnen und den Worker **antischwurb** wählen.
2. Reiter **Deployments** öffnen.
3. Bei der letzten funktionierenden Version rechts auf das Drei-Punkte-Menü klicken und **Rollback** wählen.
4. Kurz eine Nachricht eintragen (z. B. «Rollback wegen Issue #12») und bestätigen.
5. Nach ein bis zwei Minuten die Startseite neu laden. Den Workflow **Live-Check** in GitHub unter *Actions › Live-Check › Run workflow* manuell starten; er muss grün sein.

Quelle: [Cloudflare, Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) («Workers & Pages > select your Worker > Deployments > three-dot icon … > Rollback»).

## Weg 2: Kommandozeile

Im Repo-Ordner, angemeldet mit `npx wrangler login`:

```sh
npx wrangler deployments list           # die letzten 10 Deployments
npx wrangler versions list              # die letzten 10 Versionen mit Version-ID
npx wrangler rollback <VERSION_ID> --message "Rollback wegen Issue #12"
```

Ohne `<VERSION_ID>` springt `wrangler rollback` auf die Version vor der aktuellen. Mit `--message` entfallen die Rückfragen. Quelle: [Wrangler-Befehle für Workers](https://developers.cloudflare.com/workers/wrangler/commands/workers/).

## Danach: Fehler in `main` rückgängig machen

Ein Rollback ist nur eine Notbremse. Cloudflare Workers Builds baut und veröffentlicht **jeden Push auf `main`** neu (Einrichtung `T-01`). Der nächste Merge würde den Fehler also wieder live bringen. Darum:

1. Auf GitHub den PR öffnen, der den Fehler gebracht hat, und **Revert** klicken. Das erzeugt einen neuen PR.
2. Warten, bis CI grün ist, dann mergen. Workers Builds veröffentlicht den korrigierten Stand.
3. Live-Check manuell starten. Das `betrieb`-Issue schliesst der nächste grüne Lauf von selbst.

## Was man wissen muss

- Zurück geht es nur auf die **100 zuletzt veröffentlichten Versionen**; Versionen älter als 30 Tage kann Cloudflare löschen (Quelle: [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)).
- Die Änderung braucht etwas Zeit bis zu allen Cloudflare-Standorten. Bereits geöffnete Seiten können noch Dateien der neueren Version anfragen (gleiche Quelle). Bei uns ist das harmlos, weil alle Dateien unter `/_astro/` einen Inhalts-Hash im Namen tragen.
- Die Seite hat keine Datenbank, keinen KV-Speicher und keine Durable Objects. Die Sperren, die Cloudflare für solche Bindungen nennt, betreffen uns nicht.
- Die Daten in `data/` gehören zum Build. Ein Rollback zeigt also auch den älteren Datenstand. Der Live-Check meldet das erst, wenn `/data/status.json` älter als 52 Tage ist.

## Übungsprotokoll

Abnahme von `L-06`: ein Rollback einmal üben und hier mit Datum eintragen. Vorschlag: auf die vorletzte Version zurück, Startseite prüfen, dann wieder auf die neueste Version vorwärts (gleicher Weg, neueste Version wählen).

| Datum | Wer | Weg | Von Version | Auf Version | Ergebnis |
| :--- | :--- | :--- | :--- | :--- | :--- |
| – | – | – | – | – | noch nicht geübt |
