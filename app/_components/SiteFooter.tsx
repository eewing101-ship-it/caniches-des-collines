type Lang = "fr" | "en";

const TEXT: Record<
  Lang,
  { name: string; place: string; tag: string; hopLabel: string; hopSub: string }
> = {
  fr: {
    name: "Caniches des Collines",
    place: "Collines-de-l'Outaouais, Québec",
    tag: "Petit élevage familial.",
    hopLabel: "Visitez House of Poodle",
    hopSub: "Notre boutique sœur",
  },
  en: {
    name: "Caniches des Collines",
    place: "Collines-de-l'Outaouais, Quebec",
    tag: "Smart Family Breeder.",
    hopLabel: "Visit House of Poodle",
    hopSub: "Our sister storefront",
  },
};

const HOP_URL = "https://boutique.canichesdescollines.com";

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  return (
    <footer className="site-footer">
      <a
        className="hop-link"
        href={HOP_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="hop-sub">{t.hopSub}</span>
        <span className="hop-label">
          {t.hopLabel} <span className="hop-arrow" aria-hidden>↗</span>
        </span>
      </a>
      <p className="top">
        <span>{t.name}</span>
        <span className="sep">·</span>
        <span>{t.place}</span>
      </p>
      <p className="tag">{t.tag}</p>
    </footer>
  );
}
