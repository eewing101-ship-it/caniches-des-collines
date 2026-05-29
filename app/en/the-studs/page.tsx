import { SiteShell } from "../../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../../_components/blocks";

const studs = [
  {
    name: "Stud name",
    role: "Our trusted partner",
    dob: "Coming soon",
    reg: "CKC · Coming soon",
    color: "TBD",
    location: "Off-site",
    clearances: ["OFA Patellas", "CAER", "Cardiac Eval", "DNA Panel"],
  },
  {
    name: "Stud name",
    role: "Our trusted partner",
    dob: "Coming soon",
    reg: "CKC · Coming soon",
    color: "TBD",
    location: "Off-site",
    clearances: ["OFA Patellas", "CAER", "Cardiac Eval", "DNA Panel"],
  },
];

export default function TheStudsPageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      currentHref="/en/the-studs"
      crumbs={{ trail: "our dogs /", here: "the studs" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Our dogs"
          title={<>Meet the <span className="em">boys</span><span className="punct">.</span></>}
          sub="Off-site, carefully selected from outside lines"
          lede="We don't keep studs on site. We partner with breeders we trust and select males based on health, temperament, and how they complement our girls."
        />
        <div className="dogs-grid">
          {studs.map((dog, i) => (
            <article className="dog-card" key={i}>
              <div className="picture">
                <span className="placeholder">Photo to come</span>
              </div>
              <div className="data">
                <span className="role">{dog.role}</span>
                <h3>{dog.name}</h3>
                <div className="specs">
                  <div>
                    <div className="k">DOB</div>
                    <div className="v">{dog.dob}</div>
                  </div>
                  <div>
                    <div className="k">Registration</div>
                    <div className="v">{dog.reg}</div>
                  </div>
                  <div>
                    <div className="k">Colour</div>
                    <div className="v">{dog.color}</div>
                  </div>
                  <div>
                    <div className="k">Location</div>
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
        head="The studs"
        headline={t.ctaHeadline}
        lede="A question about the studs we work with? Happy to answer."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
