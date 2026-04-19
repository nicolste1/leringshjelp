# Læringshjelp — arbeidsområde

## Mapper

| Mappe | Rolle |
|--------|--------|
| **`KTN/`** | **Inspirasjon:** Kildekoden til [KTN](https://github.com/KnutOplandMoen/KTN) (TTM4100-pensumsnettsted) — statisk struktur med kapittelmapper, felles stil, quiz, språkbytte og AI-chat med RAG. Brukes som referanse for utforming og innholdsorganisering, ikke som produktkode for den nye plattformen. |
| **`laringsplatform/`** | **Prosjektmappe:** Her bygges den generelle læringsplattformen beskrevet nedenfor. |

---

## Hvordan vi forstår ideen

Målet er en **generell læringsplattform**, ikke bundet til ett fag. Brukeren (eller læreren) **leverer pensum** for et valgfritt fag — for eksempel KTN/TTM4100 eller annet materiale.

Fra dette pensumet skal applikasjonen, via en **arbeidsflyt der AI spiller en sentral rolle**, **generere en nettstedstruktur i samme ånd som KTN-siden**: oversiktlige kapitler/temaer, lesbare HTML-sider, felles stil, og eventuelt tilleggsfunksjoner i KTN-stil (quiz, flerspråklighet, kontekstbevisst hjelp) der det gir mening.

Kort sagt: **pensum inn → strukturert, kurativ «kurs-nettsted» ut**, med menneskelig kvalitetssikring der du ønsker det i prosessen.

---

## Tanker for videre utvikling (utkast)

Disse valgene bør avklares og itereres når du starter implementasjon i `laringsplatform/`:

1. **Inndata til pensum** — Ren tekst, Markdown, PDF, lenker, eller opplasting av flere filer? Valget styrer hvordan du splitter i kapitler og seksjoner.
2. **Genereringspipeline** — Typisk: struktur (innholdsfortegnelse) → per-side innhold → felles `style.css` / komponenter → valgfri sekundærpasse (quiz-spørsmål, glossar). Alt kan være ett eller flere AI-steg med maler inspirert av `KTN/`-layout.
3. **Teknisk form** — Statiske HTML-sider (som KTN), eller et rammeverk (f.eks. med komponentgjenbruk og build-steg) om du trenger skalering og gjentakbare maler.
4. **AI-chat / RAG** — Om du vil speile KTN: indekser det genererte eller kildepensumet for søk i kontekst, og koble til et API-endepunkt (lik `api/chat.js`-mønsteret i KTN) med tydelige fag- og siteringsgrenser.
5. **Kvalitet og trygghet** — Manuell gjennomgang av kapitler, fastsatte sannhets-/kildeknapper, og versjonering av genererte «bygg» av nettstedet.

Start enkelt (f.eks. «Markdown pensum → én generert mappe med HTML»), og utvid med workflow og UI når kjernen fungerer.

---

*Sist oppdatert som strukturbeskrivelse for dette arbeidsområdet.*
