"use client";

import { useState } from "react";
import { SiteShell } from "../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../_components/blocks";

type Stage = "puppy" | "lifetime";

const categories = [
  {
    id: "alimentation",
    label: "Alimentation",
    count: 4,
    items: [
      { name: "Croquettes pour chiot de petite race", desc: "Une croquette à la taille des petites mâchoires. Assurez-vous que c'est formulé pour chiots, et non « toutes les étapes de vie ».", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Gamelle antidérapante double", desc: "Une base stable, donc moins de dégâts. Une pour l'eau, une pour la nourriture.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Tapis de repas en silicone", desc: "Protège le plancher et s'essuie en deux secondes. Ça vaut chaque sou.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Fontaine d'eau filtrée", desc: "Encourage le chien à boire régulièrement toute la journée, surtout par temps chaud.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "toilettage",
    label: "Toilettage",
    count: 5,
    items: [
      { name: "Brosse à poils doux (slicker)", desc: "Indispensable pour démêler le poil bouclé du caniche sans le casser.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Peigne à dents larges et fines", desc: "Va de pair avec la brosse pour aller chercher les noeuds bien tassés près de la peau.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Ciseaux à bouts ronds", desc: "Pour faire un petit coup de ciseaux autour des yeux et des pattes entre les rendez-vous de toilettage.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Shampoing doux et sans parfum pour chien", desc: "Une formule douce qui convient aux peaux sensibles. Rincez bien comme il faut.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Coupe-griffes pour petit chien", desc: "Les griffes poussent vite. Prenez l'habitude de bonne heure pour que ça reste sans stress.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "sommeil",
    label: "Sommeil & confort",
    count: 4,
    items: [
      { name: "Cage de transport (taille S)", desc: "Un coin calme et rassurant, bien à lui. Quand on s'en sert comme il faut, le chien finit par y aller de lui-même.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Coussin de cage bien rembourré", desc: "Va à la machine. Visez les housses amovibles en microfibre, plus simples à nettoyer.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Couverture en polaire", desc: "Les chiots prennent froid facilement. Une petite couverture douce dans la cage fait toute une différence les premières nuits.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Toutou avec battement de coeur", desc: "Imite la chaleur et le rythme de la maman. Ça aide vraiment à passer à travers les premières nuits.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
    ],
  },
  {
    id: "sante",
    label: "Santé & sécurité",
    count: 8,
    items: [
      { name: "Harnais pour chiot (pas un collier)", desc: "Le harnais protège la trachée fragile du caniche toy. À mettre dès la première journée.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Laisse légère de 1,5 m", desc: "Courte, légère, facile à manier. Parfaite pour montrer la marche en laisse dès le début.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Médaille d'identité gravée", desc: "Simple et efficace. Le nom d'un côté, votre numéro de téléphone de l'autre.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Barrière de sécurité pour escaliers", desc: "Un incontournable tant que le chiot n'a pas la coordination et l'assurance qu'il faut.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Piqués d'entraînement (pee pads)", desc: "Bien pratiques les premières semaines pour garder les dégâts à des endroits précis.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Toilette portative", desc: "Une toilette à gazon ou à plateau pour l'appartement, le balcon et les journées de voyage.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Bottes d'hiver", desc: "Protègent les petites pattes du calcium, de la glace et du sol gelé pendant la saison froide.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Manteau d'hiver", desc: "Les caniches toys prennent froid vite. Un manteau ajusté et imperméable rend les marches d'hiver possibles.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "jouets",
    label: "Jouets & enrichissement",
    count: 5,
    items: [
      { name: "Kong classique taille XS", desc: "Remplissez-le de croquettes ou de beurre d'arachide naturel. Des heures à s'occuper, tout en restant calme.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Jouet de dentition en caoutchouc", desc: "Soulage les gencives sensibles pendant la dentition et détourne l'attention de vos meubles.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Jeu de réflexion débutant", desc: "Le caniche a besoin de se faire travailler les méninges. Commencez facile, puis corsez ça petit à petit.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Balle de tennis pour petit chien", desc: "La balle ordinaire est trop grosse. Les mini versions font bien mieux l'affaire.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Jouet en corde à mâchouiller", desc: "Bon pour les dents et parfait pour jouer à tire-pousse avec vous. À remplacer dès que ça commence à s'effilocher.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
];

const STAGE_LABEL: Record<Stage, string> = {
  puppy: "Chiot",
  lifetime: "Toute la vie",
};

type FilterStage = "all" | Stage;

export default function ListeChiotPage() {
  const t = langText.fr;
  const [filter, setFilter] = useState<FilterStage>("all");
  const filteredCategories = categories
    .map((c) => ({ ...c, items: c.items.filter((i) => filter === "all" || i.stage === filter) }))
    .filter((c) => c.items.length > 0);

  return (
    <SiteShell
      lang="fr"
      currentHref="/liste-chiot"
      crumbs={{ trail: "préparation /", here: "liste de chiots" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Préparation"
          title={<>Préparez-vous avant que le <span className="em">chaos</span> commence<span className="punct">.</span></>}
          sub="Ce dont vous avez vraiment besoin"
        />

        <p className="affiliate-note">
          Certains liens ici sont des liens affiliés. On touche une petite commission si vous passez par eux — une autre façon de soutenir ce qu&apos;on fait.
        </p>

        <div className="filter-bar">
          <span className="filter-label">Filtrer la liste</span>
          <button
            type="button"
            className={`filter-tag${filter === "all" ? " active" : ""}`}
            onClick={() => setFilter("all")}
          >
            Tout
          </button>
          <button
            type="button"
            className={`filter-tag stage-puppy${filter === "puppy" ? " active" : ""}`}
            onClick={() => setFilter("puppy")}
          >
            Chiot
          </button>
          <button
            type="button"
            className={`filter-tag stage-lifetime${filter === "lifetime" ? " active" : ""}`}
            onClick={() => setFilter("lifetime")}
          >
            Toute la vie
          </button>
        </div>

        {filteredCategories.map((cat) => (
          <div className="category" id={cat.id} key={cat.id}>
            <div className="cat-head">
              <h3>{cat.label}</h3>
              <span className="count">{cat.items.length} articles</span>
            </div>
            <ul>
              {cat.items.map((item) => (
                <li className="item" key={item.name}>
                  <div>
                    <div className="item-head">
                      <h4>{item.name}</h4>
                      <span className={`item-stage stage-${item.stage}`}>{STAGE_LABEL[item.stage]}</span>
                    </div>
                    <p>{item.desc}</p>
                  </div>
                  <a
                    className="link"
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Voir ${item.name}`}
                  >
                    <span className="link-full">Voir →</span>
                    <span className="link-plus" aria-hidden="true">+</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <TicketCTA
        id="contact"
        head="Préparation"
        headline={t.ctaHeadline}
        lede="Une question sur le matériel ou la préparation du chiot ? Ça nous fera plaisir d'y répondre."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
