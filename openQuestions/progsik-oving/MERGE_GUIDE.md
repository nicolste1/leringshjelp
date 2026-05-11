# MERGE_GUIDE — slå sammen `progsik-oving` med `progsik`

Denne fila beskriver hvordan øvingssiden i `progsik-oving/` kan flyttes tilbake inn i
hovedsiden `progsik/` hvis du senere ønsker én felles deploy. Det er ingen tvingende
grunn til å gjøre det — de to prosjektene fungerer fint ved siden av hverandre — men
hvis du vil ha felles søk, chat og en URL, gir denne oppskriften et trygt løp.

> Forutsetning: ingen ufullførte commits. Lag en egen branch før du begynner.

## 1. Når en merge er fornuftig

- Du vil ikke lenger drifte to Vercel-prosjekter.
- Du vil at chat-widgeten i `progsik` skal kunne svare på øvingsspørsmål også.
- Du vil at det globale søket på forsiden av `progsik` automatisk skal indeksere
  øvingssidene uten ekstra duplisert vedlikehold.
- Innholdet i `progsik-oving` har stabilisert seg og endres sjelden.

Ikke fornuftig hvis: du vil holde øvingen offentlig på en kort, lett-å-huske URL,
eller hvis du vil iterere raskt på øvingen uten å risikere å bryte den redaksjonelle
hovedsiden.

## 2. Filer som må vurderes

| Fra `progsik-oving/` | Til `progsik/` | Eksisterer fra før? |
|---|---|---|
| `kap1/oving.html` … `kap10/oving.html` | `kap1/oving.html` … `kap10/oving.html` | Ja — overskriv med kontroll |
| `blandet.html` | `blandet.html` | Ja — overskriv med kontroll |
| `økt.html` | `økt.html` | Ja — overskriv med kontroll |
| `questions.js` | `questions.js` | Ja — flett spørsmålslister |
| `srs.js` | `srs.js` | Ja — pass på `KEY` |
| `practice.js` | `practice.js` | Ja — sjekk diff |
| `session.js` | `session.js` | Ja — sjekk diff |
| `style.css` | `style.css` | Ja — sjekk diff og flett |
| `nav-search.js` | `nav-search.js` | Ja — `PAGES` må flettes |
| `index.html` | `eksamen/index.html` (eller annen øvingsforside) | Forsiden i `progsik` skal ikke overskrives |
| `pensum.md`, `EXAM_INDEX.md`, `SLIDE_INDEX.md`, `QUESTIONS_PLAN.md` | Samme i `progsik/` | Som regel allerede synkron — sjekk likevel |
| `README.md` | (Slett — `progsik/README.md` beholdes) | — |
| `vercel.json`, `package.json`, `.gitignore` | (Slett etter merge) | `progsik/` har egne |

## 3. Konfliktpunkter å sjekke før kopi

### 3.1 localStorage-nøkkel
`progsik-oving/srs.js` bruker `tdt4237-oving`, mens `progsik/srs.js` bruker
`tdt4237-practice`. Velg én strategi:

- **Behold `tdt4237-practice`** og aksepter at fremgang fra `progsik-oving` mistes.
- **Behold `tdt4237-oving`** og aksepter at gammel fremgang i `progsik` mistes.
- **Migrer**: skriv en liten engangsskript som leser begge nøklene fra `localStorage`
  og slår sammen verdiene per spørsmåls-id (sist gradering vinner) før du sletter
  den ene nøkkelen.

### 3.2 `style.css`
Hvis stilarkene har divergert siden de ble splittet, kjør en diff og slå sammen
manuelt. Pass spesielt på blokken markert «EKSAMENSØVING» eller `.open-q`,
`.practice-toolbar`, `.session-panel` osv.

### 3.3 `questions.js`
Begge prosjekter har sannsynligvis identiske spørsmål akkurat nå, men hvis
`progsik-oving/questions.js` har fått nye spørsmål etter splittelsen, må disse
legges til i `progsik/questions.js`. Bruk id-en (`kapN-qNN`) for å unngå duplikater.

### 3.4 `index.html`
Forsiden i `progsik` skal ikke overskrives. Den har allerede en
`Eksamensøving`-inngang som peker til `eksamen/`. Når øvingssidene flyttes inn,
kan du eventuelt erstatte denne inngangen med direktelenker til `kapN/oving.html`,
men det enkleste er å beholde `eksamen/index.html` som hub.

### 3.5 Søkeindeks (`nav-search.js` og inline `PAGES` i `index.html`)
Begge stedene må oppdateres med øvingssidene hvis de mangler. Pass på å unngå
duplikater hvis stiene allerede står der.

