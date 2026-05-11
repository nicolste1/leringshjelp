# SLIDE_INDEX

Denne indeksen beskriver testbare konsepter fra slides og 2026 course summary. Den er laget for spørsmålsgenerering, ikke som fullstendig slide-referat.

## Kapittel 1: Introduksjon og sikkerhetsprinsipper

### Topic: Security goals and principles

- **kap1-c01** [high · definition]
  - Statement: CIA-triaden beskriver konfidensialitet, integritet og tilgjengelighet som tre grunnleggende sikkerhetsmål med reelle avveiinger.
  - Skill: Definere CIA og forklare en konflikt mellom målene.
  - Sources: Security principles, course summary.
- **kap1-c02** [high · method]
  - Statement: Defense in depth reduserer risiko ved å legge flere uavhengige kontroller rundt samme verdi.
  - Skill: Foreslå lagvise kontroller for et enkelt system.
- **kap1-c03** [medium · method]
  - Statement: Least privilege begrenser skade ved at brukere og tjenester bare får nødvendige rettigheter.
  - Skill: Identifisere overprivilegert tilgang og foreslå reduksjon.
- **kap1-c04** [medium · edge-case]
  - Statement: Fail-safe defaults betyr at systemet skal nekte tilgang når policy eller konfigurasjon mangler.
  - Skill: Skille fail-open og fail-closed i et scenario.

### Coverage summary
- Concept nodes: 4
- High: 2
- Medium: 2

## Kapittel 2: OWASP Top 10

### Topic: Injection and web vulnerabilities

- **kap2-c01** [high · method]
  - Statement: Injection oppstår når utrygg input tolkes som kommando, spørring eller kode i en interpreter.
  - Skill: Gjenkjenne injection i kode og foreslå parameterisering eller tilsvarende kontroll.
- **kap2-c02** [high · comparison]
  - Statement: Reflected, stored og DOM-basert XSS skiller seg i hvor input kommer inn, hvor den lagres og når nettleseren tolker den som script.
  - Skill: Sammenligne XSS-varianter og velge relevante forsvar.
- **kap2-c03** [high · method]
  - Statement: Kontekst-riktig output encoding er primærforsvaret mot XSS; CSP er defense-in-depth.
  - Skill: Forklare hvorfor encoding må tilpasses HTML-, attributt-, URL- eller JavaScript-kontekst.
- **kap2-c04** [high · method]
  - Statement: Broken access control oppstår når serveren ikke sjekker om en autentisert bruker har lov til å utføre en konkret handling på en konkret ressurs.
  - Skill: Identifisere IDOR og beskrive server-side authorization.
- **kap2-c05** [medium · method]
  - Statement: CSRF utnytter nettleserens automatiske credentials og krever forsvar som CSRF-token og SameSite-cookie.
  - Skill: Forklare CSRF og velge relevante kontroller.
- **kap2-c06** [high · method]
  - Statement: Security logging and monitoring failures gjør aktive angrep og misbruk vanskelig å oppdage, eskalere og etterforske.
  - Skill: Liste manglende logging/alerting og foreslå forbedringer.
- **kap2-c07** [medium · edge-case]
  - Statement: SSRF lar angriper få serveren til å sende requests mot interne eller privilegerte mål.
  - Skill: Forklare cloud metadata-risiko og nettverks-/allowlist-forsvar.
- **kap2-c08** [medium · method]
  - Statement: Injection-skade begrenses med least privilege, feilbegrensning, nøkkelhåndtering og kryptering av sensitive data.
  - Skill: Skille forebygging fra skadebegrensning.

### Coverage summary
- Concept nodes: 8
- High: 5
- Medium: 3

## Kapittel 3: Kryptografi

### Topic: Correct cryptographic use

- **kap3-c01** [high · comparison]
  - Statement: Symmetrisk kryptografi bruker samme nøkkel til kryptering og dekryptering, mens asymmetrisk kryptografi bruker nøkkelpar.
  - Skill: Velge riktig nøkkel i en enkel krypterings- eller signeringssituasjon.
