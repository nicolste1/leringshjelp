# Pensumoversikt

Course: TDT4237 — Programvaresikkerhet og datapersonvern
Semester: Vår 2026
Language: Norwegian bokmål

Denne fila er arbeidsgrunnlaget for eksamensøvingen. Slides og kursoppsummeringen styrer hva som er pensum. Eksamener brukes til oppgavestil og vektlegging, men eldre eksamensstoff tas ikke inn som høyt prioritert dersom det ikke finnes i 2026-oppsummeringen.

## Kildeprioritet

1. Slides og `PPts/13.2026 TDT4237 2026 course summary.pdf` definerer pensum og 2026-relevans.
2. Nyere eksamener i `../eksamner/` former oppgavetype og formulering, særlig 2025, 2024 og 2023.
3. Eksisterende `kap1` til `kap10` brukes som forklaring, stil og støtte.
4. Pensumboka brukes bare til utdyping av løsninger når temaet allerede finnes i slides.

## Eksamen og vurdering

- Tre øvinger teller 100 poeng totalt. Studenten må ha minst 80 poeng totalt og over 80 prosent på hver av øving 1 til 3 for å få ta eksamen.
- Eksamen 2026: omtrent tre firedeler åpne spørsmål og én firedel lukkede spørsmål.
- Omtrent 3 timer åpne spørsmål og 45 minutter lukkede spørsmål.
- Ingen stor case study i 2026-formatet.
- Åpne svar bør være korte, presise, ha eksempler, og vise anvendelse av teori.
- Kode kan forekomme som gjenkjenning, sårbarhetsfunn og retting. Ikke bygg øvingen rundt tung programmering.
- Tidligere eksamener kan brukes til trening, men ikke alt er relevant i 2026. Pentesting og social engineering nedprioriteres fordi course summary sier at de ikke ble dekket i år.

## Kapittel 1: Introduksjon og sikkerhetsprinsipper

- Slide decks:
  - `PPts/1.2026 course introduction.pdf`
  - `PPts/1.2026 Security principles.pdf`
- Eksisterende sider:
  - `kap1/index.html`
  - `kap1/cia-triaden.html`
  - `kap1/kjerneprinsipper.html`
  - `kap1/trusselbilde.html`
- Course summary:
  - Security concepts and principles.
  - Understand basic security goals.
  - Understand typical attacks.
  - Apply high-level security guidelines.
- Hovedtema:
  - CIA-triaden.
  - Security goals og avveiinger.
  - Defense in depth.
  - Least privilege.
  - Fail-safe defaults.
  - Threats, vulnerabilities og attack surface.
- 2026-notat:
  - Grunnleggende prinsipper er støttepensum for alle senere kapitler. Lag spørsmål som tester begrepspresisjon og anvendelse, ikke historiske detaljer.

## Kapittel 2: OWASP Top 10

- Slide decks:
  - `PPts/2.2026 OWASP part 1.pdf`
  - `PPts/3.2026 OWASP part 2.pdf`
- Eksisterende sider:
  - `kap2/index.html`
  - `kap2/injection.html`
  - `kap2/xss-csrf.html`
  - `kap2/authn-autorisasjonsfeil.html`
  - `kap2/konfig-krypto-ssrf.html`
- Course summary:
  - Understand web attacks, vulnerabilities and countermeasures.
  - Find vulnerabilities in Python code snippets and know how to fix them.
  - Explain password concepts and authentication methods.
- Hovedtema:
  - Injection, parameterisering og least privilege.
  - XSS-varianter og kontekst-riktig output encoding.
  - CSRF, session attacks og cookie-flagg.
  - Broken access control, IDOR og server-side checks.
  - Security logging and monitoring failures.
  - Security misconfiguration, vulnerable components og SSRF.
- Eksamenstyper:
  - Korte forklaringer.
  - Kodegjenkjenning og retting.
  - List og forklar mottiltak.
- 2026-notat:
  - Høy prioritet. Nyere eksamener har mye web, logging, session og kodegjenkjenning.

## Kapittel 3: Kryptografi

- Slide decks:
  - `PPts/4.2026 Crypto intro.pdf`
- Eksisterende sider:
  - `kap3/index.html`
  - `kap3/symmetrisk-krypto.html`
  - `kap3/asymmetrisk-krypto.html`
  - `kap3/hashing-mac.html`
- Course summary:
  - Explain cryptography methods from slides.
  - Explain public/private keys, digital signatures, certificates and SSL/TLS handshake.
  - Apply cryptography methods correctly.
- Hovedtema:
  - Symmetrisk vs asymmetrisk kryptografi.
  - OTP, XOR, key reuse og integritet.
  - AES og driftsmodi.
  - Public/private key, signering og sertifikater.
  - TLS-handshake.
  - Hashing, MAC, HMAC, salting og passordhashing.
