import { SiteShell } from "../_components/SiteShell";
import {
  PageHead,
  NumberedEntries,
  TicketCTA,
  langText,
} from "../_components/blocks";

const terms = [
  {
    number: "01",
    title: "Garantie génétique de 2 ans",
    text: "Chaque chiot est couvert contre les maladies héréditaires graves pendant 14 mois à compter de sa date de naissance. Si une condition couverte est diagnostiquée par un vétérinaire, on offre un remplacement. Tous les détails sont précisés dans le contrat d'achat.",
    tag: "Santé",
  },
  {
    number: "02",
    title: "Examen vétérinaire dans les 15 jours",
    text: "On vous demande de faire examiner votre chiot par un vétérinaire dans les 15 premiers jours suivant son arrivée chez vous. Ça vous donne la tranquillité d'esprit et ça nous donne la chance de repérer quoi que ce soit tôt.",
    tag: "Délai",
  },
  {
    number: "03",
    title: "Stérilisation après six mois",
    text: "On vous demande d'attendre que votre chiot ait au moins six mois avant toute intervention de stérilisation, et on vous encourage à en discuter avec votre vétérinaire pour trouver le bon moment pour votre chien.",
    tag: "Santé",
  },
  {
    number: "04",
    title: "Dépôt de 500 $",
    text: "Un dépôt de 500 $ CAD confirme votre place après notre échange. Il est appliqué au prix total du chiot à la prise en charge.",
    tag: "Financier",
  },
  {
    number: "05",
    title: "Le chiot revient toujours à la maison",
    text: "Si pour une raison ou une autre vous ne pouvez plus garder votre chiot, parlez-nous en et on le reprendra toujours.",
    tag: "Important",
  },
  {
    number: "06",
    title: "Qualité compagnon",
    text: "Nos chiots sont placés comme compagnons uniquement et ne sont pas destinés à la reproduction. La taille adulte et la couleur du pelage varient d'un chien à l'autre.",
    tag: "Usage",
  },
  {
    number: "07",
    title: "Un vaccin à la fois",
    text: "On recommande de se limiter à un vaccin par visite vétérinaire pour réduire le stress immunitaire et faciliter l'identification de toute réaction qui pourrait survenir.",
    tag: "Santé",
  },
];

export default function GarantiePage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      currentHref="/garantie"
      crumbs={{ trail: "accueil /", here: "nos engagements" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Nos engagements"
          title={<>Ce qui vient avec <span className="em">chaque chiot</span><span className="punct">.</span></>}
          sub="Notre engagement, en noir sur blanc"
          lede="On élève nos chiots avec beaucoup de soin et on veut que ça continue bien après leur départ."
        />
        <NumberedEntries items={terms} />
      </section>

      <TicketCTA
        id="contact"
        head="Garantie"
        headline={t.ctaHeadline}
        lede="Une question sur le contrat ou la garantie ? On y répond."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