### 3.6 `<main data-chapter="...">`
Sjekk at `data-chapter` på øvingssidene ikke gir misvisende treff i søk. Verdiene
fra `progsik-oving` (for eksempel `Kapittel 1: Sikkerhetsprinsipper`) vil indekseres
ved siden av de redaksjonelle sidene.

## 4. Trinnvis prosedyre

```bash
cd <repo-rot>
git checkout -b merge-oving

# 1. Flytt kapittelfiler
for n in 1 2 3 4 5 6 7 8 9 10; do
  cp "openQuestions/progsik-oving/kap$n/oving.html" "openQuestions/progsik/kap$n/oving.html"
done

# 2. Flytt blandet/økt
cp openQuestions/progsik-oving/blandet.html openQuestions/progsik/blandet.html
cp "openQuestions/progsik-oving/økt.html"   "openQuestions/progsik/økt.html"

# 3. Flett spørsmålsdata og spaced repetition
#    (manuelle steg — diff og merge etter behov)
diff openQuestions/progsik/questions.js openQuestions/progsik-oving/questions.js
diff openQuestions/progsik/srs.js       openQuestions/progsik-oving/srs.js
diff openQuestions/progsik/practice.js  openQuestions/progsik-oving/practice.js
diff openQuestions/progsik/session.js   openQuestions/progsik-oving/session.js
diff openQuestions/progsik/style.css    openQuestions/progsik-oving/style.css

# 4. Oppdater søkeindekser i progsik
#    - openQuestions/progsik/nav-search.js
#    - inline PAGES i openQuestions/progsik/index.html

# 5. Sett tilbake chat-widget på øvingssidene hvis ønskelig
#    (Legg til <script src="../chat-widget.js"></script> rett før </body>)

# 6. Slett duplisert prosjektkonfigurasjon
rm -rf openQuestions/progsik-oving

# 7. Smoke test
cd openQuestions/progsik
python -m http.server 8000

# 8. Commit
git add -A
git commit -m "Merge progsik-oving into progsik"
```

### 4.1 Sett tilbake `chat-widget.js`
Hvis du vil at øvingssidene skal ha samme chat som resten av `progsik`, legg til
denne linjen rett før `</body>` på hver kopierte side:

```html
<script src="../chat-widget.js"></script>
```

For `blandet.html` og `økt.html` (i rot) blir det `<script src="chat-widget.js">`.

### 4.2 Oppdater `nav-search.js` i `progsik`
Sørg for at hver `kapN/oving.html`, `blandet.html` og `økt.html` finnes i
`PAGES`-arrayet hvis de ikke gjorde det fra før. Tilsvarende for inline `PAGES`
i `progsik/index.html`.

## 5. Vercel-konsekvenser

- **Hvis `progsik-oving` har vært egen Vercel-deploy:**
  - Sett opp 301-redirect fra `progsik-oving.<ditt-domene>/*` til tilsvarende sti
    under hovedsiden, for eksempel `/kap1/oving.html`.
  - Pause eller slett det gamle Vercel-prosjektet etter at omdirigeringen er
    bekreftet.
- **`progsik/vercel.json`** trenger ingen endringer — eksisterende konfig dekker
  også de innkopierte sidene siden de er statiske.
- **Ingen ekstra serverless functions** kreves av merge alene. `api/chat.js`
  fungerer som før.

## 6. Verifisering etter merge

1. Kjør `python -m http.server 8000` i `progsik/` og åpne forsiden.
2. Sjekk at `eksamen/`-siden lenker korrekt til alle `kapN/oving.html`.
3. Sjekk at søk fra forsiden finner treff fra øvingssidene.
4. Åpne en kapittelside (for eksempel `kap2/`) og bekreft at chat-widget fortsatt
   laster.
5. Åpne `kap2/oving.html` og bekreft at spørsmål rendres, hint/skisse/full løsning
   kan åpnes, og at gradering oppdaterer due-dato.
6. `node --check` på alle JS-filer som ble flettet.

## 7. Rollback

Hvis merge ikke gir ønsket resultat:

```bash
git checkout main
git branch -D merge-oving
```

`progsik-oving/` er da urørt og kan deployes som før.

## 8. Etter merge — opprydding

- Slett `progsik-oving/` fra repoet.
- Oppdater `progsik/README.md` med en kort beskrivelse av hvor øvingen ligger nå.
- Oppdater eventuelle bokmerker, lenker fra Slack/Teams og andre kanaler til den
  nye URL-en.
