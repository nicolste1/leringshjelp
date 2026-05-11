# EXAM_INDEX

Denne indeksen brukes til å forme spørsmålsstil, ikke til å overstyre pensum. 2026 course summary bestemmer relevans. Nyere eksamener vektlegges høyest.

## Relevansnøkler

- **Høy 2026-relevans:** Temaet finnes tydelig i course summary og opptrer i nyere eksamen.
- **Middels 2026-relevans:** Temaet finnes i course summary, men eksamensformen eller formuleringen må justeres.
- **Lav 2026-relevans:** Temaet forekommer i eksamen, men er ikke tydelig dekket i 2026 eller er eksplisitt nedprioritert.

## Eksamensformat observert

- 2026 summary: ca. 3/4 åpne spørsmål og ca. 1/4 lukkede spørsmål, ingen stor case.
- 2025 sensor guide: case-lignende risk/threat-model-del, deretter mange åpne korte spørsmål og lukkede/code-recognition-spørsmål.
- 2024 sensor guide: korte 4-poengs spørsmål, code/config-recognition, privacy, AI, microservices, MLS og krypto.
- 2023: én stor case + mange 4-poengs åpne spørsmål + multiple choice. Bruk oppgavetyper, ikke stor-case-formatet.

## Kapittel 1: Introduksjon og sikkerhetsprinsipper

### TDT4237 Spring 2025 sensor guide
- **Part 1, Task 1: Business goals**
  - Difficulty: Lett
  - Task type: define
  - Subtopic: business/security goals
  - Relevance: Middels 2026-relevans
  - Inspired concept: mål som sensitive data, kontinuerlig drift, korrekthet, compliance og tillit.
- **Part 1, Task 2: Impact dimensions**
  - Difficulty: Lett
  - Task type: explain
  - Subtopic: CIA og konsekvensdimensjoner
  - Relevance: Høy 2026-relevans
  - Inspired concept: confidentiality, integrity, availability, financial, regulatory og reputation.

### Older exams
- **General CIA / security principles questions**
  - Difficulty: Lett
  - Task type: define
  - Relevance: Middels 2026-relevans
  - Note: Bruk som støtte, men ikke la kapittel 1 dominere øvingen.

## Kapittel 2: OWASP Top 10

### TDT4237 Spring 2025 sensor guide
- **Part 2: XSS**
  - Difficulty: Lett/Middels
  - Task type: compare
  - Subtopic: reflected vs stored XSS
  - Relevance: Høy 2026-relevans
  - Inspired concept: XSS som injection; forskjell på hvor payload kommer fra og hvor den lagres.
- **Part 2: Debugging proxy**
  - Difficulty: Lett
  - Task type: explain
  - Subtopic: web testing tools
  - Relevance: Lav 2026-relevans
  - Note: Pentesting er nedprioritert i 2026. Ikke lag kjerneoppgaver om verktøynavn.
- **Part 2: Logging and monitoring**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: OWASP A09
  - Relevance: Høy 2026-relevans
  - Inspired concept: manglende logging av auditable events, utydelige logger, manglende alerting og lokal-only lagring.
- **Part 2: Impact mitigation strategy for injection**
  - Difficulty: Middels
  - Task type: design
  - Subtopic: injection impact reduction
  - Relevance: Høy 2026-relevans
  - Inspired concept: least privilege, prepared statements, begrense feillekkasje, kryptere sensitive data og nøkkelhåndtering.
- **Closed questions: Injection, session fixation, token prediction, XXE**
  - Difficulty: Lett/Middels
  - Task type: debug
  - Subtopic: code/config recognition
  - Relevance: Høy 2026-relevans
  - Inspired concept: gjenkjenne beste forsvar eller sårbar linje.

### TDT4237 2024 sensor guide
- **Q2: Mitigate injection compromise impact**
  - Difficulty: Middels
  - Task type: design
  - Subtopic: injection countermeasures
  - Relevance: Høy 2026-relevans
- **Security logging vulnerability fixing**
  - Difficulty: Middels/Vanskelig
  - Task type: debug
  - Subtopic: Django logging/security config
  - Relevance: Høy 2026-relevans
