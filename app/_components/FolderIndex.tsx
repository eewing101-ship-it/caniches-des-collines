"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  GROUPS,
  TEXT,
  groupMeta,
  statusLabel,
  type Item,
  type Lang,
} from "./nav-data";

// Full searchable text content per page, keyed by href without anchor.
// Strings are pre-lowercased so the filter only needs to lowercase the query.
const CONTENT_INDEX: Record<string, string> = {
  // EN — home
  "/en": "where your curly friend starts their journey small family breeder collines outaouais toy poodles raised at home september 2027 litter contact meet the girls the toy poodle shrunk down standard poodle full temperament bright even-tempered genuinely wants to please engaging bond deeply with family sturdy small frame raised socialised steady athletic apartment condo setup fifteen seventeen years companion travel hypoallergenic intelligent affectionate athletic long-lived adult weight under 10 lb in-cabin eligible coat non-shedding temperament lively curious at home not in a kennel puppies grow up inside the home socialised every day with sounds people normal life when they leave they're ready health structure character full health panel before any litter patellas eyes heart dna ofa caer cardiac results available on request bred to canadian kennel club standards write to us let's chat",
  // EN — about us
  "/en/about-us": "about us my story i have always had a passion for animals moving out to the outaouais region in 2024 gave me the grace to finally pursue it fully originally from montreal background in tech implementation web development breeding certification settled into the region caniches des collines grew from there the poodles in my life make sure i take the time to step away from my desk close my laptop get outside they keep the house alive bubbly personalities blessed to breed unique clever dogs help place them with their soul families they are clever enough to outsmart you sweet enough that you do not mind my girl is still on her way foundation already in place health tested parents careful pairings home where every puppy is raised with real attention when you reach out you will hear from me directly i like to get to know families behind every inquiry finding the right fit matters emma every dog here is part of the family talk soon",
  // EN — approach
  "/en/about": "our approach how we think about breeding four principles that guide our decisions health first before any litter is planned both my girl and their chosen stud go through full health testing to ckc standards covering ofa caer cardiac assessment and a complete dna panel i don't cut corners on this because the health of every puppy starts long before they're born cute and well-bred a well-bred toy poodle should have the personality to match their looks fun energetic smart and easy to train we take both seriously and we don't think you should have to compromise on either home-raised from day one our puppies grow up inside our home rather than in a separate kennel space which means they're exposed to sounds routines and people from the very beginning by the time they leave at eight weeks they're already well on their way to fitting into yours families chosen with care when you take the dive to adopt we will take the time to have a conversation and determine which of our puppies is the best fit for you with their own unique personalities we want to make sure it's a perfect match",
  // EN — promises / guarantee
  "/en/guarantee": "our promises what comes with every puppy the part where we put it in writing we raise our puppies with a lot of care and we want that to carry through long after they leave us 2-year genetic health guarantee every puppy is covered against serious hereditary conditions for 14 months from their date of birth if a covered condition is diagnosed by a vet we offer a replacement full details outlined in the purchase contract vet exam within 15 days we ask that you have your puppy seen by a vet within the first 15 days of bringing them home gives peace of mind chance to catch anything early no spay or neuter before six months we ask that you wait until your puppy is at least six months old before any spay or neuter surgery we encourage you to have that conversation with your vet to find the right timing for your individual dog 500 deposit holds your spot applied to the price of the puppy puppy always comes back to us if for any reason you can no longer keep your pup talk to us we will always take them back in companion quality our puppies are placed as companions only and are not to be used for breeding adult size and coat colour vary from dog to dog one vaccine at a time we recommend keeping to one vaccine per vet visit to reduce immune stress and make it easier to identify any reactions if they come up",
  // EN — our dogs
  "/en/our-dogs": "our dogs meet the girls chosen for health character and looks dam apricot dog name dob coming soon registration ckc colour ofa patellas caer cardiac eval dna panel here on site",
  // EN — the studs
  "/en/the-studs": "our dogs the studs meet the boys off-site carefully selected from outside lines we don't keep studs on site we partner with breeders we trust and select males based on health temperament and how they complement our girls our trusted partner sire stud name dob coming soon registration ckc colour location off-site ofa patellas caer cardiac eval dna panel",
  // EN — lineage
  "/en/lineage": "our dogs lineage family roots three generations of careful breeding great-grandparents grandparents parents our dam pedigree ancestors family tree apricot off-site",
  // EN — litters
  "/en/litters": "litters september 2027 november 2025 april 2025 upcoming past litter puppies our first litter of 2026",
  // EN — puppy list
  "/en/puppy-list": "preparation get ready before the chaos begins the stuff you actually need a few things worth having before your puppy comes home some of these are affiliate links small commission feeding small breed puppy kibble sized for tiny jaws labelled for puppies not all life stages non-slip double bowl set stable base water food silicone feeding mat protects floors filtered pet water fountain encourages steady hydration grooming soft slicker brush essential curly coat without breakage wide and fine-tooth comb knots close to the skin rounded-tip scissors quick trim around eyes and paws between grooming gentle unscented dog shampoo mild formula sensitive skin small dog nail clippers nails grow fast sleep comfort small dog crate size s calm secure space well-padded crate liner machine washable removable microfibre fleece blanket puppies get cold heartbeat comfort toy mimics warmth rhythm of the mother first nights health safety puppy harness not a collar protects delicate trachea lightweight 1.5m leash short light easy to handle teaching leash walking engraved id tag name phone number stair safety gate coordination and confidence training pads first few weeks accidents toys enrichment classic kong size xs stuff with kibble natural peanut butter rubber teething toy soothes sore gums beginner puzzle feeder poodle brain needs work small dog tennis ball mini versions rope chew toy tug sessions",
  // EN — contact
  "/en/contact": "contact say hi we promise we're as friendly as our dogs next litter september 2027 reply time 48 hours where we are outaouais qc language french english required first name email phone message nice to have city home house with a yard without yard condo or apartment other animals lifestyle quiet moderate active very active when september 2027 litter flexible later in the year send the note your puppy leaves here spoiled non-negotiable looking forward talk soon",

  // FR — home (accueil)
  "/": "là où votre ami frisé commence sa vie petit élevage familial collines outaouais caniches toys élevés à la maison portée septembre 2027 contact nos filles le caniche toy version réduite du caniche standard tempérament vif équilibré veut faire plaisir engageant attaché famille robuste petit format stable sportif facile à vivre appartement condo quinze à dix-sept ans compagnon voyager hypoallergénique intelligent affectueux sportif grande longévité poids adulte moins de 10 lb en cabine éligible pelage non-perdant caractère vif et curieux à la maison pas dans un chenil chiots grandissent dans la maison socialisés bruits gens vie normale santé structure caractère bilan complet avant chaque portée rotules yeux cœur panel adn ofa caer cardiaque résultats disponibles élevés selon les normes du club canin canadien nous écrire jasons",
  // FR — qui sommes-nous
  "/qui-sommes-nous": "qui sommes-nous mon histoire j'ai toujours eu une passion pour les animaux déménager dans la région de l'outaouais en 2024 m'a donné la liberté de la poursuivre pleinement originaire de montréal parcours en implémentation tech et en développement web certification d'éleveuse caniches des collines née les caniches dans ma vie s'assurent que je prenne le temps de m'éloigner de mon bureau fermer mon portable sortir dehors gardent la maison vivante personnalité pétillante privilégiée élever ces chiens uniques intelligents aider à les placer famille de cœur ils sont assez intelligents pour vous déjouer doux pour que ça ne vous dérange pas ma chienne encore en chemin bases déjà posées parents testés pour la santé accouplements soignés maison chaque chiot vraie attention écrivez c'est moi qui réponds directement familles derrière chaque demande bon match emma chaque chien fait partie de la famille à bientôt",
  // FR — notre approche
  "/a-propos": "notre approche l'élevage tel qu'on le pense quatre principes qui guident nos décisions la santé avant tout avant qu'une portée soit planifiée ma chienne et l'étalon choisi pour elle passent un dépistage de santé complet aux normes du ccc ofa caer bilan cardiaque panel adn complet je ne coupe pas les coins ronds santé de chaque chiot commence bien avant sa naissance mignon et bien élevé caniche toy bien élevé caractère à la hauteur de son apparence amusant énergique intelligent et facile à dresser on prend les deux au sérieux pas de compromis élevés dans la maison chiots grandissent dans notre maison plutôt qu'un chenil exposés aux bruits routines gens dès le tout début quand ils partent à huit semaines bien en chemin pour s'intégrer à la vôtre des familles choisies avec soin quand vous faites le saut de l'adoption on prend le temps d'avoir une conversation déterminer lequel de nos chiots vous convient le mieux chaque chiot sa propre personnalité on veut s'assurer que c'est un match parfait",
  // FR — nos engagements (garantie)
  "/garantie": "nos engagements ce qui vient avec chaque chiot notre engagement en noir sur blanc on élève nos chiots avec beaucoup de soin garantie génétique de 2 ans chaque chiot est couvert contre les maladies héréditaires graves pendant 14 mois à compter de sa date de naissance condition couverte diagnostiquée par un vétérinaire remplacement détails contrat d'achat examen vétérinaire dans les 15 jours faire examiner par un vétérinaire 15 premiers jours arrivée tranquillité d'esprit repérer quoi que ce soit tôt stérilisation après six mois on vous demande d'attendre que votre chiot ait au moins six mois avant toute intervention de stérilisation discuter avec votre vétérinaire bon moment pour votre chien dépôt de 500 confirme votre place appliqué au prix total le chiot revient toujours à la maison si vous ne pouvez plus garder votre chiot parlez-nous en on le reprendra toujours qualité compagnon nos chiots sont placés comme compagnons uniquement pas destinés à la reproduction taille adulte couleur du pelage varient d'un chien à l'autre un vaccin à la fois on recommande de se limiter à un vaccin par visite vétérinaire réduire le stress immunitaire faciliter l'identification de toute réaction",
  // FR — nos chiens
  "/nos-chiens": "nos chiens voici nos filles choisis pour leur santé leur caractère et leur apparence reproductrice abricot nom du chien naissance enregistrement ckc couleur ofa rotules caer bilan cardiaque panel adn ici à la maison",
  // FR — les gas
  "/les-gas": "nos chiens les gas voici les gars hors site choisis avec soin parmi des lignées externes on n'a pas d'étalons à la maison on s'associe avec des éleveurs de confiance choisit les mâles santé caractère complémentarité avec nos filles notre partenaire de confiance étalon nom de l'étalon naissance enregistrement ckc couleur lieu hors site ofa rotules caer bilan cardiaque panel adn",
  // FR — lignée
  "/lignee": "nos chiens lignée racines de famille trois générations d'élevage soigné arrière-grands-parents grands-parents parents notre reproductrice pedigree ancêtres arbre généalogique abricot hors site",
  // FR — portées
  "/portees": "portées septembre 2027 novembre 2025 avril 2025 à venir passée portée chiots notre première portée de 2026",
  // FR — liste de chiots
  "/liste-chiot": "préparation préparez-vous avant que le chaos commence ce dont vous avez vraiment besoin quelques essentiels avant l'arrivée certains liens affiliés petite commission alimentation croquettes petits chiots bols antidérapant tapis silicone fontaine eau filtrée toilettage brosse douce slicker peigne large et fin ciseaux à bout rond shampoing doux non parfumé coupe-ongles petit chien sommeil confort cage taille s espace calme couverture matelas housse microfibre couverture polaire jouet à battement cardiaque santé sécurité harnais petit chien pas de collier trachée laisse légère 1.5m médaille gravée nom téléphone barrière d'escalier tapis d'apprentissage jouets enrichissement kong classique xs beurre d'arachide jouet de dentition jouet d'éveil tapis sniffing balle tennis mini jouet corde",
  // FR — contact
  "/contact": "contact dites allô promis on est aussi sympathiques que nos chiens prochaine portée septembre 2027 délai de réponse 48 heures où on est outaouais qc langue français anglais obligatoire prénom courriel téléphone message bon à savoir ville logement maison cour condo appartement autres animaux rythme de vie tranquille modéré actif très actif quand portée septembre 2027 flexible plus tard envoyer le message votre chiot part d'ici choyé non négociable promesse à bientôt",
};

