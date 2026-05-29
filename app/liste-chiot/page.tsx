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
      { name: "Croquettes pour chiot de petite race", desc: "Une croquette de taille adaptée aux petites mâchoires. Vérifiez que c'est formulé pour chiots.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Gamelle antidérapante double", desc: "La base solide évite les renversements. Une pour l'eau, une pour la bouffe.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Tapis de repas en silicone", desc: "Protège le plancher et se nettoie en secondes. Vaut vraiment son prix.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Distributeur d'eau avec filtre", desc: "Encourage une bonne hydratation toute la journée, surtout utile l'été.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "toilettage",
    label: "Toilettage",
    count: 5,
    items: [
      { name: "Brosse à poils doux (slicker)", desc: "Indispensable pour démêler la toison bouclée du caniche sans la casser.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Peigne à dents larges et fines", desc: "Complète la brosse pour détecter les noeuds cachés près de la peau.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Cisailles à bouts ronds", desc: "Pour rafraîchir le tour des yeux et des pattes entre les séances chez le toiletteur.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Shampoing pour chien doux et sans parfum", desc: "Formule douce adaptée à la peau sensible. Rincer abondamment.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Coupe-griffes pour petit chien", desc: "Les griffes poussent vite. Prenez l'habitude tôt pour que ce soit sans stress.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "sommeil",
    label: "Sommeil & confort",
    count: 4,
    items: [
      { name: "Cage de transport (taille S)", desc: "Un espace calme et sécurisant. Utilisée correctement, le chien y va de lui-même.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Coussin de cage bien rembourré", desc: "Facile à laver. On préfère les housses amovibles en microfibre.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Couverture en polaire", desc: "Les chiots ont froid facilement. Une petite couverture douce dans la cage aide beaucoup.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Jouet peluche avec battement de coeur", desc: "Simule la présence de la mère les premières nuits. Fait vraiment une différence.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
    ],
  },
  {
    id: "sante",
    label: "Santé & sécurité",
    count: 8,
    items: [
      { name: "Harnais pour chiot (pas un collier)", desc: "Le harnais protège la trachée fragile du caniche toy. À utiliser dès le départ.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Laisse de 1,5 m légère", desc: "Légère, courte et facile à tenir. Idéale pour l'apprentissage de la marche en laisse.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Médaillon d'identification gravé", desc: "Simple et efficace. Nom + numéro de téléphone sur le dessus, rien de plus.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Barrière de sécurité pour escaliers", desc: "Essentiel tant que la coordination du chiot n'est pas développée.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Tapis d'entraînement (pee pads)", desc: "Pratique pendant les premières semaines pour limiter les accidents à des zones précises.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Toilette portative", desc: "Une toilette à gazon ou à plateau pour appartement, balcon et journées de voyage.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Bottes d'hiver", desc: "Protègent les petites pattes du sel, de la glace et du sol gelé l'hiver.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Manteau d'hiver", desc: "Les caniches toys ont froid vite. Un manteau ajusté et imperméable rend les sorties d'hiver possibles.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "jouets",
    label: "Jouets & enrichissement",
    count: 5,
    items: [
      { name: "Kong classique taille XS", desc: "On y met de la nourriture ou du beurre d'arachide naturel. Des heures d'occupation garanties.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Jouet de dentition en caoutchouc", desc: "Soulage les douleurs de dentition et détourne l'attention de vos meubles.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Puzzle alimentaire niveau 1", desc: "Stimule le cerveau actif du caniche toy. Commencer simple, augmenter la difficulté graduellement.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Balle de tennis pour petit chien", desc: "La balle standard est trop grosse. Les versions pour petit chien sont bien meilleures.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Jouets en corde à mâcher", desc: "Bon pour les dents et idéal pour jouer à tirer avec vous. Remplacer s'ils s'effilochent.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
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
          Certains liens sont affiliés. On touche une petite commission si vous les utilisez — une autre façon de soutenir ce qu&apos;on fait.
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
                  <a className="link" href={item.href} target="_blank" rel="noopener">
                    Voir →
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
        lede="Une question sur le matériel ou la préparation du chiot ? On y répond."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
