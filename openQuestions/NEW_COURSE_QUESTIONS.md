# Build plan — testing-first course questions site (self-contained)

You are a coding agent tasked with building a static course website for active recall, open-ended questions, self-grading, spaced repetition, and interleaved practice. This document mirrors `NEW_COURSE_PLAN (1).md` in structure and visual identity, but the output is different: instead of editorial reading pages, you build per-chapter question hubs.

The site is based on learning-science principles from `læring.pdf`: testing instead of passive reading, spaced repetition, interleaving, generation before feedback, worked examples, and short focused sessions with pauses.

---

## 1. Inputs you will receive

- **Lecture slides** (PDFs or `.pptx`) — the primary source of truth for what is in pensum.
- **Past exams** (PDFs, `.docx`, images, or text) — used to infer emphasis, task types, and realistic exam framing.
- **Course book** (PDF) — optional support source for detailed solutions and the chat assistant. The book must not introduce topics that are absent from the slides.
- **Course code + title** — e.g. `TDT4237 — Programvaresikkerhet`.
- Optionally: semester label, course language (default Norwegian bokmål).

Store raw files at the repo root:

```text
<repo-root>/
├── powerpoints/     # lecture slides, primary source
├── exams/           # past exams, secondary source
└── book/            # course book, support only
```

Source priority:

1. **Slides** define pensum and relevance.
2. **Exams** shape emphasis and question style.
3. **Book** supports full solutions only when the concept already appears in slides.

Do not create questions from the book alone.

---

## 2. What you are building

A static website with:

1. **Landing page** (`index.html`) — chapter grid, global search, session timer entry, mixed-practice entry.
2. **Per-chapter question hubs** (`kapN/index.html`) — the main product:
   - chapter intro,
   - warm-up retrieval quiz,
   - open-ended questions,
   - answer textarea,
   - layered solution buttons,
   - self-grade buttons,
   - due/review filter.
3. **Mixed-practice page** (`blandet.html`) — interleaves due questions across chapters.
4. **Session page** (`økt.html`) — starts a timed study session and summarizes progress.
5. **Global search** — same client-side Fuse.js pattern as `NEW_COURSE_PLAN (1).md`.
6. **Optional chat assistant** — same `chat-widget.js` and `/api/chat` from `NEW_COURSE_PLAN (1).md` if book-grounded help is wanted.

**Stack:** static HTML + vanilla JS. No framework. No database. No user accounts. Progress is stored in `localStorage`.

AI grading is **not** part of the default build. It can be added later as an optional extension if explicitly requested.

---

## 3. Learning-science design rules

The site should make the user retrieve, generate, compare, and repeat.

### 3.1 Testing over reading

The main page content is questions, not theory text. Theory appears only inside solution reveals.

Each open question forces the user to attempt an answer before seeing the full solution.

### 3.2 Generation before feedback

Every question has:

- a prompt,
- a textarea,
- `Hint`,
- `Skisse`,
- `Full løsning`.

The user may open `Hint` and `Skisse` freely, but `Full løsning` should nudge the user to write something first. If textarea is empty, show a soft warning:

> Skriv et forsøk først. Det gjør fasiten mer lærerik.

Do not hard-block the user forever; the goal is desirable difficulty, not frustration.

### 3.3 Spaced repetition

After comparing their answer to the solution, the user self-grades:

- red — could not answer,
- yellow — partly correct / uncertain,
- green — knew it.

`srs.js` schedules the next review:

- red → next session,
- yellow → +2 days,
- green → +6 days,
- repeated greens → interval doubles gradually.

### 3.4 Interleaving

`blandet.html` mixes due questions across chapters and task types. Avoid serving two questions from the same chapter or same `data-task` back-to-back when alternatives exist.

### 3.5 Worked examples

Every difficult question must include a `Full løsning` that is a worked example: numbered steps, short explanations, and enough detail for a beginner to learn the method.

### 3.6 Relevance filter

The site must test important course concepts, not every detail visible on slides.

Specific examples, historical anecdotes, exact payload strings, screenshots, brand names, and dates are usually **illustrative evidence**, not question targets.

Example: if six slides explain XSS, the site should test:

- what XSS is and why it works,
- reflected vs stored vs DOM-based XSS,
- context-aware output encoding,
- CSP and its limits.

It should not create separate questions like:

- “What was the name of the Samy worm?”
- “Write the exact `alert(1)` payload from slide 15.”

