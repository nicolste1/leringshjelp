# TDT4237 Eksamensøving

Statisk øvingsside for **TDT4237 — Programvaresikkerhet og datapersonvern** (vår 2026).
Siden er en selvstendig kopi av øvingsdelen i [`progsik`](../progsik/) og inneholder kun
spørsmåls- og repetisjonsinnholdet, klart for egen Vercel-deploy uten chat eller RAG.

## Innhold

- `index.html` — forside med eksamensformat og kapittelrutenett.
- `kapN/oving.html` — kapittelvise øvingssider (kap1 til kap10).
- `blandet.html` — interleaved spørsmål fra flere kapitler.
- `økt.html` — kort fokusøkt med innebygget timer.
- `questions.js`, `srs.js`, `practice.js`, `session.js` — spørsmålsdata, spaced repetition og rendering.
- `style.css`, `nav-search.js` — felles utseende og søk.
- `pensum.md`, `EXAM_INDEX.md`, `SLIDE_INDEX.md`, `QUESTIONS_PLAN.md` — kildedokumentasjon.
- `MERGE_GUIDE.md` — oppskrift for å slå denne mappen tilbake inn i `progsik` senere.

## Kjør lokalt

```bash
cd progsik-oving
python -m http.server 8000
```

Åpne deretter [http://localhost:8000](http://localhost:8000) i nettleseren.
Fremgang lagres i `localStorage` under nøkkelen `tdt4237-oving` slik at den ikke
kolliderer med `tdt4237-practice` brukt av `progsik`.

## Deploy på Vercel

1. Commit og push mappen til et git-repo (egen rotmappe eller monorepo).
2. I Vercel: importer prosjektet og sett rotmappen til `progsik-oving/`.
3. La build-kommandoen være tom og `outputDirectory` være `.` (se `vercel.json`).
4. Ingen miljøvariabler eller serverless functions kreves.

## Filosofi

Sidene følger prinsippene i [`NEW_COURSE_QUESTIONS.md`](../NEW_COURSE_QUESTIONS.md):
aktiv recall, generation effect, spaced repetition og interleaving. Spørsmålene er
laget mot 2026-pensumet og ikke som transkripsjon av eldre eksamener.