- **kap3-c02** [high · edge-case]
  - Statement: OTP er bare sikkert når nøkkelen er tilfeldig, like lang som meldingen og aldri gjenbrukes.
  - Skill: Forklare XOR-basert key reuse-lekkasje.
- **kap3-c03** [high · relation]
  - Statement: Kryptering gir konfidensialitet, men ikke nødvendigvis integritet.
  - Skill: Forklare hvorfor MAC eller autentisert kryptering trengs.
- **kap3-c04** [medium · method]
  - Statement: TLS, sertifikater og digitale signaturer kobler public key-kryptografi til autentisert kommunikasjon.
  - Skill: Forklare hovedrollen til sertifikat, CA og handshake.
- **kap3-c05** [high · method]
  - Statement: Passord skal hashes med salt og kostbar passordhashing, ikke med rask generell hash alene.
  - Skill: Forklare hvorfor MD5/SHA-256 uten salt er utilstrekkelig.
- **kap3-c06** [medium · edge-case]
  - Statement: Feil modus, IV/nonce-gjenbruk og ECB kan ødelegge sikkerheten selv når algoritmen er sterk.
  - Skill: Gjenkjenne feil bruk av blokkchiffer.

### Coverage summary
- Concept nodes: 6
- High: 4
- Medium: 2

## Kapittel 4: Autentisering og autorisasjon

### Topic: Identity, access control and MLS

- **kap4-c01** [high · definition]
  - Statement: Autentisering verifiserer identitet; autorisasjon avgjør hva identiteten får gjøre.
  - Skill: Skille begrepene i et scenario.
- **kap4-c02** [high · method]
  - Statement: Authentication factors grupperes som noe du vet, har eller er; MFA øker sikkerheten ved å kreve uavhengige faktorer.
  - Skill: Gi eksempler på faktorer og vurdere svakheter.
- **kap4-c03** [high · comparison]
  - Statement: DAC lar eieren kontrollere deling, mens MAC bruker sentral klassifisering av subjekt og objekt.
  - Skill: Sammenligne DAC og MAC med eksempel.
- **kap4-c04** [medium · comparison]
  - Statement: RBAC gir rettigheter via roller, mens ABAC bruker attributter ved bruker, ressurs, handling og kontekst.
  - Skill: Velge passende modell for et tilgangsscenario.
- **kap4-c05** [high · relation]
  - Statement: Bell-LaPadula beskytter konfidensialitet med no read up og no write down; Biba beskytter integritet med motsatte retninger.
  - Skill: Forklare star property og strong star.
- **kap4-c06** [medium · method]
  - Statement: SSO, SAML, OAuth 2.0 og OpenID Connect skiller autentisering, autorisasjon og identitetsinformasjon.
  - Skill: Forklare hovedrollen til OAuth/OIDC.
- **kap4-c07** [medium · edge-case]
  - Statement: Session tokens må være uforutsigbare, fornyes ved autentisering og ikke lekkes via URL.
  - Skill: Identifisere session fixation eller token prediction.
- **kap4-c08** [medium · method]
  - Statement: Buffer overflow kan hijacke kontrollflyt; sikre funksjoner, compiler-defenses og minnesikre språk reduserer risiko.
  - Skill: Gjenkjenne buffer overflow og foreslå forsvar.

### Coverage summary
- Concept nodes: 8
- High: 4
- Medium: 4

## Kapittel 5: Threat modeling

### Topic: Threat modeling methods

- **kap5-c01** [high · definition]
  - Statement: Threat modeling er en strukturert metode for å identifisere og prioritere trusler før eller under utvikling.
  - Skill: Forklare formålet med threat modeling.
- **kap5-c02** [high · comparison]
  - Statement: Attacker-centric modeller beskriver trusselaktører og attributter, mens software-centric modeller tar utgangspunkt i systemets design.
  - Skill: Lage enkel attacker-centric modell med attributter.
- **kap5-c03** [high · method]
  - Statement: DFD-er viser prosesser, datalagre, dataflyter og trust boundaries som grunnlag for trusselanalyse.
  - Skill: Identifisere attack points i et enkelt DFD.
