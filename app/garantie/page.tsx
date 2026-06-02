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
    text: "Chaque chiot est couvert contre les maladies héréditaires graves pendant 14 mois à partir de sa naissance. Si un vétérinaire diagnostique une maladie couverte, on offre un remplacement. Tous les détails sont écrits noir sur blanc dans le contrat d'achat.",
    tag: "Santé",
  },
  {
    number: "02",
    title: "Examen vétérinaire dans les 15 jours",
    text: "On vous demande de faire voir votre chiot par un vétérinaire dans les 15 premiers jours suivant son arrivée à la maison. Ça vous rassure et ça nous donne la chance de prendre les devants si jamais quelque chose se pointe.",
    tag: "Délai",
  },
  {
    number: "03",
    title: "Stérilisation après six mois",
    text: "On vous demande d'attendre que votre chiot ait au moins six mois avant de le faire stériliser, et on vous invite à en jaser avec votre vétérinaire pour trouver le bon moment, propre à votre chien.",
    tag: "Santé",
  },
  {
    number: "04",
    title: "Dépôt de 500 $",
    text: "Un dépôt de 500 $ CAD réserve votre place une fois qu'on s'est parlé. Il est déduit au complet du prix du chiot quand vous venez le chercher.",
    tag: "Financier",
  },
  {
    number: "05",
    title: "Le chiot nous revient toujours",
    text: "Si un jour, pour une raison ou pour une autre, vous ne pouvez plus garder votre chiot, parlez-nous-en : on le reprendra, toujours.",
    tag: "Important",
  },
  {
    number: "06",
    title: "Qualité compagnon",
    text: "Nos chiots sont placés comme animaux de compagnie seulement : ils ne sont pas destinés à la reproduction. La taille adulte et la couleur du poil varient d'un chien à l'autre.",
    tag: "Usage",
  },
  {
    number: "07",
    title: "Un vaccin à la fois",
    text: "On recommande de s'en tenir à un vaccin par visite chez le vétérinaire : ça ménage le système immunitaire et ça aide à repérer une réaction, si jamais il y en a une.",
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
          sub="Le moment où on prend nos engagements par écrit"
          lede="On élève nos chiots avec énormément de soin, et on tient à ce que ça se poursuive bien après qu'ils nous ont quittés."
        />
        <NumberedEntries items={terms} />
      </section>

      <TicketCTA
        id="contact"
        head="Garantie"
        headline={t.ctaHeadline}
        lede="Une question sur le contrat ou la garantie ? Ça nous fera plaisir d'y répondre."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