- Eksamenstyper:
  - Forklar algoritme/egenskap.
  - Sammenlign metoder.
  - Identifiser feil bruk.
- 2026-notat:
  - Høy prioritet for konseptforståelse og korrekt bruk. Ikke test matematisk detaljnivå som ikke støttes av slides.

## Kapittel 4: Autentisering og autorisasjon

- Slide decks:
  - `PPts/5.2026 authorization and authentication.pdf`
- Eksisterende sider:
  - `kap4/index.html`
  - `kap4/autentisering.html`
  - `kap4/jwt.html`
  - `kap4/multi-level.html`
  - `kap4/tilgangskontroll.html`
  - `kap4/kontrollhijacking.html`
- Course summary:
  - Explain DAC, MAC, RBAC and ABAC with pros and cons.
  - Explain Biba and Bell-LaPadula.
  - Explain SSO, SAML 2.0, OAuth 2.0 and OpenID.
  - Explain buffer overflow attack and mitigation.
- Hovedtema:
  - Authentication factors og MFA.
  - SSO, SAML, OAuth 2.0 og OIDC.
  - JWT-struktur og valideringsfeil.
  - DAC, MAC, RBAC, ABAC.
  - Bell-LaPadula, Biba og strong star.
  - Buffer overflow og kontrollflyt-hijacking.
- Eksamenstyper:
  - Sammenligning, særlig DAC vs MAC.
  - Definisjon + eksempel.
  - Kode-/konfigurasjonsgjenkjenning.
- 2026-notat:
  - Høy prioritet. Course summary bruker DAC vs MAC som eksplisitt eksempel på åpent eksamensspørsmål.

## Kapittel 5: Threat modeling

- Slide decks:
  - `PPts/6.2026 Threat modeling.pdf`
- Eksisterende sider:
  - `kap5/index.html`
  - `kap5/metodikk.html`
  - `kap5/notasjoner.html`
  - `kap5/stride.html`
- Course summary:
  - Explain what threat modeling is.
  - Explain attacker-centric vs software-centric threat models.
  - Apply misuse case, attack tree, bow-tie and data flow diagrams.
  - Explain and apply STRIDE.
- Hovedtema:
  - Threat modeling formål og tidspunkt.
  - Attacker-centric vs software-centric.
  - DFD, trust boundary og assets.
  - Misuse cases, attack trees og bow-tie.
  - STRIDE-kategorier og mitigasjoner.
- Eksamenstyper:
  - Klassifiser trusler.
  - Lag mini threat model.
  - STRIDE på attack points.
- 2026-notat:
  - Høy prioritet for anvendelse. 2025-sensur viser case-lignende deloppgaver, men 2026 skal ikke ha stor case; bruk mindre scenarioer.

## Kapittel 6: Risikohåndtering og SDL

- Slide decks:
  - `PPts/7.2026 Risk Management during development.pdf`
  - `PPts/8.2026 Security Development Activities and Lifecycles.pdf`
  - `PPts/9.2026 Security Development Activities and Lifecycles.pdf`
- Eksisterende sider:
  - `kap6/index.html`
  - `kap6/risikohåndtering.html`
  - `kap6/sdl.html`
  - `kap6/sikkerhetstesting.html`
- Course summary:
  - Explain risk management steps, such as RMF.
  - Explain quantification of risk.
  - Apply RMF to analyze system security.
  - Explain good and bad security requirements.
  - Define security requirements.
  - Define vulnerability score with CVSS.
  - Explain prescriptive vs descriptive SDL models and seven touchpoints.
- Hovedtema:
  - Business goals, impact dimensions og technical risks.
  - Likelihood, impact og risk treatment.
  - CVSS og begrensninger.
  - Security requirements og Firesmith-regler.
  - Microsoft SDL, SAMM, BSIMM og seven touchpoints.
  - SAST, DAST, IAST og testingens rolle.
- Eksamenstyper:
  - List og vurder risiko.
  - Formuler sikkerhetskrav.
  - CVSS-metrikker.
  - Forklar SDL-praksiser.
- 2026-notat:
  - Høy prioritet. Nyere eksamener tester risk assessment, krav og CVSS.

## Kapittel 7: LLM og programvaresikkerhet

- Slide decks:
  - `PPts/9.2026 LLM and Software Security.pdf`
- Eksisterende sider:
  - `kap7/index.html`
  - `kap7/ai-utvikling.html`
  - `kap7/llm-angrep.html`
  - `kap7/llm-forsvar.html`
  - `kap7/ai-forsvar-anvendelser.html`