- **Password policy code**
  - Difficulty: Middels/Vanskelig
  - Task type: debug
  - Subtopic: password validators
  - Relevance: Høy 2026-relevans

### Exam TDT4237 Spring 2023
- **Exposure of Sensitive Information**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: password storage and sensitive data exposure
  - Relevance: Høy 2026-relevans
- **Web Security: reset token in URL**
  - Difficulty: Middels
  - Task type: why-how
  - Subtopic: token leakage
  - Relevance: Høy 2026-relevans
- **Insufficient logging and monitoring vulnerabilities**
  - Difficulty: Middels/Vanskelig
  - Task type: debug
  - Subtopic: logging config
  - Relevance: Høy 2026-relevans
- **Closed questions: session hijacking, buffer overflow recognition, vulnerabilities**
  - Difficulty: Lett/Middels
  - Task type: debug
  - Relevance: Høy 2026-relevans where linked to course summary.

## Kapittel 3: Kryptografi

### TDT4237 2024 sensor guide
- **Q3: Security and Integrity of OTP**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: OTP, XOR, key reuse, integrity
  - Relevance: Høy 2026-relevans
  - Inspired concept: OTP requires one-time random key; key reuse leaks XOR of plaintexts; encryption alone does not give integrity.

### Exam TDT4237 Spring 2023
- **Symmetric algorithm closed question**
  - Difficulty: Lett
  - Task type: define
  - Subtopic: symmetric encryption
  - Relevance: Høy 2026-relevans
- **Asymmetric key encrypted message**
  - Difficulty: Lett
  - Task type: define
  - Subtopic: public/private key
  - Relevance: Høy 2026-relevans
- **Symmetric encryption disadvantage**
  - Difficulty: Lett
  - Task type: compare
  - Subtopic: key management
  - Relevance: Høy 2026-relevans

## Kapittel 4: Autentisering og autorisasjon

### Course summary example
- **DAC vs MAC**
  - Difficulty: Middels
  - Task type: compare
  - Subtopic: access control models
  - Relevance: Høy 2026-relevans
  - Inspired concept: owner-controlled sharing vs centralized classification policy; include examples.

### TDT4237 Spring 2025 sensor guide
- **Part 2: Authentication**
  - Difficulty: Lett
  - Task type: define
  - Subtopic: authentication factors
  - Relevance: Høy 2026-relevans
- **Closed questions: session fixation, session token prediction**
  - Difficulty: Middels
  - Task type: debug
  - Subtopic: session handling
  - Relevance: Høy 2026-relevans

### TDT4237 2024 sensor guide
- **Q8: Bell-LaPadula star and strong star**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: MLS
  - Relevance: Høy 2026-relevans
- **Authorization**
  - Difficulty: Middels
  - Task type: compare
  - Subtopic: access control
  - Relevance: Høy 2026-relevans

## Kapittel 5: Threat modeling

### TDT4237 Spring 2025 sensor guide
- **Part 1, Task 3: Attacker-centric threat model**
  - Difficulty: Middels
  - Task type: threat-model
  - Subtopic: threat agents and attributes
  - Relevance: Høy 2026-relevans
- **Part 1, Task 5: STRIDE attack points**
  - Difficulty: Middels/Vanskelig
  - Task type: threat-model
  - Subtopic: STRIDE categories
  - Relevance: Høy 2026-relevans

### Older exams
- **Case-based threat modeling**
  - Difficulty: Middels/Vanskelig
  - Task type: threat-model
  - Relevance: Middels 2026-relevans
  - Note: Bruk små scenarioer, ikke stor case.

## Kapittel 6: Risikohåndtering og SDL

### TDT4237 Spring 2025 sensor guide
- **Part 1, Task 4: Business risk from disabling MFA**
  - Difficulty: Lett/Middels
  - Task type: explain
  - Subtopic: business risk
  - Relevance: Høy 2026-relevans
- **Part 1, Task 6: Identify and evaluate technical risks**
  - Difficulty: Middels/Vanskelig
  - Task type: derive
  - Subtopic: risk evaluation
  - Relevance: Høy 2026-relevans