Those details may appear inside solutions as examples, but not as core questions.

---

## 4. Build workflow overview

The workflow is split into two task types:

1. **Task A — one-time site setup**
2. **Task B — repeated once per chapter**

```mermaid
flowchart TB
    subgraph taskA [Task A: One-time setup]
        A1[Inventory slides exams book] --> A2[pensum.md]
        A2 --> A3["EXAM_INDEX.md gate"]
        A3 --> A4["SLIDE_INDEX.md gate"]
        A4 --> A5["QUESTIONS_PLAN.md with per-chapter prompt"]
        A5 --> A6[Site shell and shared scripts]
    end

    subgraph taskB [Task B: One chapter]
        B1[Copy per-chapter prompt] --> B2[Read chapter from indices]
        B2 --> B3["Map high and medium concepts to questions"]
        B3 --> B4["Write kapN/index.html"]
        B4 --> B5[Print coverage report]
    end

    A6 --> B1
```

This split matters. Each chapter becomes a smaller reviewable task, with enough context to be accurate but not so much that the model drifts.

---

## 5. Repository layout

```text
<repo-root>/
├── index.html
├── style.css
├── nav-search.js
├── quiz.js
├── questions.js
├── srs.js
├── session.js
├── chat-widget.js              # optional, reused from NEW_COURSE_PLAN
├── blandet.html
├── økt.html
├── pensum.md
├── EXAM_INDEX.md
├── SLIDE_INDEX.md
├── QUESTIONS_PLAN.md
├── NEW_COURSE_QUESTIONS.md
├── kap1/
│   └── index.html
├── kap2/
│   └── index.html
├── powerpoints/
├── exams/
├── book/
├── public/
│   └── chunks.json             # optional, only if chat/RAG is used
├── api/
│   └── chat.js                 # optional, from NEW_COURSE_PLAN
└── tools/
    ├── extract_slides.py
    ├── extract_exams.py
    └── build_chunks.py         # optional, from NEW_COURSE_PLAN
```

Chapter slugs: `kap1`, `kap2`, … to match the existing course-site style.

---

## 6. Task A1 — inventory

Before writing the site, inspect inputs:

1. List every file in `powerpoints/`.
2. Group slide decks by chapter.
3. List every file in `exams/`.
4. Identify course title, code, semester, and language.
5. If a book exists, identify whether it follows the same chapter structure as the slides.

Write `pensum.md`:

```markdown
# Pensumoversikt

Course: COURSE_CODE — COURSE_TITLE
Semester: SEMESTER
Language: Norwegian bokmål

## Kapittel 1: Title
- Slide decks:
  - powerpoints/...
- Main topics:
  - ...

## Kapittel 2: Title
...
```

This file becomes the chapter-name authority for the rest of the workflow.

---

## 7. Task A3 — exam intake → `EXAM_INDEX.md`

Past exams are used for emphasis and realistic question style.

For each exam file:

1. Extract text.
2. Split into individual tasks/subtasks.
3. Classify each task to one chapter from `pensum.md`.
4. Tag task type and difficulty.
5. Preserve original wording for reference, but never copy it directly into the final site.

Schema:

```markdown
# EXAM_INDEX

## Kapittel N: Chapter title

### Eksamen H23
- **Oppgave 2a**
  - Difficulty: Middels
  - Task type: compare
  - Subtopic: reflected vs stored XSS
  - Inspired concept: XSS variants and execution context
  - Original wording:
    > ...
```

Allowed `task_type` values:

- `define`
- `explain`
- `compare`
- `derive`
- `compute`
- `debug`
- `design`
- `threat-model`
- `why-how`
- `prove`

**Gate:** stop after writing `EXAM_INDEX.md`. Show it to the user for sign-off. Misclassified exam tasks will distort every later question.

---

## 8. Task A4 — concept extraction from slides → `SLIDE_INDEX.md`

This is the most important phase.

The goal is not to cover every visible sentence. The goal is to extract the course-relevant concepts a student should be able to retrieve and explain.

### 8.1 Principle

Slides are the source of pensum, but not every slide detail deserves a question.

Extract **concept nodes**, not bullet points.

A concept node is a meaningful, testable unit:

- a definition,
- a mechanism,
- a relation,
- a method,
- a formula,
- a boundary condition,
- a common misconception,
- an exam-relevant comparison.

