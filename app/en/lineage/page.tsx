import { SiteShell } from "../../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../../_components/blocks";

type Ancestor = {
  name: string;
  role?: string;
  detail?: string;
};

const tree = {
  greatGrandparents: [
    { name: "Name to come", role: "Sire" },
    { name: "Name to come", role: "Dam" },
    { name: "Name to come", role: "Sire" },
    { name: "Name to come", role: "Dam" },
  ] as Ancestor[],
  grandparents: [
    { name: "Name to come", role: "Sire", detail: "Apricot" },
    { name: "Name to come", role: "Dam", detail: "Apricot" },
  ] as Ancestor[],
  parents: [
    { name: "Name to come", role: "Sire", detail: "Apricot · Off-site" },
    { name: "Name to come", role: "Dam", detail: "Apricot" },
  ] as Ancestor[],
  current: [
    { name: "Dog name", role: "Our Dam", detail: "Here on site" },
  ] as Ancestor[],
};

export default function LineagePageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      currentHref="/en/lineage"
      crumbs={{ trail: "our dogs /", here: "lineage" }}
    >
      <section className="page-section">
        <PageHead
          kicker="Lineage"
          title={<>Family <span className="em">roots</span><span className="punct">.</span></>}
          sub="Three generations of careful breeding"
        />

        <div className="pedigree">
          <div className="pedigree-gen">
            <p className="gen-label">Great-grandparents</p>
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
            <p className="gen-label">Grandparents</p>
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
            <p className="gen-label">Our Dam</p>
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
        head="Lineage"
        headline={t.ctaHeadline}
        lede="A question about the lineage or the lines we work with? Happy to answer."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
