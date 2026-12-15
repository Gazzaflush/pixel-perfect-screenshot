// Samlad sajtdata: produktionsadress, sidregister (URL, title, metabeskrivning, H1),
// källor och länkar. Allt som ska bytas inför publicering finns här.

export const PROD_ORIGIN = "https://spelinsikt.se";

// GitHub Pages-adressen för detta demobygge. Används för canonical/og:url så att
// förhandsversionen inte pekar på produktionsadressen. Sajten är noindex.
export const SITE_ORIGIN = "https://antonhenriksson.github.io/pixel-perfect-screenshot";

/** Visar gula granskningsrutor i förhandsvisningen. Sätt till false inför publicering. */
export const SHOW_REVIEW_FLAGS = true;

export const STORE = {
  appStore: "https://apps.apple.com/se/app/spelinsikt/id6758149172",
  googlePlay: "https://play.google.com/store/apps/details?id=com.spelinsikt.app",
} as const;

export const CONTACT_EMAIL = "info@spelinsikt.se";

export const STODLINJEN = {
  phone: "020-81 91 00",
  tel: "tel:020819100",
  url: "https://stodlinjen.se",
  helpUrl: "https://stodlinjen.se/hjalp-och-stod",
} as const;

/** Befintliga sidor som ligger kvar i produktionsrepot och inte byggs om här. */
export const PROD_LINKS = {
  login: `${PROD_ORIGIN}/manage-account`,
  terms: `${PROD_ORIGIN}/terms-of-service`,
  privacy: `${PROD_ORIGIN}/privacy-policy`,
} as const;

export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/spelinsikt/" },
  { label: "Facebook", href: "https://www.facebook.com/share/1LKnCXiREP/?mibextid=wwXIfr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/spelinsikt/posts/" },
  { label: "TikTok", href: "https://www.tiktok.com/@spelinsikt" },
] as const;

export const SOURCES = {
  s1177: {
    short: "1177",
    title: "1177: Spel om pengar – spelberoende",
    href: "https://www.1177.se/sjukdomar--besvar/beroende-och-skadligt-bruk/hasardspelsyndrom--spelberoende/",
  },
  sos: {
    short: "Socialstyrelsen",
    title:
      "Socialstyrelsen: Nationellt kunskapsstöd om spelmissbruk – Behandling av spelmissbruk och spelberoende (2018)",
    href: "https://www.socialstyrelsen.se/kunskapsstod-och-regler/regler-och-riktlinjer/nationella-riktlinjer/riktlinjer-och-utvarderingar/spelmissbruk/",
  },
  sosPgsi: {
    short: "Socialstyrelsens metodguide",
    title: "Socialstyrelsen, Metodguiden: PGSI (Problem Gambling Severity Index)",
    href: "https://www.socialstyrelsen.se/kunskapsstod-och-regler/omraden/evidensbaserad-praktik/metodguiden/pgsi-problem-gambling-severity-index/",
  },
  fohmPgsi: {
    short: "Folkhälsomyndigheten",
    title: "Folkhälsomyndigheten: Problem Gambling Severity Index (PGSI), faktablad 2026",
    href: "https://www.folkhalsomyndigheten.se/publikationer-och-material/publikationsarkiv/p/problem-gambling-severity-index-pgsi/",
  },
  stodlinjen: {
    short: "Stödlinjen",
    title: "Stödlinjen: Hjälp och stöd",
    href: "https://stodlinjen.se/hjalp-och-stod",
  },
  spelinspektionen: {
    short: "Spelinspektionen",
    title: "Spelinspektionen: Avstängning (för spelare) och Spelpaus.se",
    href: "https://www.spelinspektionen.se/spelare/avstangning/",
  },
} as const;

export type SourceKey = keyof typeof SOURCES;