Do not create concept nodes for:

- isolated examples,
- historical anecdotes,
- exact code strings,
- screenshot-specific details,
- brand names,
- slide decoration,
- transition slides,
- repeated summary bullets.

These may become `illustrative_evidence`, but not question targets.

### 8.2 Topic grouping

First group slides into topics. A topic is a contiguous group of slides that explains one subject.

Example:

```json
{
  "topic_id": "kap5-t02",
  "label": "Cross-site scripting (XSS)",
  "slide_ids": ["kap5-s14", "kap5-s15", "kap5-s16", "kap5-s17", "kap5-s18", "kap5-s19"]
}
```

Use:

- slide titles,
- section dividers,
- repeated headings,
- lecturer framing,
- file names,
- exam frequency.

### 8.3 Concept node schema

Each concept node must look like this:

```json
{
  "concept_id": "kap5-c03",
  "topic": "Cross-site scripting (XSS)",
  "slide_ids": ["kap5-s14", "kap5-s15", "kap5-s17"],
  "statement": "XSS exploits the browser's trust in site-served markup, letting attacker-supplied script execute in the victim's origin.",
  "type": "method",
  "importance": "high",
  "testable_skill": "Recognize XSS scenarios and reason about why they succeed.",
  "illustrative_evidence": [
    "alert(1) payload on slide 15",
    "Samy worm reference on slide 19"
  ],
  "out_of_scope_warning": "Do not test exact payload syntax or named historical incidents."
}
```

Allowed `type` values:

- `definition`
- `relation`
- `formula`
- `method`
- `edge-case`
- `misconception`
- `comparison`

Allowed `importance` values:

- `high` — central to course understanding; must become a question.
- `medium` — supports or qualifies a high concept; must become a question.
- `low` — passing detail; optional, only if it adds learning value.

### 8.4 Importance rubric

Rank as **high** if:

- the topic spans several slides,
- it appears in exams,
- it is necessary to understand later topics,
- it is a method students must apply,
- the lecturer explicitly marks it as important,
- misunderstanding it would break the chapter.

Rank as **medium** if:

- it explains a central concept,
- it is a common comparison,
- it is a common edge case,
- it supports an exam-style reasoning task.

Rank as **low** if:

- it is a passing mention,
- it is a detail in an example,
- it is a historical note,
- it is a visual aside,
- it is not needed to answer likely exam questions.

### 8.5 Anti-trivia rule

Before accepting a node, ask:

> Would this be a reasonable open-ended exam or oral-exam question?

If no, downgrade it to `illustrative_evidence` or remove it.

Examples:

- Good: “Explain why output encoding must depend on destination context.”
- Bad: “What exact payload was shown in the XSS demo?”
- Good: “Compare reflected, stored, and DOM-based XSS.”
- Bad: “Which slide showed the Samy worm?”

### 8.6 `SLIDE_INDEX.md` shape

```markdown
# SLIDE_INDEX

## Kapittel 5: Web-sårbarheter

### Topic: Cross-site scripting (XSS)
Slides: 14–19

- **kap5-c03** [high · method]
  - Statement: XSS exploits the browser's trust in site-served markup, letting attacker-supplied script execute in the victim's origin.
  - Skill: Recognize XSS scenarios and reason about why they succeed.
  - Slides: 14, 15, 17
  - Illustrative evidence: `alert(1)` payload, Samy worm reference
  - Out of scope: exact payload syntax, named historical incidents

- **kap5-c04** [high · comparison]
  - Statement: Reflected, stored, and DOM-based XSS differ in where untrusted input is injected and where the malicious script executes.
  - Skill: Compare attack variants and choose relevant defenses.
  - Slides: 15–17

- **kap5-c05** [high · method]
  - Statement: Context-aware output encoding is the primary XSS prevention strategy.
  - Skill: Choose an encoding strategy based on HTML, attribute, JavaScript, or URL context.
  - Slides: 18

- **kap5-c06** [medium · edge-case]
  - Statement: CSP reduces XSS impact but does not replace correct output encoding.
  - Skill: Explain CSP as defense-in-depth and identify its limitations.
  - Slides: 19

### Coverage summary
- Topics: 6
- Concept nodes: 27
- High: 12
- Medium: 11
- Low: 4
```

**Gate:** stop after `SLIDE_INDEX.md`. Show it to the user. The user should check whether important concepts are missing and whether trivia slipped in.