- **kap5-c04** [high · method]
  - Statement: STRIDE klassifiserer trusler som Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service og Elevation of Privilege.
  - Skill: Mappe trusler til STRIDE og foreslå mitigasjon.
- **kap5-c05** [medium · method]
  - Statement: Misuse cases, attack trees og bow-tie gir ulike måter å strukturere angrep og barrierer på.
  - Skill: Velge modell etter analysebehov.

### Coverage summary
- Concept nodes: 5
- High: 4
- Medium: 1

## Kapittel 6: Risikohåndtering og SDL

### Topic: Risk, requirements and lifecycles

- **kap6-c01** [high · method]
  - Statement: Risk management kobler business goals, impact dimensions, threats, likelihood og treatment til konkrete beslutninger.
  - Skill: Vurdere risiko i et lite scenario.
- **kap6-c02** [high · formula]
  - Statement: Risiko vurderes ofte gjennom sannsynlighet og konsekvens, men sikkerhetsrisiko er vanskelig å kvantifisere presist.
  - Skill: Begrunne en risikorangering.
- **kap6-c03** [high · method]
  - Statement: CVSS beskriver teknisk alvorlighet gjennom metrikkverdier, men er ikke det samme som forretningsrisiko.
  - Skill: Velge CVSS-base metrics for en sårbarhet.
- **kap6-c04** [high · method]
  - Statement: Gode sikkerhetskrav sier hva som skal oppnås, er testbare og unngår å hardkode løsning uten grunn.
  - Skill: Skrive og forbedre sikkerhetskrav.
- **kap6-c05** [medium · comparison]
  - Statement: Prescriptive SDL-modeller sier hva organisasjonen bør gjøre, mens descriptive modeller beskriver hva modne organisasjoner faktisk gjør.
  - Skill: Sammenligne Microsoft SDL, SAMM og BSIMM på høyt nivå.
- **kap6-c06** [medium · method]
  - Statement: SAST, DAST og IAST finner ulike typer feil på ulike tidspunkter og har ulik dekning og støy.
  - Skill: Velge testmetode for en gitt situasjon.

### Coverage summary
- Concept nodes: 6
- High: 4
- Medium: 2

## Kapittel 7: LLM og programvaresikkerhet

### Topic: AI-assisted secure development

- **kap7-c01** [high · relation]
  - Statement: LLM-assistenter kan øke produktivitet, men kan også lekke sensitive data, foreslå sårbar kode og gi falsk trygghet.
  - Skill: Liste risikoer og forklare mottiltak.
- **kap7-c02** [high · method]
  - Statement: Trygg bruk av AI code assistants krever review, testing, hemmelighetskontroll og eksplisitt sikkerhetskrav i prompt og arbeidsflyt.
  - Skill: Foreslå utviklerpraksiser som reduserer LLM-risiko.
- **kap7-c03** [medium · edge-case]
  - Statement: Prompt injection og jailbreak forsøker å få modellen eller agenten til å følge angriperens instruksjoner i stedet for systemets intensjon.
  - Skill: Skille prompt injection fra vanlig inputfeil.
- **kap7-c04** [medium · relation]
  - Statement: Vulnerable code patterns kan oppstå fordi modellen imiterer usikker treningstekst, mangler kontekst eller optimaliserer for syntaks fremfor sikkerhet.
  - Skill: Forklare hvorfor AI-generert kode må behandles som uverifisert.

### Coverage summary
- Concept nodes: 4
- High: 2
- Medium: 2

## Kapittel 8: Mikrotjenester og supply chain

### Topic: Distributed systems and dependencies

- **kap8-c01** [high · definition]
  - Statement: Microservice architecture deler systemet i små tjenester, men øker behovet for sikker tjeneste-til-tjeneste-kommunikasjon.
  - Skill: Forklare nye security challenges i microservices.
- **kap8-c02** [medium · edge-case]
  - Statement: Polyglot architecture gir ulike språk, biblioteker og release cycles, som øker patching- og kompetanserisiko.
  - Skill: Forklare sikkerhetsutfordringer ved polyglot microservices.