- Course summary:
  - Explain what AI assistants can do.
  - Explain benefits and risks of AI code assistants.
  - Explain reasons for vulnerable code patterns in LLM output.
  - Explain good developer practices for vulnerable code generation.
- Hovedtema:
  - AI code assistants som støtteverktøy.
  - Sensitive data leakage.
  - Vulnerable code suggestions.
  - Overlooking security.
  - Prompt injection, jailbreak og forsvar.
  - Secure developer practices with LLMs.
- Eksamenstyper:
  - List risikoer.
  - Forklar årsak og mottiltak.
  - Sammenlign AI for security, security for AI og malicious AI.
- 2026-notat:
  - Høy prioritet som nytt tema. Hold spørsmål praktiske og knyttet til utviklerpraksis.

## Kapittel 8: Mikrotjenester og supply chain

- Slide decks:
  - `PPts/10.2026 Microservice security version 1.pdf`
  - `PPts/10.2026 software supply chain security version 1.pdf`
- Eksisterende sider:
  - `kap8/index.html`
  - `kap8/mikrotjenester.html`
  - `kap8/supply-chain.html`
- Course summary:
  - Explain microservice architecture.
  - Explain microservice security challenges and countermeasures.
  - Explain microservice security patterns.
  - Explain software supply threats and countermeasures.
  - Explain transparency technologies such as SBOM.
- Hovedtema:
  - Microservice security challenges.
  - Polyglot architecture og kompetanse-/patching-risiko.
  - mTLS, API gateways, service mesh og circuit breaker.
  - Supply chain attack steps: compromise, alteration, propagation, exploitation.
  - Dependency confusion, typosquatting, SCA, provenance, signing og SBOM.
- Eksamenstyper:
  - Forklar mønster eller utfordring.
  - List angrepssteg.
  - Match mottiltak til threat.
- 2026-notat:
  - Høy prioritet. 2025-sensur tester både supply chain-steg og polyglot microservices.

## Kapittel 9: Personvern og databeskyttelse

- Slide decks:
  - `PPts/11.2026 NTNU Guest Lecture Data Protection TDT4237 Spring 2026.pdf`
- Eksisterende sider:
  - `kap9/index.html`
  - `kap9/gdpr.html`
  - `kap9/privacy-engineering.html`
- Course summary:
  - Explain data privacy and GDPR basics.
  - Explain how to process personal data.
  - Explain how to comply with data privacy principles.
  - Explain data privacy activities and roles during product development.
  - Understand DPIA.
- Hovedtema:
  - Privacy vs confidentiality.
  - Personal data og special categories.
  - GDPR-prinsipper.
  - Controller, processor, DPO og accountability.
  - DPIA og privacy by design/default.
  - Dataminimering, pseudonymisering og retention.
- Eksamenstyper:
  - Definer og sammenlign.
  - List prinsipper/roller.
  - Anvend prinsipp på utviklingssituasjon.
- 2026-notat:
  - Høy prioritet. Course summary bruker privacy vs confidentiality som åpent eksempel.

## Kapittel 10: Statisk analyse og AI-sikkerhet

- Slide decks:
  - `PPts/12.2026 TDT4237_Guest_Lecture_SAST-2026.pdf`
  - `PPts/12.2026 Guest Lecture AI and security.pdf`
- Eksisterende sider:
  - `kap10/index.html`
  - `kap10/sast.html`
  - `kap10/ai-sikkerhet.html`
- Course summary:
  - Explain different static analysis approaches.
  - Explain how AI and cybersecurity relate: AI for cybersecurity, malicious AI and cybersecurity for AI.
  - Explain prompt injection and jailbreaking attacks.
- Hovedtema:
  - SAST, dataflow, taint tracking og false positives.
  - Static vs dynamic analysis.
  - AI for cybersecurity.
  - Malicious use vs malicious abuse of AI.
  - Adversarial ML, prompt injection, jailbreak og concept drift.
- Eksamenstyper:
  - Forklar analysemetode.
  - Sammenlign AI-begreper.
  - Gi eksempel.
- 2026-notat:
  - Medium til høy prioritet. Nyere eksamener tester AI/security-begreper, concept drift og malicious use/abuse.

## Relevansregler for spørsmål

- Test definisjoner, mekanismer, sammenligninger, metoder, vanlige feil og anvendelse.
- Ikke lag egne spørsmål om slide-anekdoter, merkevarenavn, eksakte payload-strenger, datoer eller nyhetseksempler.
- Eksempler kan brukes i full løsning, men skal ikke være selve læringsmålet.
- Hvert kapittel skal ha spørsmål som ligner eksamensform: forklar, sammenlign, finn sårbarhet, foreslå forsvar, vurder risiko eller anvend modell.
