# CAPITAL
Realistic Investment Simulator


## CAPITAL V15.0

Spill: https://menes800.github.io/CAPITAL/

Gratis mobiltilpasset investeringssimulator. Ingen database, betalte API-er eller ekte penger.

### Nytt i V6–V15
- Betalingsstans, gjeldsoppgjør og lånesperre; tre lokale lagringsplasser og vanskelighetsgrader.
- Karriere, studier, jobbsøking, pensjon, generasjoner, bil, egen bolig og budsjett.
- 34 instrumenter fra start, to senere børsnoteringer, avnotering, søk, sektorer og automatisk investering.
- Seks utleie-/næringseiendomstyper, oppussing, refinansiering, kontrakter og byggeprosjekter.
- Bedriftsutvikling, ansatte, utstyr, markedsføring, oppkjøp, holding, selskapsreserve og lån.
- Konjunkturer, valutaeksponering, årsrapporter og risikonøkkeltall.
- Nyheter → Sjekk etter oppdateringer, lokal lagring, import/eksport og støtte for hjemskjerm.

### Publisering
GitHub Pages: main, root. Ved fremtidige utgivelser oppdater RELEASE/RELEASE_NUMBER i index.html, version.json og cacheversjonen i sw.js.

V5-koden er bevart i grenen backup-v5. Gamle lokale spill migreres ved oppstart. Eksporter sikkerhetskopi før større oppgraderinger.

Modellene er forenklede og skal ikke brukes som økonomisk rådgivning. Ingen påstand om at skatte-, låne- og selskapsreglene tilsvarer gjeldende lovverk.

## V16.0 – grensesnittoverhaling
Kompakte oversikter, egne detaljvinduer for investeringer og eiendeler, handel i egne vinduer med kostnadsoversikt og bekreftelse. Menybasert økonomiside. Eksisterende lagringsformat og spillmotor er beholdt.

## V20.0
Fem faner, innstillinger via tannhjul, balanserte økonomiske modeller, veiledning, personlige mål, favoritter, automatisk sparing og nedbetaling, statistikk i nominelle og inflasjonsjusterte kroner. V16 er bevart i backup-v16. Eldre lagringer sikkerhetskopieres før migrering. Motor (engine.js), grensesnitt (app.js) og stil (style.css) er separate. Oppdater version.json, RELEASE og versjonerte ressurser/service worker ved nye utgivelser.

## V21.3 – finansiering, gjeld og design
Ny startøkonomi (normal 25 000 kr, månedlige budsjettutgifter 23 000 kr), lengre karrierestige og uforutsette utgifter. Valgfri egenkapital/løpetid ved eiendom, egen bolig, bil, bedrift og oppkjøp. Gjeldsregister med ekstra avdrag, automatikk, låneomlegging og refinansiering av eiendom. Tickermerker for 36 instrumenter, nye menyikoner og CAPITAL-logo. Gamle lagringer sikkerhetskopieres separat før migrering. Historiske avdrag før V21 kan ikke rekonstrueres. V20 er bevart i backup-v20. Alle økonomiske regler er forenklede spillregler.

## V22.0 – oversikt og navigering
Ny forside med tilgjengelige penger, formue og gjeld, månedlig prognose for inntekter/utgifter og handlingssnarveier. Tydelig investeringsmeny, Penger og Jobb og liv, samt mørk blå, lys og grønn fargeprofil. Økonomimotor og lagringsformat uendret. Prognosen utelater uforutsette utgifter og variable investeringshendelser; siste måneds kontantendring vises separat.

## V23.7 – Konsern og strategi
Separat konsernkonto, selskapskjøp og finansiering, interne kapitaloverføringer/lån, holdingportefølje, to ledertyper og tre strategier. Konsern med vedvarende underskudd avvikles; leder suspendert ved likviditetskrise. Generasjonsskifte beholder lønn, jobb, kompetanse og erfaring. Årsrapport stopper tiden 1. januar før månedsoppgjøret, og må godkjennes. Strategiske hendelser krever valg. Før/etter-beregning ved finansiering, aksjehandel og eiendomssalg. Fire hovedfaner; nyheter øverst. V22 sikkerhetskopiert på backup-v22. Første rapport fra migrert lagring dekker kun perioden etter oppgradering. Selskapsøkonomi og skatt er forenklede spillmodeller, ikke fullstendig konsernregnskap. Autopilot håndterer reserve, overskudd, gjeld og verdipapirer, men ikke alle driftsvalg. Historisk fullstendig kontantstrøm kan ikke rekonstrueres.