- **Part 1, Task 7: Define security requirements**
  - Difficulty: Middels/Vanskelig
  - Task type: design
  - Subtopic: good security requirements
  - Relevance: Høy 2026-relevans
- **Part 1, Task 8: Reflection on external agency control**
  - Difficulty: Middels
  - Task type: why-how
  - Subtopic: governance and oversight
  - Relevance: Middels 2026-relevans

### TDT4237 2024 sensor guide
- **CVE and CVSS**
  - Difficulty: Lett/Middels
  - Task type: explain
  - Subtopic: CVE/CVSS
  - Relevance: Høy 2026-relevans
- **Security requirements**
  - Difficulty: Lett/Middels
  - Task type: design
  - Relevance: Høy 2026-relevans
- **Secure development practices**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: SDL practices
  - Relevance: Høy 2026-relevans

### Exam TDT4237 Spring 2023
- **CVSS for Heartbleed**
  - Difficulty: Middels/Vanskelig
  - Task type: compute
  - Subtopic: CVSS metrics
  - Relevance: Høy 2026-relevans

## Kapittel 7: LLM og programvaresikkerhet

### TDT4237 Spring 2025 sensor guide
- **Security and Large Language Model**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: risks of LLMs for software development
  - Relevance: Høy 2026-relevans
  - Inspired concept: sensitive data leaks, vulnerable code suggestions, overlooking security.

### TDT4237 2024 sensor guide
- **AI and security**
  - Difficulty: Middels
  - Task type: compare
  - Subtopic: malicious abuse vs malicious use
  - Relevance: Høy 2026-relevans
- **PoisonGPT**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: poisoned model supply chain
  - Relevance: Middels 2026-relevans
  - Note: Bruk som eksempel på model supply chain, ikke som isolert trivia.

## Kapittel 8: Mikrotjenester og supply chain

### TDT4237 Spring 2025 sensor guide
- **Software Supply Chain Security**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: four attack steps
  - Relevance: Høy 2026-relevans
- **Microservice security: Polyglot architecture**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: polyglot challenges
  - Relevance: Høy 2026-relevans

### TDT4237 2024 sensor guide
- **Circuit breaker pattern**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: fail-safe and propagation control
  - Relevance: Høy 2026-relevans

## Kapittel 9: Personvern og databeskyttelse

### Course summary example
- **Privacy vs confidentiality**
  - Difficulty: Lett/Middels
  - Task type: compare
  - Subtopic: privacy and confidentiality
  - Relevance: Høy 2026-relevans

### TDT4237 Spring 2025 sensor guide
- **Data Privacy Principles**
  - Difficulty: Lett/Middels
  - Task type: define
  - Subtopic: GDPR principles
  - Relevance: Høy 2026-relevans

### TDT4237 2024 sensor guide
- **Controller demonstrate data protection**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: accountability evidence
  - Relevance: Høy 2026-relevans

## Kapittel 10: Statisk analyse og AI-sikkerhet

### TDT4237 2024 sensor guide
- **Concept drift**
  - Difficulty: Middels
  - Task type: explain
  - Subtopic: AI model degradation
  - Relevance: Høy 2026-relevans
- **Malicious abuse/use of AI**
  - Difficulty: Middels
  - Task type: compare
  - Subtopic: AI and cybersecurity categories
  - Relevance: Høy 2026-relevans

### TDT4237 Spring 2025 sensor guide
- **Closed questions: AI/security and code-recognition patterns**
  - Difficulty: Lett/Middels
  - Task type: define/debug
  - Relevance: Middels 2026-relevans

## Lavere prioritet eller out of scope

- Pentesting-verktøynavn og automatiske scanner-begrensninger: forekommer i 2025, men course summary sier pentesting ikke ble dekket i år. Kan nevnes som lavprioritert kontekst i kapittel 6, ikke som high concept.
- Social engineering persuasion principles: forekommer i 2024/2025, men course summary sier social engineering ikke ble dekket i år. Ikke lag kjerneoppgaver.
- Store case studies: nyttig øving for struktur, men 2026-formatet sier ingen stor case. Bruk små scenarioer i stedet.
