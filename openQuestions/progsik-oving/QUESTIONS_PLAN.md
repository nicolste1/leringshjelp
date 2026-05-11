# QUESTIONS_PLAN

Dette dokumentet styrer kapittelvis produksjon av eksamensøving. Det er ikke en fasitbank alene; HTML og `questions.js` skal følge kontrakten under.

## Global Question Policy

- Slides og course summary definerer pensum.
- `EXAM_INDEX.md` former oppgavetype og vekting, men skal ikke avgrense pensum alene.
- Spørsmålene og fasitene i hvert kapittel skal samlet dekke alt studenten må kunne fra course summary, slides, `pensum.md`, `SLIDE_INDEX.md` og relevante eksisterende kapittelsider.
- Alle `high` og `medium` concepts i `SLIDE_INDEX.md` skal dekkes, men dette er et minimum, ikke et tak.
- Dersom et kapittel har flere relevante forklaringer, eksempler, begreper eller anvendelser i eksisterende kapittelsider/slides enn `SLIDE_INDEX.md` fanger, skal det lages flere spørsmål eller mer utfyllende fasit.
- Ikke lag spørsmål fra bok alene.
- Ikke test trivia: eksakte payloads, navn på historiske wormer, datoer, nyhetsdetaljer eller rene verktøynavn.
- Eksamen brukes til å vekte og formulere spørsmål, ikke til å kutte bort pensum. Temaer som ofte går igjen på nyere eksamener eller får mye forelesningstid skal få flere spørsmål, mer scenario-trening og mer detaljerte fasiter.
- Temaer som er pensum, men sjeldnere på eksamen eller kortere behandlet i forelesning, skal fortsatt dekkes minst én gang, men kan få lavere vekt.
- Minst 40 prosent av spørsmålene bør være eksamensinspirert når materialet finnes, men ikke på bekostning av full pensumdekning.
- Spørsmål skal ligne eksamen: forklar, sammenlign, finn sårbarhet, foreslå forsvar, vurder risiko, anvend modell.
- Vanskelighetsmål per kapittel: 30-40 prosent lett, 40-50 prosent middels, 15-25 prosent vanskelig.
- Lukkede spørsmål brukes som supplement, siden 2026-formatet er ca. 1/4 lukkede spørsmål.
- Åpne spørsmål skal oppmuntre til generering før fasit.
- Fasit skal bruke eksempler og forklare ukjente fagbegreper første gang de brukes. Ikke anta at studenten allerede kan forkortelser, modeller eller engelske termer.
- En god kapittelbank er dekkende når en student som kan svare på spørsmålene med tilhørende fasiter, også kan forklare hovedinnholdet i kapittelets pensum uten å lese slides på nytt.

## Relevance Weighting Policy

Hvert kapittel skal først få en intern relevansvurdering før spørsmålene skrives. Vurderingen trenger ikke vises i UI, men skal styre hvor mange spørsmål og hvor detaljerte fasiter hvert tema får.

Bruk tre vekter:

- **Høy relevans**: temaet er tydelig i course summary, får betydelig forelesningstid, og/eller går igjen i nyere eksamener. Lag flere spørsmål, minst ett scenario/anvendelsesspørsmål, og forklar vanlige misforståelser i fasit.
- **Middels relevans**: temaet er pensum og støtter andre temaer, men er mindre dominerende i eksamen eller forelesning. Dekk med minst ett godt spørsmål og en fasit som viser kobling til resten av kapittelet.
- **Lav relevans**: temaet nevnes kort eller brukes som kontekst. Dekk bare hvis det trengs for å forstå pensum, og unngå trivia.

Vektingen skal baseres på:

1. Course summary og slides: hva studenten eksplisitt må kunne.
2. Forelesningstid og detaljnivå: temaer med mange slides, eksempler eller egen seksjon får høyere vekt.
3. Nyere eksamener: temaer som ofte har kommet på eksamen får høyere treningsprioritet.
4. Koblingsverdi: grunnbegreper som brukes i flere senere kapitler kan få høy vekt selv om de ikke alene dominerer eksamensoppgaver.

Eksempel fra kapittel 1-feedback:

