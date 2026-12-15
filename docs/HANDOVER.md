# Överlämning: Spelinsikt – kunskapssidor, självtest och SEO

Fristående bygge, konverterat till en statisk GitHub Pages-sajt. Inget är publicerat på spelinsikt.se. Dokumentet beskriver vad som finns, vad som är kontrollerat och vad som behöver göras i produktionsrepot.

## 1. Sidor, sökfrågor och metadata

| URL | Huvudsökfråga | Title | Metabeskrivning |
| --- | --- | --- | --- |
| `/` | sluta spela app / stöd spelberoende anhörig | Sluta spela tillsammans – app för spelare och anhöriga \| Spelinsikt | Gratis app där spelare och anhöriga gör resan tillsammans: gemenskap, dagliga verktyg och en spelblockerare som meddelar din stödperson om den stängs av. |
| `/about-us` | spelinsikt om oss | Om oss – föreningen bakom Spelinsikt \| Spelinsikt | Spelinsikt är en ideell förening startad av två personer med egen erfarenhet av spelberoende. Läs varför vi startade och vad vi erbjuder spelare och anhöriga. |
| `/contact` | spelinsikt kontakt | Kontakt – hör av dig till Spelinsikt \| Spelinsikt | Kontakta den ideella föreningen Spelinsikt med frågor om appen, samarbeten eller volontärarbete. Här hittar du också vägar till akut stöd vid spelproblem. |
| `/spelberoende` | vad är spelberoende | Vad är spelberoende? Tecken, hjälp och stöd \| Spelinsikt | Spelberoende innebär att man tappat kontrollen över sitt spelande om pengar. Här förklarar vi vad det är, hur det märks och hur du söker hjälp. |
| `/spelberoende/tecken` | tecken på spelberoende | Tecken på spelproblem – så märks det i vardagen \| Spelinsikt | Jagar du förluster, döljer spelandet eller lånar till spel? Här är vanliga tecken på spelproblem, vad de betyder och vad du kan göra nu. |
| `/sluta-spela` | sluta spela / hur slutar man spela om pengar | Hur slutar jag spela om pengar? Första stegen \| Spelinsikt | Konkreta steg du kan ta i dag för att sluta spela om pengar: berätta för någon, stäng av dig via Spelpaus, begränsa pengarna och hitta stöd. |
| `/anhorig` | anhörig spelberoende / min partner spelar bort pengar | Anhörig till någon med spelproblem – stöd och råd \| Spelinsikt | Spelar din partner bort pengar? Så kan du inleda samtalet, sätta gränser, skydda din ekonomi och få eget stöd som anhörig till någon med spelproblem. |
| `/spelberoende/behandling` | behandling spelberoende | Behandling och stöd vid spelberoende \| Spelinsikt | Anpassad KBT är den behandling som rekommenderas vid spelberoende. Så söker du vård – och så skiljer sig behandling, självhjälp och kamratstöd åt. |
| `/blockera-spelsidor` | blockera spelsidor / spelpaus | Blockera spelsidor på mobil och dator \| Spelinsikt | Spelpaus stänger av dig från spelbolag med svensk licens. En spelblockerare kan komplettera skyddet på din mobil eller dator. Så kommer du igång. |
| `/testa-dina-spelvanor` | testa dina spelvanor / spelberoende test | Testa dina spelvanor – anonymt självtest (PGSI) \| Spelinsikt | Nio frågor om ditt spelande det senaste året. Självtestet PGSI ger en indikation, inte en diagnos. Inga svar sparas eller skickas vidare. |

H1 står i `src/lib/site.ts` (`PAGES`) tillsammans med title och beskrivning. Allt hämtas därifrån.

## 2. Så är koden uppbyggd

