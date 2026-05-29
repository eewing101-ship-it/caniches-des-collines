import Image from "next/image";
import { SiteShell } from "../../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../../_components/blocks";

type Dog = {
  name: string;
  role: string;
  dob: string;
  reg: string;
  color: string;
  clearances: string[];
  photo?: string;
};

const dogs: Dog[] = [
  {
    name: "Dog name",
    role: "Dam",
    dob: "Coming soon",
    reg: "CKC · Coming soon",
    color: "TBD",
    clearances: ["OFA Patellas", "CAER", "Cardiac Eval", "DNA Panel"],
    photo: "/photos/Screenshot 2026-05-29 at 12.44.01 PM.png",
  },
  {
    name: "Dog name",
    role: "Dam",
    dob: "Coming soon",
    reg: "CKC · Coming soon",
    color: "TBD",
    clearances: ["OFA Patellas", "CAER", "Cardiac Eval", "DNA Panel"],
  },
];

export default function OurDogsPageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      currentHref="/en/our-dogs"
      crumbs={{ trail: "home /", here: "our dogs" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Our dogs"
          title={<>Meet the <span className="em">girls</span><span className="punct">.</span></>}
          sub="Chosen for health, character and looks"
        />
        <div className="dogs-grid">
          {dogs.map((dog, i) => (
            <article className="dog-card" key={i}>
              <div className="picture">
                {dog.photo ? (
                  <Image src={dog.photo} alt={dog.name} width={800} height={1000} />
                ) : (
                  <span className="placeholder">Photo to come</span>
                )}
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
        head="Our dogs"
        headline={t.ctaHeadline}
        lede="A question about the girls or their lineage? Happy to answer."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