---

## 9. Task A5 — `QUESTIONS_PLAN.md`

`QUESTIONS_PLAN.md` is not the final question bank. It is the controller document for chapter-by-chapter generation.

It contains:

1. Global question policy.
2. HTML contract.
3. Per-chapter prompt template.
4. Acceptance checklist.

### 9.1 Global question policy

- Every `high` and `medium` concept in `SLIDE_INDEX.md` must be covered by at least one question.
- `low` concepts are optional.
- Do not pad with trivia.
- Do not create questions from `illustrative_evidence`.
- At least 40% of questions should be inspired by `EXAM_INDEX.md` when enough exam material exists.
- If exams are sparse, prioritize slide concepts over forcing the 40% rule.
- Use at least four `task_type`s per chapter when possible.
- Difficulty distribution target:
  - Lett: 30–40%
  - Middels: 40–50%
  - Vanskelig: 15–25%
- Group tightly coupled concepts into one richer question rather than making repetitive small questions.

### 9.2 Question object contract

Each open question should have:

- stable `data-q`,
- `data-source`,
- `data-difficulty`,
- `data-task`,
- `data-concepts`,
- prompt,
- textarea,
- three solution levels,
- self-grade buttons.

Example:

```html
<article class="open-q"
         data-q="kap5-q07"
         data-source="eksamen-H23-2a"
         data-difficulty="middels"
         data-task="compare"
         data-concepts="kap5-c03,kap5-c04">
  <header class="q-meta">
    <span class="tag tag-source">Eksamen H23 · 2a</span>
    <span class="tag tag-diff">Middels</span>
    <span class="tag tag-task">Compare</span>
    <span class="tag tag-due" data-due></span>
  </header>

  <div class="q-text">
    En utvikler finner usanitert brukerinput som settes inn i HTML. Forklar hvordan dette kan bli XSS,
    og sammenlign hvordan situasjonen ville sett ut som reflected, stored og DOM-basert XSS.
  </div>

  <textarea class="q-answer" rows="6" placeholder="Skriv ditt svar…"></textarea>

  <div class="q-levels">
    <button class="lvl-btn" data-lvl="hint">Hint</button>
    <button class="lvl-btn" data-lvl="outline">Skisse</button>
    <button class="lvl-btn" data-lvl="full">Full løsning</button>
  </div>

  <div class="q-solution" data-lvl="hint" hidden>
    Tenk på hvor inputen kommer inn, hvor den lagres, og når nettleseren tolker den som kode.
  </div>

  <div class="q-solution" data-lvl="outline" hidden>
    <ul>
      <li>XSS handler om at angriperstyrt tekst tolkes som script i offerets origin.</li>
      <li>Reflected: input sendes i request og reflekteres direkte i respons.</li>
      <li>Stored: input lagres på server og vises senere til andre brukere.</li>
      <li>DOM-basert: klientkode flytter usikker input inn i DOM uten trygg håndtering.</li>
    </ul>
  </div>

  <div class="q-solution" data-lvl="full" hidden>
    <ol>
      <li>XSS oppstår når data som burde vært tekst blir behandlet som aktiv kode i nettleseren.</li>
      <li>I reflected XSS følger payloaden typisk med en URL eller request og kommer direkte tilbake i responsen.</li>
      <li>I stored XSS lagres payloaden, for eksempel i en kommentar, og kjøres senere hos andre brukere.</li>
      <li>I DOM-basert XSS ligger feilen i klientkoden, for eksempel når URL-fragmenter skrives inn i DOM med en farlig sink.</li>
      <li>Mottiltaket starter med kontekst-riktig output encoding; CSP kan redusere skade, men erstatter ikke encoding.</li>
    </ol>
  </div>

  <footer class="q-grade">
    <span class="grade-label">Hvordan gikk det?</span>
    <button class="grade-btn grade-red" data-grade="red" title="Klarte ikke">●</button>
    <button class="grade-btn grade-yellow" data-grade="yellow" title="Litt usikker">●</button>
    <button class="grade-btn grade-green" data-grade="green" title="Kunne det">●</button>
  </footer>
</article>
```

### 9.3 Per-chapter prompt template

Copy this prompt once per chapter.