export function FolderIndex({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const t = TEXT[lang];
  const groups = GROUPS[lang];

  const [query, setQuery] = useState("");
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g) => [g.title, g.open ?? true]))
  );

  const filteredGroups = useMemo(() => {
    if (!query.trim()) return groups;
    const q = query.trim().toLowerCase();
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => {
          const itemBase = item.href.split("#")[0];
          const content = CONTENT_INDEX[itemBase] || "";
          return (
            item.label.toLowerCase().includes(q) ||
            item.ref?.toLowerCase().includes(q) ||
            item.sub?.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q) ||
            item.searchTerms?.some((t) => t.toLowerCase().includes(q)) ||
            content.includes(q)
          );
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query]);

  const isCurrent = (item: Item, isFirstInGroupForHref: boolean) => {
    const itemBase = item.href.split("#")[0];
    if (itemBase !== pathname) return false;
    return isFirstInGroupForHref;
  };

  // Track which href has already been marked current per group so duplicate-href
  // items (e.g. three dog entries linking to /nos-chiens) only ever light up one row.
  const seenHrefByGroup = new Map<string, Set<string>>();

  // Keyboard shortcut: "/" focuses the filter input
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const inInput = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA";
      if (e.key === "/" && !inInput) {
        e.preventDefault();
        document.getElementById("folder-filter")?.focus();
      } else if (e.key === "Escape" && inInput && (target as HTMLInputElement).id === "folder-filter") {
        setQuery("");
        (target as HTMLInputElement).blur();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <aside className="index">
      <div className="index-head">
        <Link href={lang === "fr" ? "/" : "/en"} className="brand-badge">
          Caniches des Collines
        </Link>
      </div>

      <div className="index-filter">
        <input
          id="folder-filter"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.filter}
          aria-label={t.filter}
        />
        {query && (
          <button
            type="button"
            className="clear"
            onClick={() => setQuery("")}
            aria-label="×"
          >
            ×
          </button>
        )}
      </div>

      <div className="index-body">
        {!query.trim() && (() => {
          const homeHref = lang === "fr" ? "/" : "/en";
          const homeLabel = lang === "fr" ? "Accueil" : "Home";
          const isHomeCurrent = pathname === homeHref;
          return (
            <Link
              href={homeHref}
              className={`home-link${isHomeCurrent ? " current" : ""}`}
            >
              <span className="label">{homeLabel}</span>
              {isHomeCurrent && <span className="present">
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                  </svg>
                  {t.present}
                </span>}
            </Link>
          );
        })()}

        {filteredGroups.length === 0 && (
          <div className="empty">{t.none}</div>
        )}

        {filteredGroups.map((group) => {
          const isOpen = openGroups[group.title] ?? true;
          seenHrefByGroup.set(group.title, new Set());
          return (
            <div className="group" key={group.title}>
              <button
                type="button"
                className={`group-head${isOpen ? " is-open" : ""}`}
                aria-expanded={isOpen}
                onClick={() =>
                  setOpenGroups((s) => ({ ...s, [group.title]: !isOpen }))
                }
              >
                <span className="title">{group.title}</span>
                <span className="count">{groupMeta(group, t)}</span>
              </button>

              {isOpen && (
                <ul>
                  {group.items.map((item) => {
                    const seen = seenHrefByGroup.get(group.title)!;
                    const itemBase = item.href.split("#")[0];
                    const firstForHref = !seen.has(itemBase);
                    if (firstForHref) seen.add(itemBase);
                    const current = isCurrent(item, firstForHref);
                    return (
                      <li
                        key={item.label + item.href}
                        className={current ? "current" : ""}
                      >
                        <Link href={item.href}>
                          <span className="line">
                            <span className="label">{item.label}</span>
                            {item.ref && <span className="ref">{item.ref}</span>}
                            {!item.sub && statusLabel(t, item.status) && (
                              <span
                                className={`status status-${item.status}`}
                              >
                                {statusLabel(t, item.status)}
                              </span>
                            )}
                          </span>
                          {item.sub && (
                            <span className="line sub-line">
                              <span className="sub">{item.sub}</span>
                              {statusLabel(t, item.status) && (
                                <span
                                  className={`status status-${item.status}`}
                                >
                                  {statusLabel(t, item.status)}
                                </span>
                              )}
                            </span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>

    </aside>
  );
}
