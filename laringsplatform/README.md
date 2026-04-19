# laringsplatform

Next.js (App Router) skjelett for læringsplattformen beskrevet i
`../README.md` og i planen
`c:/Users/nicos/.cursor/plans/laringsplatform_overordnet_plan_*.plan.md`.

Dette er **Fase 0** i fase-roadmappen — kjørbart skjelett med basis-UI og
en pluggbar lagring. AI-pipeline, opplasting, RAG og eksport kommer i
senere faser.

## Stack

- [Next.js 15](https://nextjs.org/) med App Router og typed routes
- React 19 + TypeScript
- Tailwind CSS v4 (palett og typografi inspirert av `KTN/style.css`)
- Filbasert JSON-lagring i `data/courses.json` (byttes ut når DB-valg
  fra plan §7 er gjort — interfacet `CourseStorage` i `lib/storage.ts`
  isolerer valget).

## Kom i gang

```bash
cd laringsplatform
npm install
npm run dev
```

Åpne http://localhost:3000.

## Skriptkommandoer

| Kommando            | Beskrivelse                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Starter Next.js i utviklingsmodus        |
| `npm run build`     | Produksjonsbygg                          |
| `npm run start`     | Kjører produksjonsbygget                 |
| `npm run lint`      | Next.js / ESLint                         |
| `npm run typecheck` | `tsc --noEmit`                           |

## Mappestruktur

```
laringsplatform/
├── app/
│   ├── layout.tsx              # felles header/footer
│   ├── page.tsx                # dashboard: liste over kurs
│   ├── globals.css             # Tailwind v4 + KTN-palett
│   ├── not-found.tsx
│   ├── courses/
│   │   ├── new/page.tsx        # opprett nytt kurs (server action)
│   │   └── [id]/page.tsx       # kursdetalj + slett
│   └── api/
│       └── courses/
│           ├── route.ts        # GET/POST /api/courses
│           └── [id]/route.ts   # GET/PATCH/DELETE /api/courses/:id
├── lib/
│   ├── types.ts                # Course, Chapter, SourceFile, ...
│   └── storage.ts              # CourseStorage + JsonFileStorage
├── data/                       # filbasert lagring (gitignored innhold)
├── package.json
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
└── .env.example
```

## Lagring

`lib/storage.ts` eksponerer `CourseStorage`-interfacet og en
`JsonFileStorage`-implementasjon som skriver til `data/courses.json`.
Når DB-valget i plan §7 er tatt (Supabase / Vercel Postgres / annet),
kan en ny implementasjon plugges inn uten endringer i UI eller API-ruter.

## Hva er *ikke* med i Fase 0

- Pensum-opplasting (Fase 1/2)
- Manuell kapittel-/sideredigering (Fase 1)
- AI-pipeline og bakgrunnsjobber (Fase 2–3)
- RAG-indeks og chat-widget (Fase 4)
- Site Generator + zip/Vercel-deploy (Fase 1 og 5)
- Auth (åpent valg per plan §7)