- **kap8-c03** [medium · method]
  - Statement: mTLS, service mesh, API gateway, secrets management og circuit breaker er mønstre som begrenser autentiserings-, hemmelighets- og feilspredningsrisiko.
  - Skill: Knytte mønster til trussel.
- **kap8-c04** [high · method]
  - Statement: Supply chain attacks følger ofte stegene compromise, alteration, propagation og exploitation.
  - Skill: Forklare stegene med et eksempel.
- **kap8-c05** [high · method]
  - Statement: SBOM, signering, provenance, SCA og låste dependencies øker transparens og reduserer dependency-risiko.
  - Skill: Foreslå kontroller for dependency confusion eller typosquatting.

### Coverage summary
- Concept nodes: 5
- High: 3
- Medium: 2

## Kapittel 9: Personvern og databeskyttelse

### Topic: GDPR and privacy engineering

- **kap9-c01** [high · comparison]
  - Statement: Privacy handler om kontroll over egne hemmeligheter, mens confidentiality er en plikt til å beskytte andres hemmeligheter.
  - Skill: Sammenligne privacy og confidentiality med eksempel.
- **kap9-c02** [high · definition]
  - Statement: GDPR-prinsippene inkluderer lawfulness, fairness and transparency, purpose limitation, data minimization, accuracy, storage limitation, integrity/confidentiality og accountability.
  - Skill: Liste og anvende prinsipper.
- **kap9-c03** [medium · relation]
  - Statement: Controller bestemmer formål og midler, processor behandler på vegne av controller, og accountability krever dokumentasjon.
  - Skill: Identifisere roller i et scenario.
- **kap9-c04** [medium · method]
  - Statement: DPIA brukes for å forstå og redusere personvernrisiko ved høy risiko-behandling.
  - Skill: Forklare når DPIA er relevant og hva den bør inneholde.
- **kap9-c05** [high · method]
  - Statement: Privacy by design/default omsetter personvernprinsipper til arkitektur, standardinnstillinger, dataminimering og retention.
  - Skill: Foreslå privacy engineering-kontroller.

### Coverage summary
- Concept nodes: 5
- High: 3
- Medium: 2

## Kapittel 10: Statisk analyse og AI-sikkerhet

### Topic: Analysis and AI security

- **kap10-c01** [high · method]
  - Statement: SAST analyserer kode uten å kjøre den og kan bruke mønstre, control flow, dataflow og taint tracking.
  - Skill: Forklare hva SAST finner og hva den ikke finner.
- **kap10-c02** [medium · comparison]
  - Statement: Static og dynamic analysis har ulike styrker: static ser kodebaner tidlig, dynamic observerer runtime-atferd.
  - Skill: Velge analysemetode etter situasjon.
- **kap10-c03** [high · comparison]
  - Statement: AI for cybersecurity, malicious use of AI og cybersecurity for AI er tre ulike relasjoner mellom AI og sikkerhet.
  - Skill: Sammenligne kategoriene med eksempel.
- **kap10-c04** [high · comparison]
  - Statement: Malicious abuse of AI angriper AI-systemet, mens malicious use of AI bruker AI til å angripe andre systemer.
  - Skill: Gi eksempel på begge.
- **kap10-c05** [medium · edge-case]
  - Statement: Concept drift oppstår når datadistribusjonen endres over tid slik at en modell blir mindre pålitelig.
  - Skill: Forklare drift og behov for monitorering/retrening.
- **kap10-c06** [medium · method]
  - Statement: Prompt injection og jailbreak angriper LLM-baserte systemer ved å manipulere instruksjoner og kontekst.
  - Skill: Foreslå grunnleggende forsvar i applikasjonslaget.

### Coverage summary
- Concept nodes: 6
- High: 3
- Medium: 3

## Global coverage summary

- Total concept nodes: 57
- High: 34
- Medium: 23
- Low: 0

Alle high og medium concepts skal dekkes av spørsmål. Dersom et spørsmål dekker flere concept IDs, må løsningen tydelig vise alle konsepter.