```markdown
You are generating the open-question content for ONE chapter of COURSE_CODE — COURSE_TITLE.

Target chapter:
- Chapter folder: kap<N>
- Chapter label: <CHAPTER_LABEL>

Read these files first:
- NEW_COURSE_QUESTIONS.md
- NEW_COURSE_PLAN (1).md, especially voice and visual rules
- pensum.md
- SLIDE_INDEX.md, only the section for <CHAPTER_LABEL>
- EXAM_INDEX.md, only the section for <CHAPTER_LABEL>

Hard rules:
1. Every `high` and `medium` concept_id in the chapter's SLIDE_INDEX section must be covered by at least one question's `data-concepts`.
2. `low` concepts are optional. Include them only if they add real learning value.
3. Never turn illustrative_evidence into a standalone question. Examples, payloads, incidents, names, screenshots, and anecdotes may appear inside explanations, not as question targets.
4. Reauthor exam-inspired questions in editorial course-site voice. Never copy exam wording.
5. Do not introduce information outside SLIDE_INDEX for this chapter. The book may support the `full` solution only when the slide concept already exists.
6. Use open-ended questions as the default. Warm-up can use short answer or multiple choice.
7. Every open question must include Hint, Skisse, and Full løsning.
8. Difficult questions must include a numbered worked example.
9. Use at least four task types when possible.
10. Tag every question with `data-q`, `data-source`, `data-difficulty`, `data-task`, and `data-concepts`.

Procedure:
A. Build a coverage table: concept_id -> planned q-id(s).
B. Confirm every high/medium concept has at least one q-id.
C. Plan 3–5 warm-up questions using central high concepts.
D. Write the `kap<N>/index.html` content using the chapter-hub skeleton in NEW_COURSE_QUESTIONS.md.
E. At the end, print:
   - coverage table,
   - source mix,
   - task_type distribution,
   - any ambiguous concepts that need human review.
```

---

## 10. Canonical HTML skeletons

Use the same design system as `NEW_COURSE_PLAN (1).md`. Do not rename existing shared classes.

### 10.1 Chapter hub

```html
<!DOCTYPE html>
<html lang="no">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kapittel N — Title</title>
<link rel="stylesheet" href="../style.css">
</head>
<body>
<nav class="site-nav">
  <div class="container">
    <a href="../" class="brand">COURSE_CODE</a>
    <a href="../" class="nav-back">&larr; Alle kapitler</a>
    <div class="nav-search-wrapper">
      <input type="text" id="nav-search" placeholder="Laster…" autocomplete="off" disabled>
      <div id="nav-search-results"></div>
    </div>
  </div>
</nav>

<main data-chapter="Kapittel N: Title">
<header class="hero">
  <div class="container">
    <div class="eyebrow">Kapittel N · Testing</div>
    <h1>Chapter <em>title</em></h1>
    <p class="lede">Dette kapittelet øves best ved å hente kunnskapen frem, før du ser løsningen.</p>
  </div>
</header>

<nav class="chapter-toc">
  <div class="container">
    <ol class="chapter-toc-list">
      <li><span class="toc-num">01</span><a href="#oppvarming">Oppvarming</a></li>
      <li><span class="toc-num">02</span><a href="#apne">Åpne spørsmål</a></li>
      <li><span class="toc-num">03</span><a href="#forfalte">Forfalte</a></li>
    </ol>
  </div>
</nav>

<section id="oppvarming">
  <div class="container">
    <div class="section-badge">Oppvarming · Retrieval</div>
    <h2>Aktiver <em>forrige økt</em></h2>
    <p class="section-intro">Tre til fem raske spørsmål før du går i dybden.</p>

    <div class="warmup" data-warmup>
      <!-- 3-5 q-item blocks generated per chapter -->
    </div>
  </div>
</section>

<section id="apne">
  <div class="container">
    <div class="apne-toolbar">
      <h2>Åpne <em>spørsmål</em></h2>
      <label class="filter-due">
        <input type="checkbox" data-filter-due>
        Kun forfalte i dag
      </label>
    </div>
    <p class="section-intro">Skriv svaret med egne ord. Bruk hintene først når du står fast.</p>

    <!-- open-q articles generated per chapter -->
  </div>
</section>
</main>

<footer>
  <div class="container">
    <div class="ornament">&#10043; &#10043; &#10043;</div>
    <p>NTNU · COURSE_CODE · SEMESTER</p>
  </div>
</footer>

<script src="../nav-search.js"></script>
<script src="../quiz.js"></script>
<script src="../questions.js"></script>
<script src="../srs.js"></script>
<script src="../session.js"></script>
</body>
</html>
```