- Minimumsdekning på 4 concept IDs var teknisk dekkende, men for smalt for læring.
- Kapittel 1 bør også dekke begreper som trussel, sårbarhet, risiko, angrepsoverflate, security vs safety, security by design og relevante broer til senere kapitler.
- For senere kapitler skal minimumsantallet i planen behandles som startpunkt. Endelig antall spørsmål skal økes når det trengs for å dekke pensuminnholdet.

## HTML Contract

Hvert åpent spørsmål skal kunne representeres slik:

```html
<article class="open-q"
         data-q="kap2-q01"
         data-chapter="kap2"
         data-source="exam-2025-xss"
         data-difficulty="middels"
         data-task="compare"
         data-concepts="kap2-c02,kap2-c03">
  <header class="q-meta">
    <span class="tag tag-source">Eksamen 2025-inspirert</span>
    <span class="tag tag-diff">Middels</span>
    <span class="tag tag-task">compare</span>
    <span class="tag tag-due" data-due>Ny</span>
  </header>
  <div class="q-text">...</div>
  <textarea class="q-answer" rows="6" placeholder="Skriv ditt svar før du åpner full løsning..."></textarea>
  <div class="q-levels">
    <button class="lvl-btn" data-lvl="hint">Hint</button>
    <button class="lvl-btn" data-lvl="outline">Skisse</button>
    <button class="lvl-btn" data-lvl="full">Full løsning</button>
  </div>
  <div class="q-solution" data-lvl="hint" hidden>...</div>
  <div class="q-solution" data-lvl="outline" hidden>...</div>
  <div class="q-solution" data-lvl="full" hidden>...</div>
  <footer class="q-grade">
    <span class="grade-label">Hvordan gikk det?</span>
    <button class="grade-btn grade-red" data-grade="red">Klarte ikke</button>
    <button class="grade-btn grade-yellow" data-grade="yellow">Usikker</button>
    <button class="grade-btn grade-green" data-grade="green">Kunne</button>
  </footer>
</article>
```

## Data Contract for `questions.js`

```js
{
  id: "kap2-q01",
  chapter: "kap2",
  title: "OWASP Top 10",
  source: "Eksamen 2025-inspirert",
  difficulty: "middels",
  task: "compare",
  concepts: ["kap2-c02", "kap2-c03"],
  prompt: "...",
  hint: "...",
  outline: ["...", "..."],
  full: ["...", "..."]
}
```

## SRS Policy

- Red: neste økt.
- Yellow: om 2 dager.
- Green første gang: om 6 dager.
- Repeated green: intervallet dobles opp til 48 dager.
- Progress lagres i `localStorage` under `tdt4237-oving` i den selvstendige `progsik-oving`-siden.
- `blandet.html` skal prioritere due-spørsmål og unngå samme kapittel to ganger på rad når mulig.

## Kapittelprompt-mal

Bruk dette som mal for hvert kapittel:

```text
Du skal lage eksamensøving for KAPITTEL.
Les kun relevante deler av:
- pensum.md for KAPITTEL
- EXAM_INDEX.md for KAPITTEL
- SLIDE_INDEX.md for KAPITTEL
- eksisterende progsik/kapN HTML-sider
- relevante slides hvis ekstra kontroll trengs

Lag spørsmål som dekker alle high/medium concepts.
Ikke stopp ved minimumsdekning. Lag nok spørsmål og utfyllende fasiter til at samlet spørsmålbank dekker alt studenten må kunne i kapittelet.
Før spørsmål skrives: lag en kort intern relevansvurdering av temaene basert på course summary, forelesningstid/detaljnivå, nyere eksamener og koblingsverdi til andre kapitler.
Vekt spørsmål etter relevans:
- Høy relevans: flere spørsmål, scenario/anvendelse og vanlige misforståelser.
- Middels relevans: minst ett godt spørsmål med eksempelbasert fasit.
- Lav relevans: dekk kun hvis nødvendig for helhetsforståelse, ikke som trivia.
Hvert spørsmål skal ha prompt, hint, skisse og full løsning.
Full løsning skal forklare ukjente fagbegreper og bruke konkrete eksempler.
Bruk eksamensstil fra EXAM_INDEX, men ikke kopier ordlyd direkte.
Bruk eksamen til vekting og oppgavestil, ikke til å ekskludere pensumstoff.
Ikke lag trivia.
Returner coverage: concept IDs dekket, tilleggstemaer dekket, spørsmål, kilde, relevansvekt og risiko for underdekning.
```

