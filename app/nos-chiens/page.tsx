import Image from "next/image";
import { SiteShell } from "../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../_components/blocks";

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
    name: "Nom du chien",
    role: "Reproductrice",
    dob: "À venir",
    reg: "CKC · À venir",
    color: "À confirmer",
    clearances: ["OFA Rotules", "CAER", "Bilan cardiaque", "Panel ADN"],
    photo: "/photos/Screenshot 2026-05-29 at 12.44.01 PM.png",
  },
  {
    name: "Nom du chien",
    role: "Reproductrice",
    dob: "À venir",
    reg: "CKC · À venir",
    color: "À confirmer",
    clearances: ["OFA Rotules", "CAER", "Bilan cardiaque", "Panel ADN"],
  },
];

export default function NosChiensPage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      currentHref="/nos-chiens"
      crumbs={{ trail: "accueil /", here: "nos chiens" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Nos chiens"
          title={<>Voici <span className="em">nos filles</span><span className="punct">.</span></>}
          sub="Choisies pour leur santé, leur tempérament et leur beauté"
        />
        <div className="dogs-grid">
          {dogs.map((dog, i) => (
            <article className="dog-card" key={i}>
              <div className="picture">
                {dog.photo ? (
                  <Image src={dog.photo} alt={dog.name} width={800} height={1000} />
                ) : (
                  <span className="placeholder">Photo à venir</span>
                )}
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
        head="Nos chiens"
        headline={t.ctaHeadline}
        lede="Une question sur nos filles ou leur lignée ? Ça nous fera plaisir d'y répondre."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