## V24.0 – Karriere og balanse
22 yrker med individuelle krav og 12 måneders sperre mellom frivillige jobbskifter. Frivillig kurs hvert andre år; gamle ventende kompetansedilemmaer fjernes ved migrering. Øvrige dilemmaer tidligst etter 18 måneder. Årsrapporten er fortsatt obligatorisk. Holding: 450 kr grunnadministrasjon, 1200/3500 kr ledertillegg per måned i startårets kroner, automatisk overskuddsoverføring, kontantbuffer basert på gjeldsterminer, tidligere likviditetstiltak, månedsoversikt og endret bedriftsøkonomi. Alle tall er spillregler. V23.7 bevart i backup-v23.7.

## V26.0 – økonomi og kvalitet
Datterselskaper etableres med driftskapital, finansiering viser riktig rente, konsernet prioriterer reserver og kan realisere verdipapirer ved kapitalbehov. Valgfri automatisk utvikling av lønnsomme datterselskaper. Opptil 100 samtidige private/holding-spareavtaler, fast beløp eller prosent av fri kapital, månedlig/kvartalsvis/årlig, pause og individuell buffer. Leieprognose, faktiske leieoppgjør, leienivå og automatisk fornyelse. Separate registrerte inntekter/kostnader for privat, holding og datterselskaper, eliminering av interne utdelinger, avdrag adskilt, reell formue i 2027-kroner. Historiske regnskapsposter før V26 rekonstrueres ikke; første rapport etter migrering merkes delvis. Rapportene er ikke fullstendig dobbelt bokholderi. Lokal JSON-spilleanalyse inneholder spillstatus og siste 2000 loggposter. Antallsknapper setter antall, ikke tillegg. V24 sikkerhetskopiert i backup-v24. Ingen betalte tjenester. Test: 18 simulerte 20-årsscenarioer, 342 rapportgodkjenninger, 36 dilemmaer, kontroll av låneterminer og kapitaloverføringer, simulerte DOM-tester av spareavtaler og handel. Ikke fysisk iPhone-testet.

## V26.1 – Holding
Månedsprognose og avsluttet kontoperiode med avstemming. Egen oversikt over datterselskaper, leie, utbytte, kontorenter, kapitalbevegelser og finansiering. Manuell drift overfører positivt driftsoverskudd innenfor datterselskapets buffer. Strategiautopilot investerer maksimalt 65 % av løpende registrert kontantoverskudd innenfor fri reserve; eksplisitte spareavtaler kan bruke fri kapital. Frivillig automatisk utbytte begrenset av buffer og registrert overskudd. Overføring av private aksjer, gjeldfrie eiendommer og gjeldfrie bedrifter som forenklet kapitalinnskudd uten skatteoppgjør. Ni tiårssimuleringer med finansiert holding bestod; migrering og nettoformue ved aksjeoverføring kontrollert. Tidligere kontoavstemming kan ikke rekonstrueres. V26 bevart på backup-v26. Ingen fysisk iPhone-test.