## Kapittelvise produksjonsprompt

### Kapittel 1

- Target: `kap1/oving.html`
- Read: `pensum.md#Kapittel 1`, `SLIDE_INDEX.md#Kapittel 1`, `EXAM_INDEX.md#Kapittel 1`, `kap1/*.html`
- Coverage: `kap1-c01` til `kap1-c04`
- Minimum questions: 4, but target 10-12 if chapter 1 is revised further.
- Emphasis: CIA, defense in depth, least privilege, fail-safe defaults, trussel/sårbarhet/risiko, angrepsoverflate, security vs safety, security by design og broer til senere kapitler.
- Feedback note: Kapittel 1 viste at concept-ID-minimum alene blir for smalt. Fremtidige kapitler skal dekke mer av pensum og bruke eksamener til vekting, ikke som hovedavgrensning.

### Kapittel 2

- Target: `kap2/oving.html`
- Read: `pensum.md#Kapittel 2`, `SLIDE_INDEX.md#Kapittel 2`, `EXAM_INDEX.md#Kapittel 2`, `kap2/*.html`
- Coverage: `kap2-c01` til `kap2-c08`
- Minimum questions: 8
- Emphasis: XSS, injection, broken access control, logging, SSRF, code/config recognition.

### Kapittel 3

- Target: `kap3/oving.html`
- Coverage: `kap3-c01` til `kap3-c06`
- Minimum questions: 6
- Emphasis: symmetric/asymmetric, OTP, integrity, TLS, password hashing, crypto misuse.

### Kapittel 4

- Target: `kap4/oving.html`
- Coverage: `kap4-c01` til `kap4-c08`
- Minimum questions: 8
- Emphasis: DAC vs MAC, auth factors, RBAC/ABAC, Bell-LaPadula/Biba, tokens, buffer overflow.

### Kapittel 5

- Target: `kap5/oving.html`
- Coverage: `kap5-c01` til `kap5-c05`
- Minimum questions: 5
- Emphasis: attacker-centric vs software-centric, DFD, trust boundary, STRIDE.

### Kapittel 6

- Target: `kap6/oving.html`
- Coverage: `kap6-c01` til `kap6-c06`
- Minimum questions: 6
- Emphasis: risk evaluation, CVSS, security requirements, SDL, SAST/DAST/IAST.

### Kapittel 7

- Target: `kap7/oving.html`
- Coverage: `kap7-c01` til `kap7-c04`
- Minimum questions: 4
- Emphasis: LLM risks, secure developer practice, prompt injection, vulnerable code generation.

### Kapittel 8

- Target: `kap8/oving.html`
- Coverage: `kap8-c01` til `kap8-c05`
- Minimum questions: 5
- Emphasis: microservice challenges, polyglot, mTLS/service mesh, supply chain attack steps, SBOM.

### Kapittel 9

- Target: `kap9/oving.html`
- Coverage: `kap9-c01` til `kap9-c05`
- Minimum questions: 5
- Emphasis: privacy vs confidentiality, GDPR principles, roles, DPIA, privacy by design.

### Kapittel 10

- Target: `kap10/oving.html`
- Coverage: `kap10-c01` til `kap10-c06`
- Minimum questions: 6
- Emphasis: SAST, static vs dynamic, AI/security categories, malicious use/abuse, concept drift, prompt injection.

## Acceptance Checklist

For each chapter:

- All listed concept IDs appear in at least one question.
- All course-summary requirements and relevant slide/kapittelside explanations are covered across prompts and full solutions.
- The question count is justified by pensumbredde and relevance, not only by the number of concept IDs.
- High-relevance themes have more than one angle where useful: definition, scenario, comparison, debugging, design or risk assessment.
- At least one question is exam-inspired when relevant exam material exists.
- Full solution is a worked example, not just a sentence.
- Full solution explains unfamiliar terms and abbreviations in student-friendly language.
- Prompt does not ask for trivia.
- Source labels are informative but do not imply official exam prediction.
- The chapter page works without build step.