| Del | Fil | Kommentar |
| --- | --- | --- |
| Sidregister, källor, länkar, `pageHead()` | `src/lib/site.ts` | En plats för URL, title, beskrivning, H1, canonical, butikslänkar och källor |
| PGSI-logik (ren TypeScript) | `src/lib/pgsi.ts` | Inga beroenden, kan kopieras rakt av |
| PGSI-gränssnitt | `src/components/site/PgsiTest.tsx` | React, enbart `useState` |
| Återanvändbara delar | `src/components/site/Article.tsx` | `ArticlePage`, `Section`, `Cite`, `SupportBox`, `NextSteps`, `AppBox`, `StoreButtons`, `SourceList`, `Kind`, `Review` |
| Sidhuvud och sidfot | `src/components/site/SiteHeader.tsx`, `SiteFooter.tsx` | |
| Länkar | `src/components/site/SiteLink.tsx` | Enda filen som importerar routern. Byt `<Link>` här för React Router |
| Sidornas innehåll | `src/components/pages/*.tsx` | En fil per sida, utan routerberoende |
| Routes (TanStack Start) | `src/routes/*.tsx` | Tunna filer: `head()` + komponent |
| Sitemap | `src/routes/sitemap[.]xml.tsx` | Byggs från sidregistret |
| Färger, typsnitt, textstilar | `src/styles.css` | Tailwind v4-tokens med Spelinsikts färger (#1d2935, #172431, #00a089, #008570, #6ccfc0), Poppins och Inter |
| Tester | `src/test/pgsi.test.ts`, `src/test/app-routing.test.tsx` | `bunx vitest run` |
| Bilder | `src/assets/*.webp` | Bilderna ligger lokalt i repot och importeras som vanliga Vite-tillgångar |

Produktionssajten använder vanlig CSS, det här bygget använder Tailwind v4. Antingen läggs Tailwind till i produktionsrepot, eller så översätts klasserna till befintliga CSS-klasser. Färgvärdena är desamma som i produktionens `--site-*`-variabler.

Skärmbilder på startsidan använder `AppScreenshot` i `HomePage.tsx` och `.app-screenshot` i `src/styles.css`. Rena skärmbilder får en mörk telefonram; bilder med inbyggd telefonram klipps så att de vita ytterkanterna försvinner. Huvudbilden är `app-01.webp`: appens startsida med kalender över spelfria dagar, även synlig på mobil.

## 3. Granskat av nuvarande spelinsikt.se (2026-12-12)

- `/`, `/about-us` och `/contact` skickar samma HTML: title ”Spelinsikt | Support for gambling addiction and families”, samma engelska beskrivning och `canonical` = `https://spelinsikt.se`. Sidspecifik metadata sätts först av JavaScript.
- Brödtexten finns inte i det ursprungliga HTML-svaret (1,8 kB skal, klientrenderad React).
- Okända adresser (t.ex. `/en`) svarar `200` med `robots: index, follow` – en ”mjuk 404”.
- Sitemap anger engelska versioner som `?lang=en`.
- ”Gmbl-Insight” finns på ett ställe: introstycket på Om oss, i både svensk och engelsk version (i JS-paketet). Inget omnämnande hittades i metadata, `llms.txt`, användarvillkor eller integritetspolicy.
- Startsidans FAQ säger ”kommande gratis app” och ”När släpps appen? Maj 2026”. Appen finns i App Store och på Google Play.
- Användarvillkoren stavar namnet ”Speliniskt” på flera ställen och innehåller ”anonmyt”, ”respect”, ”effect”, ”diskrimerande”. Avsändare anges som ”Speliniskt ideell förening”. Inga andra bolagsnamn hittades i villkor eller integritetspolicy – granska ändå juridiska texter separat.
- Källänken till Folkhälsomyndighetens PGSI-PDF i uppdraget ger 404. Aktuell publikation (faktablad 26144, juni 2026) används i stället: https://www.folkhalsomyndigheten.se/publikationer-och-material/publikationsarkiv/p/problem-gambling-severity-index-pgsi/

## 4. Kontrollerat i det här bygget

- Rå HTML (utan JavaScript) för alla tio sidor: unik title och metabeskrivning, exakt en H1, `<html lang="sv">`, canonical till egen produktionsadress, brödtext och internlänkar på plats.
- Alla interna länkar svarar 200. Okänd adress svarar 404.
- `sitemap.xml` innehåller de tio adresserna.
- Mobil (390 px): ingen sidledsrullning, menyn öppnas och stängs, de fyra ingångarna syns direkt.
- Tangentbord: ”Hoppa till innehållet”, radioknappar med piltangenter, fokus flyttas till testpanelen vid stegbyte.
- Appbutikslänkarna pekar på samma adresser som dagens sajt.
- PGSI: enhetstester för poäng, gränserna 0 / 1–2 / 3–7 / 8–27 och att ofullständiga svar inte ger resultat. Samma gränser körda i webbläsaren. Inga svar i URL, localStorage, sessionStorage eller cookies, och inga nätverksanrop med svar.

Inte kontrollerat: riktiga iOS-/Android-enheter, skärmläsare, Lighthouse-mätning.

## 5. Att göra i produktionsrepot

1. **Rendera HTML på servern eller vid bygget.** Produktionen är en klientrenderad Vite-SPA. Välj ett av:
   - förrendering vid bygget av alla adresser i tabellen ovan (t.ex. `vite-react-ssg` eller ett prerender-steg), eller
   - byte till ett ramverk med serverrendering (det här bygget använder TanStack Start).
   Kravet: `curl https://spelinsikt.se/anhorig` ska visa rätt title, beskrivning, canonical, H1 och brödtext.
2. **Ta bort den gemensamma metadatan i `index.html`** (engelsk title, beskrivning, `canonical`, `og:url`). Varje sida ska skriva ut sin egen.
3. **Canonical** per sida enligt `canonicalUrl()` i `src/lib/site.ts`. Använd samma form överallt (`https://spelinsikt.se/` för startsidan).
4. **Hreflang.** De nya sidorna finns bara på svenska – lägg inte till hreflang för dem. För `/`, `/about-us` och `/contact` finns engelska i dag bara som `?lang=en` med samma canonical, vilket gör att engelskan inte kan indexeras. Antingen flyttas engelskan till egna adresser (`/en/…`) med egen canonical och ömsesidig `hreflang="sv"`/`"en"`/`"x-default"`, eller så tas hreflang bort ur sitemap tills det finns.
5. **404.** Okända adresser ska svara med statuskod 404 och `noindex`.
6. **Sitemap.** Lägg till de sju nya adresserna. Inga befintliga adresser byter namn, så inga omdirigeringar behövs. `/privacy-policy`, `/terms-of-service` och `/manage-account` ligger kvar som i dag.
7. **Om oss.** Ta bort stycket som börjar ”Parallellt driver vi även Gmbl-Insight …” och det engelska ”In parallel, we are also developing Gmbl-Insight …”. Ersätt sidan med `AboutPage.tsx`. Den engelska versionen behöver motsvarande text (inte översatt här).
8. **Startsidan.** Ersätt med `HomePage.tsx`. Nyhetskarusellen på dagens startsida hämtas från ert system och är inte återskapad – flytta in den om den ska vara kvar.
9. **Kontakt.** Formuläret är inte återskapat. Behåll det befintliga och lägg till sidans nya title/beskrivning samt stödrutan.
10. **`llms.txt`.** Lägg till de nya sidorna.
11. **Analys och inspelning.** Om produktionen har analysverktyg eller sessionsinspelning: stäng av inspelning och händelsespårning på `/testa-dina-spelvanor`. Komponenten skickar ingenting själv.
12. **Granskningsrutor.** Sätt `SHOW_REVIEW_FLAGS = false` i `src/lib/site.ts` när texterna är godkända.

## 6. Att granska före publicering

Gula rutor i förhandsvisningen markerar samma punkter.

- Medicinska texter på `/spelberoende`, `/spelberoende/tecken`, `/spelberoende/behandling` (särskilt vår egen förklaring av vad KBT innebär).
- PGSI:s fyra resultattexter och beskedet till den som inte spelat (`PGSI_RESULT_TEXT` i `PgsiTest.tsx`).
- Produktpåståenden om appen: funktionslistan på startsidan, anhörigdelen, stödpersonens notis när spelblockeraren stängs av. Underlaget är butikssidorna i App Store och Google Play.
- Startsidan (ändrad 2026-12-15): säljer appen och budskapet ”gör resan tillsammans”. Stödlinjen-rutan och Stödlinjen i sidfoten är borttagna från startsidan (finns kvar på kunskapssidorna och Kontakt; sidfoten länkar till `/spelberoende/behandling`). Bekräfta: stödpersonen får notis **och** mejl när spelblockeraren stängs av, notisexemplets text, siffran ”cirka 1 000 personer” (intern uppgift) samt att skärmbilden med appens rubrik ”BetBlocker” får visas. Nya skärmbilder kommer från projektet Spelinsikt Presentation (`stod-*.webp`, `app-milstolpe.webp`, `app-humor.webp`).
- Spelblockeraren beskrivs enbart som ”gratis i dagsläget”. Inget om avancerat skydd, pris, enheter eller betalning åt någon annan visas (enligt besked 2026-12-12). Sidan `/blockera-spelsidor` finns kvar i förenklad form.
- ”Finns för iPhone, iPad och Android” – från butikssidorna.
- Stycken utan egen källa: tecken som anhöriga märker, exempelfraser för samtal, stycket om återfall, ”de minuterna som avgör”.
- Gabriels berättelse: uppgiften ”cirka 4–6 % har spelproblem” är borttagen eftersom källa saknas. Kontrollera åldrar och årtal.
- Stödlinjens telefonnummer (020-81 91 00) är hämtat från 1177. Öppettider anges inte, sidan länkar till stodlinjen.se.
- Juridiska texter (stavfel och avsändare) – separat granskning.

## 7. Google Search Console efter lansering

1. Skicka in den uppdaterade `sitemap.xml`.
2. URL-inspektion → ”Testa webbadress live” för alla tio sidor. Kontrollera att renderad HTML och ”Användardeklarerad kanonisk adress” stämmer.
3. Begär indexering för de sju nya sidorna.
4. Sidindexering: bevaka ”Dubblett, Google valde en annan kanonisk adress”, ”Mjuk 404” och ”Genomsökt – inte indexerad”.
5. Efter 2–4 veckor: Prestanda per sida. Stämmer sökfrågorna med tabellen i avsnitt 1? Justera title/beskrivning där klickfrekvensen är låg.
6. Kontrollera att `?lang=en`-adresser inte indexeras som dubbletter.
