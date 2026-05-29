import { SiteShell } from "./_components/SiteShell";
import {
  ProgrammeHero,
  ExhibitCard,
  StatementBand,
  TicketCTA,
  langText,
} from "./_components/blocks";

export default function HomePage() {
  const t = langText.fr;
  return (
    <SiteShell lang="fr" currentHref="/" crumbs={t.home} timeline={t.timeline}>
      <ProgrammeHero
        headline={
          <>
            <span className="l">Là où votre</span>
            <span className="l em">ami frisé</span>
            <span className="l">commence sa vie<span className="punct">.</span></span>
          </>
        }
        byline=""
        stamps={[
          { label: t.nextLitter, tone: "accent", href: "/portees#2027-09" },
          { label: t.waitlist, tone: "rose", href: "/contact" },
          { label: "Nos filles", tone: "teal", href: "/nos-chiens" },
        ]}
      />

      <ExhibitCard
        title={<>Le caniche toy<span className="punct">.</span></>}
        sub=""
        imageSrc="/brand/poodle 1.jpg"
        imageAlt="Caniche toy"
        body={
          <>
            <p>
              Le caniche toy est une version réduite du caniche standard qui en garde tout le tempérament. C&apos;est un chien vif et équilibré qui veut vraiment faire plaisir. Engageant, il s&apos;attache profondément à sa famille.
            </p>
            <p>
              Sous son petit format se cache un chien plus robuste qu&apos;on ne le croit. Bien élevé et bien socialisé, c&apos;est un chien au tempérament stable, sportif et facile à vivre, même en appartement ou en condo. Sa longévité de quinze à dix-sept ans en fait un compagnon de longue date pour toutes vos aventures (et son format est parfait pour voyager&nbsp;!).
            </p>
          </>
        }
        specs={[
          { k: "Poids adulte", v: "Moins de 10 lb" },
          { k: "En cabine", v: "Éligible" },
          { k: "Pelage", v: "Non-perdant" },
          { k: "Caractère", v: "Vif et curieux" },
        ]}
        tags={["Hypoallergénique", "Intelligent", "Affectueux", "Sportif", "Grande longévité"]}
      />

      <StatementBand
        marker="Standards"
        text={
          <>
            Élevés selon les normes du{" "}
            <span className="em">Club Canin Canadien</span><span className="punct">.</span>
          </>
        }
        sig="Caniches des Collines"
      />

      <ExhibitCard
        title={<>À la maison<span className="punct">.</span></>}
        sub="Pas dans un chenil."
        imageSrc="/brand/Collines.jpg"
        imageAlt="Collines-de-l'Outaouais"
        role="Élevés en famille"
        body={
          <>
            <p>
              Les chiots grandissent dans la maison. Socialisés au quotidien avec les bruits, les gens, la vie normale. Quand ils partent, ils sont prêts.
            </p>
            <p>
              On choisit nos chiens pour leur santé, leur structure et leur caractère. Bilan complet avant chaque portée&nbsp;: rotules, yeux, cœur, panel ADN.
            </p>
          </>
        }
        specs={[
          { k: "Lieu", v: "Outaouais, QC" },
          { k: "Élevage", v: "Familial, à la maison" },
          { k: "Protocole", v: "OFA · CAER" },
          { k: "Cardiaque", v: "+ panel ADN" },
        ]}
        credit={
          <>
            Résultats disponibles sur demande. Français ou anglais.
          </>
        }
      />

      <TicketCTA
        id="contact"
        head={t.ctaHead}
        headline={t.ctaHeadline}
        lede={t.ctaLede}
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