---

## 11. Shared JavaScript contracts

### 11.1 `questions.js`

Responsibilities:

- persist textarea drafts in `localStorage`,
- reveal `Hint`, `Skisse`, `Full løsning`,
- warn if `Full løsning` is opened before the user writes,
- mark reveal buttons as used,
- wire red/yellow/green buttons to `srs.js`,
- filter due-only questions,
- shuffle questions within a chapter, while keeping warm-up stable.

Storage:

```javascript
localStorage["answer:<courseCode>:<qid>"] = "..."
```

### 11.2 `srs.js`

Responsibilities:

- store question review state,
- compute due date,
- expose due status to question cards,
- support mixed-practice ordering.

Storage:

```javascript
localStorage["srs:<courseCode>"] = JSON.stringify({
  "kap5-q07": {
    "box": 2,
    "dueISO": "2026-05-11",
    "lastGrade": "yellow",
    "history": [
      { "date": "2026-05-09", "grade": "yellow" }
    ]
  }
})
```

Scheduling:

```text
red     -> due today / next session
yellow  -> +2 days
green   -> +6 days
green again -> double interval, capped at 60 days
```

### 11.3 `session.js`

Responsibilities:

- floating timer on every page,
- start / pause / stop,
- recommended presets: 25, 35, 45 minutes,
- pause banner after focus block,
- end-of-session summary.

Storage:

```javascript
localStorage["session"] = JSON.stringify({
  startedAt: Date.now(),
  pausedMs: 0,
  plannedMin: 35,
  phase: "focus"
})
```

Session log:

```javascript
localStorage["session-log"] = JSON.stringify([
  {
    date: "2026-05-09",
    minutes: 36,
    answered: 18,
    red: 3,
    yellow: 7,
    green: 8,
    byChapter: { "kap5": 18 }
  }
])
```

---

## 12. CSS additions

Append these concepts to the existing `style.css` from `NEW_COURSE_PLAN (1).md`. Do not alter tokens.

Required component classes:

- `.warmup`
- `.q-item`
- `.open-q`
- `.q-meta`
- `.tag`
- `.q-answer`
- `.q-levels`
- `.lvl-btn`
- `.q-solution`
- `.q-grade`
- `.grade-btn`
- `.grade-red`
- `.grade-yellow`
- `.grade-green`
- `.tag-due`
- `.session-widget`
- `.session-banner`

Visual rules:

- Use `--paper-dark` for question cards.
- Use `--rust` for active reveal controls.
- Use `--green`, `--ochre`, `--rust` for green/yellow/red grades.
- Keep textarea large and calm; it is the central learning surface.
- On mobile, grade buttons and solution buttons wrap cleanly.

---

## 13. Optional later extension — AI grading

Not part of the default workflow.

If requested later, add:

- `api/grade.js`,
- an optional `La AI vurdere` button,
- JSON output: `{ grade, deviation, pointer }`.

Rules if implemented:

- AI grading must be opt-in per question.
- Self-grading remains available.
- AI feedback should be short and specific:
  - what is missing,
  - what is wrong,
  - what concept to revisit.
- Do not send user answer to an external model without making the UI behavior clear.

---

## 14. Success criteria

The project is done when:

1. `pensum.md` groups the course correctly by chapter.
2. `EXAM_INDEX.md` classifies all exam questions and is signed off.
3. `SLIDE_INDEX.md` contains importance-ranked concept nodes and is signed off.
4. Every `high` and `medium` concept is covered by at least one open question.
5. `low` concepts are included only when they add learning value.
6. No question targets trivia, examples, payload strings, names, or anecdotes directly.
7. Every chapter hub has:
   - warm-up quiz,
   - open questions,
   - textarea answers,
   - hint / sketch / full solution,
   - red/yellow/green self-grading,
   - due-only filter.
8. `blandet.html` interleaves due questions across chapters and task types.
9. `session.js` survives reloads and writes a session log.
10. Mobile layout works at 375px and 768px.

---

## 15. Non-goals

- No user accounts.
- No database.
- No leaderboard.
- No streak pressure.
- No AI grading by default.
- No question bank generated directly from the book.
- No one-question-per-slide rule.
- No memorization questions for incidental details.

The purpose is not to make the largest possible question bank. The purpose is to make the most useful testing surface for the concepts that matter.
