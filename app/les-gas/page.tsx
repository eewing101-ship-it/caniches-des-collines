import { SiteShell } from "../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../_components/blocks";

const studs = [
  {
    name: "Nom de l'étalon",
    role: "Notre partenaire de confiance",
    dob: "À venir",
    reg: "CKC · À venir",
    color: "À confirmer",
    location: "Hors site",
    clearances: ["OFA Rotules", "CAER", "Bilan cardiaque", "Panel ADN"],
  },
  {
    name: "Nom de l'étalon",
    role: "Notre partenaire de confiance",
    dob: "À venir",
    reg: "CKC · À venir",
    color: "À confirmer",
    location: "Hors site",
    clearances: ["OFA Rotules", "CAER", "Bilan cardiaque", "Panel ADN"],
  },
];

export default function LesGasPage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      currentHref="/les-gas"
      crumbs={{ trail: "nos chiens /", here: "les gas" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Nos chiens"
          title={<>Voici <span className="em">les gars</span><span className="punct">.</span></>}
          sub="Hors site, choisis avec soin parmi des lignées externes"
          lede="On n'a pas d'étalons à la maison. On s'associe avec des éleveurs de confiance et on choisit les mâles en fonction de la santé, du caractère et de la complémentarité avec nos filles."
        />
        <div className="dogs-grid">
          {studs.map((dog, i) => (
            <article className="dog-card" key={i}>
              <div className="picture">
                <span className="placeholder">Photo à venir</span>
              </div>
              <div className="data">
                <span className="role">{dog.role}</span>
                <h3>{dog.name}</h3>
                <div className="specs">
                  <div>
                    <div className="k">Naissance</div>
                    <div className="v">{dog.dob}</div>
                  </div>
                  <div>
                    <div className="k">Enregistrement</div>
                    <div className="v">{dog.reg}</div>
                  </div>
                  <div>
                    <div className="k">Couleur</div>
                    <div className="v">{dog.color}</div>
                  </div>
                  <div>
                    <div className="k">Lieu</div>
                    <div className="v">{dog.location}</div>
                  </div>
                </div>
                <div className="clearances">
                  {dog.clearances.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <TicketCTA
        id="contact"
        head="Les gas"
        headline={t.ctaHeadline}
        lede="Une question sur les étalons qu'on utilise ? On y répond."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