## V26.6 – Konsernstyring
Konsernbank med rentebærende sparekonto og automatisk frigjøring av reserve, registrert opptjent overskudd adskilt fra kapitalinnskudd, tilbakebetaling av kapital etter forenklede spillregler, styringsmandat med fullmakt og automatisk håndtering av kundetap/vedlikehold, beslutningslogg, prosentfordeling av løpende overskudd, vekstreserve, målrettet fordeling av nye verdipapirkjøp, interne lån med rente og nedbetaling, individuell driftsreserve og utdeling for datterselskaper, seks nye bransjer, konsernstruktur, balanse og separate rapporter, transaksjonsjournal og konserneksport. Eget numerisk tastatur og antallsvalg i holding. V26.1 beholdes på backup-v26.1. Ved migrering brukes eksisterende kontantsaldo som anslag for innskutt kapital; eldre opptjent overskudd kan ikke rekonstrueres. Forenklet regnskap og skatt, ikke fullstendig dobbelt bokholderi. Deleierskap, fusjoner, uavhengige ledere per datterselskap, full automatisk porteføljerebalansering og kalkulator utenfor holding er ikke ferdigstilt. 12 tiårsscenarioer, 1440 månedsoppgjør, 120 årsgodkjenninger, 2 avviklinger, simulert grensesnitt og migrering testet. Ikke fysisk iPhone-testet.

## V30.0 – Brukervennlighet og økonomi
Felles kalkulator åpnes på trykk på numeriske felt, med avbryt og bruk. Kjøp og salg har kompakt oppsett og fast handlingsområde med totalsum. Holding har færre dupliserte menyer, direkte innganger og forbedret konsolidert rapportering. Vekstreserve beskyttes ved automatiske investeringer; leieprognoser og finansiering er mer konsekvente. Generasjonsskifte beholder eiendeler og gjeld, men starter ny karriere. Langsiktig inflasjonsmål 0,8 % (lett/normal), 1,5 % (realistisk), nominelle historiske verdier beholdes. V26.7 sikkerhetskopiert. Tester: 12 tiårssimuleringer (1440 månedsoppgjør, 120 årsrapporter, 2 avviklinger), migrering, generasjonsskifte og simulert DOM for kalkulator/kjøp. Ytterligere korte tester etter siste regnskapsrettelser. Ikke fysisk iPhone-testet; regnskap er fortsatt en forenklet spillmodell, ikke fullstendig dobbelt bokholderi. Deleierskap, fusjoner og selvstendige ledere i hvert datterselskap gjenstår.

## V30.7 – Stabilitet og sammenheng
Datterselskaper registrerer opptjent resultat separat fra lån og kapitalinnskudd. Utdeling begrenses av opptjent resultat og reserve. Interne utdelinger elimineres i konsernresultatet. Felles bufferkontroll ved ekstra avdrag, strengere lånevurdering og ny likviditetsmeny før gjeldsoppgjør. Valgfri automatisk overføring til privatkonto ved likviditetsbehov (utbytte eller tilbakebetaling av innskutt kapital etter spillreglene). Konsernets spareavtaler kan bruke sparekonto, og lederens investeringsbudsjett reduseres med gjennomførte avtaler i stedet for å bli slått av. Tre måneders ventetid for erfarne stillinger etter frivillig oppsigelse. Egen Holding-fane, færre snarveier, anslåtte renter og utbytter i månedsøkonomien, kontantoverskudd etter sparing, korrekt desimaltrinn og fast bekreftelsesområde ved finansiering. Budsjettgrensen er samordnet med spillmotoren. Migrering fra V30.0 bevarer nettoformue, kontanter og eiendeler; tidligere holdingoverskudd er arkivert i legacyEarned og disponibelt opptjent overskudd settes konservativt til null, ettersom gamle poster kan være feil. V30.0 sikkerhetskopiert på backup-v30. Tester: 120 femårssimuleringer, 7200 månedsoppgjør og 600 årsrapporter; 24 scenarier med frivillig oppsigelse og aktiv likviditetshjelp uten avvikling. Åtte målrettede regresjonsscenarioer kan kjøres med node tests/regression.cjs. Simulert UI-test av navigasjon, finansiering, desimaltrinn og spareavtaler. Ikke fysisk iPhone-testet. Regnskap er fortsatt forenklet; fullstendig dobbelt bokholderi, fusjoner, deleierskap, separate datterselskapsledere, komplett søknadsprosess, fagspesifikk utdanning, overtid, deltidsarbeid, nye livsstilsvalg og full porteføljerebalansering er ikke ferdigstilt.
