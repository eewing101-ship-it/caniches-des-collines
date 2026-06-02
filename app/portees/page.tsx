import { SiteShell } from "../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../_components/blocks";

type LitterStatus = "upcoming" | "archived";

type Litter = {
  id: string;
  date: string;
  ref: string;
  status: string;
  statusKey: LitterStatus;
  sub: string;
  parents: string;
  colors: string;
  pups: string;
  selection: string;
  desc: string;
};

const litters: Litter[] = [
  {
    id: "2027-09",
    date: "Septembre 2027",
    ref: "À venir",
    status: "À venir",
    statusKey: "upcoming",
    sub: "Portée prévue",
    parents: "Notre mère × Notre père",
    colors: "Abricot, crème",
    pups: "3 à 5 chiots (estimé)",
    selection: "On échange avec les familles intéressées",
    desc: "Notre première portée de 2026.",
  },
  {
    id: "2025-11",
    date: "Novembre 2025",
    ref: "Passée",
    status: "Placée",
    statusKey: "archived",
    sub: "Tous placés",
    parents: "Notre mère × Père externe",
    colors: "Abricot, rouge",
    pups: "4 chiots",
    selection: "Quatre familles confirmées",
    desc: "Quatre chiots placés en Outaouais, Montréal, Toronto et Ottawa.",
  },
  {
    id: "2025-04",
    date: "Avril 2025",
    ref: "Passée",
    status: "Placée",
    statusKey: "archived",
    sub: "Tous placés",
    parents: "Mère externe × Notre père",
    colors: "Crème, noir",
    pups: "3 chiots",
    selection: "Trois familles confirmées",
    desc: "Trois chiots placés à Gatineau, Québec et Sherbrooke.",
  },
];

export default function PorteesPage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      crumbs={{ trail: "accueil /", here: "portées" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Portées"
          title={<>Nos <span className="em">portées</span><span className="punct">.</span></>}
          sub="Une à venir, deux déjà derrière nous"
          lede="Chaque entrée indique les parents, le nombre de chiots et où ils sont aujourd'hui."
        />
        <div className="litters-grid">
          {litters.map((l) => (
            <article
              key={l.id}
              id={l.id}
              className={`litter-card${l.statusKey === "archived" ? " is-archived" : ""}`}
            >
              <div className="litter-head">
                <span className={`status status-${l.statusKey}`}>{l.status}</span>
                <span className="ref">{l.ref}</span>
              </div>
              <h3 className="date">{l.date}</h3>
              <p className="sub">{l.sub}</p>
              <p className="desc">{l.desc}</p>
              <dl className="specs">
                <div>
                  <dt>Parents</dt>
                  <dd>{l.parents}</dd>
                </div>
                <div>
                  <dt>Couleurs</dt>
                  <dd>{l.colors}</dd>
                </div>
                <div>
                  <dt>Chiots</dt>
                  <dd>{l.pups}</dd>
                </div>
                <div>
                  <dt>Où ils en sont</dt>
                  <dd>{l.selection}</dd>
                </div>
              </dl>
              {l.statusKey === "upcoming" && (
                <a className="apply" href="/contact">
                  Nous écrire
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <TicketCTA
        id="contact"
        head="Portées"
        headline={t.ctaHeadline}
        lede="Une portée à venir vous intéresse ? Dites-nous ce que vous recherchez."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