/** Sidregister. `query` är sidans huvudsökfråga (för överlämningen, visas inte). */
export const PAGES = {
  home: {
    path: "/",
    title: "Sluta spela tillsammans – app för spelare och anhöriga | Spelinsikt",
    description:
      "Gratis app där spelare och anhöriga gör resan tillsammans: gemenskap, dagliga verktyg och en spelblockerare som meddelar din stödperson om den stängs av.",
    h1: "Sluta spela – tillsammans med någon som står bakom dig",
    query: "sluta spela app / stöd spelberoende anhörig",
  },
  about: {
    path: "/about-us",
    title: "Om oss – föreningen bakom Spelinsikt | Spelinsikt",
    description:
      "Spelinsikt är en ideell förening startad av två personer med egen erfarenhet av spelberoende. Läs varför vi startade och vad vi erbjuder spelare och anhöriga.",
    h1: "Om Spelinsikt",
    query: "spelinsikt om oss / ideell förening spelberoende",
  },
  contact: {
    path: "/contact",
    title: "Kontakt – hör av dig till Spelinsikt | Spelinsikt",
    description:
      "Kontakta den ideella föreningen Spelinsikt med frågor om appen, samarbeten eller volontärarbete. Här hittar du också vägar till akut stöd vid spelproblem.",
    h1: "Kontakt",
    query: "spelinsikt kontakt",
  },
  spelberoende: {
    path: "/spelberoende",
    title: "Vad är spelberoende? Tecken, hjälp och stöd | Spelinsikt",
    description:
      "Spelberoende innebär att man tappat kontrollen över sitt spelande om pengar. Här förklarar vi vad det är, hur det märks och hur du söker hjälp.",
    h1: "Vad är spelberoende?",
    query: "vad är spelberoende / spelberoende",
  },
  tecken: {
    path: "/spelberoende/tecken",
    title: "Tecken på spelproblem – så märks det i vardagen | Spelinsikt",
    description:
      "Jagar du förluster, döljer spelandet eller lånar till spel? Här är vanliga tecken på spelproblem, vad de betyder och vad du kan göra nu.",
    h1: "Tecken på spelproblem",
    query: "tecken på spelberoende / tecken spelproblem",
  },
  slutaSpela: {
    path: "/sluta-spela",
    title: "Hur slutar jag spela om pengar? Första stegen | Spelinsikt",
    description:
      "Konkreta steg du kan ta i dag för att sluta spela om pengar: berätta för någon, stäng av dig via Spelpaus, begränsa pengarna och hitta stöd.",
    h1: "Hur slutar jag spela om pengar?",
    query: "sluta spela / hur slutar man spela om pengar",
  },
  anhorig: {
    path: "/anhorig",
    title: "Anhörig till någon med spelproblem – stöd och råd | Spelinsikt",
    description:
      "Spelar din partner bort pengar? Så kan du inleda samtalet, sätta gränser, skydda din ekonomi och få eget stöd som anhörig till någon med spelproblem.",
    h1: "Stöd för dig som är anhörig till någon med spelproblem",
    query: "anhörig spelberoende / min partner spelar bort pengar",
  },
  behandling: {
    path: "/spelberoende/behandling",
    title: "Behandling och stöd vid spelberoende | Spelinsikt",
    description:
      "Anpassad KBT är den behandling som rekommenderas vid spelberoende. Så söker du vård – och så skiljer sig behandling, självhjälp och kamratstöd åt.",
    h1: "Behandling och stöd vid spelberoende",
    query: "behandling spelberoende / hjälp spelberoende KBT",
  },
  blockera: {
    path: "/blockera-spelsidor",
    title: "Blockera spelsidor på mobil och dator | Spelinsikt",
    description:
      "Spelpaus stänger av dig från spelbolag med svensk licens. En spelblockerare kan komplettera skyddet på din mobil eller dator. Så kommer du igång.",
    h1: "Blockera spelsidor på mobil och dator",
    query: "blockera spelsidor / spelpaus / spelblockering",
  },
  test: {
    path: "/testa-dina-spelvanor",
    title: "Testa dina spelvanor – anonymt självtest (PGSI) | Spelinsikt",
    description:
      "Nio frågor om ditt spelande det senaste året. Självtestet PGSI ger en indikation, inte en diagnos. Inga svar sparas eller skickas vidare.",
    h1: "Testa dina spelvanor",
    query: "testa dina spelvanor / spelberoende test",
  },
} as const;

export type PageKey = keyof typeof PAGES;
export type SitePath = (typeof PAGES)[PageKey]["path"];

export function canonicalUrl(key: PageKey): string {
  return `${SITE_ORIGIN}${PAGES[key].path}`;
}

/** head() för en sida: unik title, beskrivning, Open Graph och canonical till produktionsadressen. */
export function pageHead(key: PageKey) {
  const page = PAGES[key];
  const url = canonicalUrl(key);
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: key === "home" ? "website" : "article" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: "Spelinsikt" },
      { property: "og:locale", content: "sv_SE" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