## Coverage Report

The generated question bank should include:

- Kapittel 1: 4 concepts / at least 4 questions.
- Kapittel 2: 8 concepts / at least 8 questions.
- Kapittel 3: 6 concepts / at least 6 questions.
- Kapittel 4: 8 concepts / at least 8 questions.
- Kapittel 5: 5 concepts / at least 5 questions.
- Kapittel 6: 6 concepts / at least 6 questions.
- Kapittel 7: 4 concepts / at least 4 questions.
- Kapittel 8: 5 concepts / at least 5 questions.
- Kapittel 9: 5 concepts / at least 5 questions.
- Kapittel 10: 6 concepts / at least 6 questions.

Total minimum: 57 questions.

## Generated Chapter Coverage

Implemented in `questions.js` and rendered through `kapN/oving.html`.

- Kapittel 1: `kap1-c01` to `kap1-c04` covered by `kap1-q01` to `kap1-q12`.
- Kapittel 2: `kap2-c01` to `kap2-c08` covered by `kap2-q01` to `kap2-q08`.
- Kapittel 3: `kap3-c01` to `kap3-c06` covered by `kap3-q01` to `kap3-q06`.
- Kapittel 4: `kap4-c01` to `kap4-c08` covered by `kap4-q01` to `kap4-q19`.
- Kapittel 5: `kap5-c01` to `kap5-c05` covered by `kap5-q01` to `kap5-q05`.
- Kapittel 6: `kap6-c01` to `kap6-c06` covered by `kap6-q01` to `kap6-q06`.
- Kapittel 7: `kap7-c01` to `kap7-c04` covered by `kap7-q01` to `kap7-q04`.
- Kapittel 8: `kap8-c01` to `kap8-c05` covered by `kap8-q01` to `kap8-q05`.
- Kapittel 9: `kap9-c01` to `kap9-c05` covered by `kap9-q01` to `kap9-q05`.
- Kapittel 10: `kap10-c01` to `kap10-c06` covered by `kap10-q01` to `kap10-q06`.

Total generated: 76 questions. The bank follows the 2026 format by prioritizing open explanation, compare, design, debug and threat-model prompts, with lukkede/code-recognition represented as exam-style reasoning rather than pure multiple choice.

### Kapittel 4 expansion (19 spørsmål)

- Lett (5): `kap4-q01` autentisering vs autorisasjon, `kap4-q02` MFA-faktorer, `kap4-q08` least privilege og JIT, `kap4-q11` OAuth vs OIDC, `kap4-q12` SAML/SSO/Feide.
- Middels (10): `kap4-q03` SMS/TOTP/FIDO2, `kap4-q04` DAC vs MAC, `kap4-q06` tilgangsmatrise/ACL/capabilities, `kap4-q07` RBAC vs ABAC, `kap4-q09` BLP star og strong star, `kap4-q10` Biba vs BLP, `kap4-q13` JWT alg-forvirring, `kap4-q15` session token prediction, `kap4-q16` buffer overflow og 4 typer skade, `kap4-q17` AuthMe-mønster.
- Vanskelig (4): `kap4-q05` Trojan i DAC og hvorfor MAC løser det, `kap4-q14` JWT-claims (exp/aud/iss), `kap4-q18` stack canary/ASLR/NX-bit/ROP, `kap4-q19` Heartbleed som read overflow.
- Eksamensinspirerte: `kap4-q02` (2025 authentication), `kap4-q07` (2024 authorization), `kap4-q09` (2024 BLP star), `kap4-q15` (2025 session token prediction), `kap4-q17` (2023/2025 buffer overflow recognition). Course summary-eksempler dekker DAC vs MAC eksplisitt (`kap4-q04`).
- Tilleggstemaer utover SLIDE_INDEX-minimum: tilgangsmatrise med ACL og capabilities som mekanisme bak DAC, Trojan-mønsteret som motivasjon for MAC, JIT-tilgang som operasjonell least-privilege-praksis, SAML-signaturens rolle, JWT alg-forvirring og claim-validering, AuthMe-mønsteret konkret, sammenligning av canary/ASLR/NX/ROP, Heartbleed som eksempel på read overflow.
