import { SiteShell } from "../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../_components/blocks";

type Ancestor = {
  name: string;
  role?: string;
  detail?: string;
};

const tree = {
  greatGrandparents: [
    { name: "Nom à venir", role: "Étalon" },
    { name: "Nom à venir", role: "Reproductrice" },
    { name: "Nom à venir", role: "Étalon" },
    { name: "Nom à venir", role: "Reproductrice" },
  ] as Ancestor[],
  grandparents: [
    { name: "Nom à venir", role: "Étalon", detail: "Abricot" },
    { name: "Nom à venir", role: "Reproductrice", detail: "Abricot" },
  ] as Ancestor[],
  parents: [
    { name: "Nom à venir", role: "Étalon", detail: "Abricot · Hors site" },
    { name: "Nom à venir", role: "Reproductrice", detail: "Abricot" },
  ] as Ancestor[],
  current: [
    { name: "Nom du chien", role: "Notre reproductrice", detail: "Ici, à la maison" },
  ] as Ancestor[],
};

export default function LigneePage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      currentHref="/lignee"
      crumbs={{ trail: "nos chiens /", here: "lignée" }}
    >
      <section className="page-section">
        <PageHead
          kicker="Lignée"
          title={<>Racines de <span className="em">famille</span><span className="punct">.</span></>}
          sub="Trois générations d'élevage soigné"
        />

        <div className="pedigree">
          <div className="pedigree-gen">
            <p className="gen-label">Arrière-grands-parents</p>
            <div className="pedigree-row">
              {tree.greatGrandparents.map((a, i) => (
                <article className="pedigree-card pedigree-card-sm" key={i}>
                  <p className="role">{a.role}</p>
                  <h4>{a.name}</h4>
                </article>
              ))}
            </div>
          </div>

          <div className="pedigree-gen">
            <p className="gen-label">Grands-parents</p>
            <div className="pedigree-row">
              {tree.grandparents.map((a, i) => (
                <article className="pedigree-card" key={i}>
                  <p className="role">{a.role}</p>
                  <h4>{a.name}</h4>
                  {a.detail && <p className="detail">{a.detail}</p>}
                </article>
              ))}
            </div>
          </div>

          <div className="pedigree-gen">
            <p className="gen-label">Parents</p>
            <div className="pedigree-row">
              {tree.parents.map((a, i) => (
                <article className="pedigree-card" key={i}>
                  <p className="role">{a.role}</p>
                  <h4>{a.name}</h4>
                  {a.detail && <p className="detail">{a.detail}</p>}
                </article>
              ))}
            </div>
          </div>

          <div className="pedigree-gen">
            <p className="gen-label">Notre reproductrice</p>
            <div className="pedigree-row">
              {tree.current.map((a, i) => (
                <article className="pedigree-card pedigree-card-lg" key={i}>
                  <p className="role">{a.role}</p>
                  <h4>{a.name}</h4>
                  {a.detail && <p className="detail">{a.detail}</p>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TicketCTA
        id="contact"
        head="Lignée"
        headline={t.ctaHeadline}
        lede="Une question sur la lignée ou sur les sangs qu'on marie ? Ça nous fera plaisir d'y répondre."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
