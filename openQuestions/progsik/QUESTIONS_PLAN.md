# QUESTIONS_PLAN

Dette dokumentet styrer kapittelvis produksjon av eksamensøving. Det er ikke en fasitbank alene; HTML og `questions.js` skal følge kontrakten under.

## Global Question Policy

- Slides og course summary definerer pensum.
- `EXAM_INDEX.md` former oppgavetype, ikke pensum alene.
- Alle `high` og `medium` concepts i `SLIDE_INDEX.md` skal dekkes.
- Ikke lag spørsmål fra bok alene.
- Ikke test trivia: eksakte payloads, navn på historiske wormer, datoer, nyhetsdetaljer eller rene verktøynavn.
- Minst 40 prosent av spørsmålene bør være eksamensinspirert når materialet finnes.
- Spørsmål skal ligne eksamen: forklar, sammenlign, finn sårbarhet, foreslå forsvar, vurder risiko, anvend modell.
- Vanskelighetsmål per kapittel: 30-40 prosent lett, 40-50 prosent middels, 15-25 prosent vanskelig.
- Lukkede spørsmål brukes som supplement, siden 2026-formatet er ca. 1/4 lukkede spørsmål.
- Åpne spørsmål skal oppmuntre til generering før fasit.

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
- Progress lagres i `localStorage` under `tdt4237-practice`.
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
Hvert spørsmål skal ha prompt, hint, skisse og full løsning.
Bruk eksamensstil fra EXAM_INDEX, men ikke kopier ordlyd direkte.
Ikke lag trivia.
Returner coverage: concept IDs dekket, spørsmål, kilde og risiko.
```

## Kapittelvise produksjonsprompt

### Kapittel 1

- Target: `kap1/oving.html`
- Read: `pensum.md#Kapittel 1`, `SLIDE_INDEX.md#Kapittel 1`, `EXAM_INDEX.md#Kapittel 1`, `kap1/*.html`
- Coverage: `kap1-c01` til `kap1-c04`
- Minimum questions: 4
- Emphasis: CIA, defense in depth, least privilege, fail-safe defaults.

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
- At least one question is exam-inspired when relevant exam material exists.
- Full solution is a worked example, not just a sentence.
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

- Kapittel 1: `kap1-c01` to `kap1-c04` covered by `kap1-q01` to `kap1-q04`.
- Kapittel 2: `kap2-c01` to `kap2-c08` covered by `kap2-q01` to `kap2-q08`.
- Kapittel 3: `kap3-c01` to `kap3-c06` covered by `kap3-q01` to `kap3-q06`.
- Kapittel 4: `kap4-c01` to `kap4-c08` covered by `kap4-q01` to `kap4-q08`.
- Kapittel 5: `kap5-c01` to `kap5-c05` covered by `kap5-q01` to `kap5-q05`.
- Kapittel 6: `kap6-c01` to `kap6-c06` covered by `kap6-q01` to `kap6-q06`.
- Kapittel 7: `kap7-c01` to `kap7-c04` covered by `kap7-q01` to `kap7-q04`.
- Kapittel 8: `kap8-c01` to `kap8-c05` covered by `kap8-q01` to `kap8-q05`.
- Kapittel 9: `kap9-c01` to `kap9-c05` covered by `kap9-q01` to `kap9-q05`.
- Kapittel 10: `kap10-c01` to `kap10-c06` covered by `kap10-q01` to `kap10-q06`.

Total generated: 57 questions. The bank follows the 2026 format by prioritizing open explanation, compare, design, debug and threat-model prompts, with lukkede/code-recognition represented as exam-style reasoning rather than pure multiple choice.
