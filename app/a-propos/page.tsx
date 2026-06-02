import { SiteShell } from "../_components/SiteShell";
import {
  PageHead,
  NumberedEntries,
  TicketCTA,
  langText,
} from "../_components/blocks";

const pillars = [
  {
    number: "01",
    title: "La santé avant tout",
    text: "Avant même de planifier une portée, ma chienne et l'étalon choisi pour elle passent un dépistage de santé complet aux normes du CCC : OFA, CAER, bilan cardiaque et panel ADN complet. Je ne coupe pas les coins ronds là-dessus, parce que la santé de chaque chiot commence bien avant sa naissance.",
  },
  {
    number: "02",
    title: "Mignon et bien élevé",
    text: "Un caniche toy bien élevé devrait avoir un caractère à la hauteur de son apparence : amusant, énergique, intelligent et facile à dresser. On prend les deux au sérieux et on ne pense pas qu'il faut faire de compromis sur l'un ou l'autre.",
  },
  {
    number: "03",
    title: "Élevés dans la maison",
    text: "Nos chiots grandissent dans la maison avec nous, et non à l'écart dans un chenil. Ils sont donc habitués aux bruits, aux routines et au va-et-vient des gens dès leurs premiers jours. Quand ils partent à huit semaines, ils ont déjà tout ce qu'il faut pour s'intégrer à la vôtre.",
  },
  {
    number: "04",
    title: "Des familles choisies avec soin",
    text: "Quand vous décidez de vous lancer dans l'adoption, on prend le temps de jaser ensemble pour déterminer lequel de nos chiots vous conviendrait le mieux. Chaque chiot a sa propre personnalité, et on tient à ce que ce soit le jumelage parfait !",
  },
];

export default function AProposPage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      currentHref="/a-propos"
      crumbs={{ trail: "accueil /", here: "notre approche" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Notre approche"
          title={<>L&apos;élevage, <span className="em">tel qu&apos;on le pense</span><span className="punct">.</span></>}
          sub="Quatre principes qui guident nos décisions"
        />
        <NumberedEntries items={pillars} />
      </section>

      <TicketCTA
        id="contact"
        head="Notre approche"
        headline={t.ctaHeadline}
        lede="Une question sur la santé, le caractère ou la sélection des familles ? Ça nous fera plaisir d'y répondre."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
