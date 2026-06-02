// Shared navigation data and helpers.
// Consumed by FolderIndex (desktop sidebar) and MobileNav (mobile bottom tab bar
// + "Plus" sheet). Keep this the single source of truth for menu structure so the
// two surfaces never drift apart.

export type Lang = "fr" | "en";
export type Status = "live" | "upcoming" | "archived" | "current" | "pending";

export type Item = {
  label: string;
  href: string;
  ref?: string;
  status?: Status;
  sub?: string;
  searchTerms?: string[];
};

export type Group = {
  title: string;
  open?: boolean;
  items: Item[];
};

export const GROUPS: Record<Lang, Group[]> = {
  fr: [
    {
      title: "L'élevage",
      open: true,
      items: [
        { label: "Qui sommes-nous", href: "/qui-sommes-nous", searchTerms: ["emma", "histoire", "outaouais", "montréal", "tech", "famille", "élevage", "caniches des collines"] },
        { label: "Notre approche", href: "/a-propos", searchTerms: ["santé", "ofa", "caer", "ckc", "adn", "cardiaque", "tempérament", "caractère", "socialisation", "maison", "philosophie", "principes"] },
        { label: "Nos engagements", href: "/garantie", searchTerms: ["garantie", "santé", "vétérinaire", "stérilisation", "vaccin", "dépôt", "compagnon", "contrat", "promesse"] },
      ],
    },
    {
      title: "Nos chiens",
      open: true,
      items: [
        { label: "Nos filles", href: "/nos-chiens#filles", status: "live", sub: "Ici, à la maison", searchTerms: ["femelle", "reproductrice", "chienne", "dam", "abricot", "caniche"] },
        { label: "Les Gas", href: "/les-gas", status: "live", sub: "Choisis avec soin", searchTerms: ["étalon", "mâle", "stud", "partenaire", "hors site", "externe"] },
        { label: "Lignée", href: "/lignee", searchTerms: ["pedigree", "famille", "parents", "grands-parents", "arrière-grands-parents", "génération", "ancêtres"] },
      ],
    },
    {
      title: "Portées",
      open: true,
      items: [
        { label: "Septembre 2027", href: "/portees#2027-09", status: "upcoming", searchTerms: ["portée", "à venir", "chiots", "automne"] },
        { label: "Novembre 2025", href: "/portees#2025-11", status: "archived", searchTerms: ["portée", "passée", "chiots"] },
        { label: "Avril 2025", href: "/portees#2025-04", status: "archived", searchTerms: ["portée", "passée", "chiots", "printemps"] },
      ],
    },
    {
      title: "Préparation",
      open: true,
      items: [
        { label: "Liste de chiots", href: "/liste-chiot", searchTerms: ["essentiels", "préparation", "matériel", "accessoires"] },
        { label: "Alimentation", href: "/liste-chiot#alimentation", searchTerms: ["nourriture", "croquettes", "bol", "eau", "fontaine"] },
        { label: "Toilettage", href: "/liste-chiot#toilettage", searchTerms: ["brosse", "peigne", "ciseaux", "shampoing", "griffes"] },
        { label: "Sommeil & confort", href: "/liste-chiot#sommeil", searchTerms: ["cage", "couverture", "lit", "doudou", "caisse"] },
        { label: "Santé & sécurité", href: "/liste-chiot#sante", searchTerms: ["harnais", "laisse", "médaille", "barrière", "tapis"] },
        { label: "Jouets & enrichissement", href: "/liste-chiot#jouets", searchTerms: ["kong", "jouet", "balle", "enrichissement", "corde"] },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Nous écrire", href: "/contact", searchTerms: ["allô", "courriel", "téléphone", "message", "question", "formulaire"] },
      ],
    },
  ],
  en: [
    {
      title: "The breeder",
      open: true,
      items: [
        { label: "About us", href: "/en/about-us", searchTerms: ["emma", "story", "outaouais", "montreal", "tech", "family", "breeder", "caniches des collines"] },
        { label: "Our approach", href: "/en/about", searchTerms: ["health", "ofa", "caer", "ckc", "dna", "cardiac", "temperament", "character", "socialisation", "home-raised", "philosophy", "principles", "pillars"] },
        { label: "Our promises", href: "/en/guarantee", searchTerms: ["guarantee", "health", "vet", "spay", "neuter", "vaccine", "deposit", "companion", "contract", "promise", "shelter"] },
      ],
    },
    {
      title: "Our dogs",
      open: true,
      items: [
        { label: "Our Girls", href: "/en/our-dogs#girls", status: "live", sub: "Here on site", searchTerms: ["dam", "female", "girl", "apricot", "poodle"] },
        { label: "The Studs", href: "/en/the-studs", status: "live", sub: "Carefully selected", searchTerms: ["sire", "male", "boys", "stud", "partner", "off-site", "external"] },
        { label: "Lineage", href: "/en/lineage", searchTerms: ["pedigree", "family", "parents", "grandparents", "great-grandparents", "generation", "ancestors"] },
      ],
    },
    {
      title: "Litters",
      open: true,
      items: [
        { label: "September 2027", href: "/en/litters#2027-09", status: "upcoming", searchTerms: ["litter", "upcoming", "puppies", "fall", "autumn"] },
        { label: "November 2025", href: "/en/litters#2025-11", status: "archived", searchTerms: ["litter", "past", "puppies"] },
        { label: "April 2025", href: "/en/litters#2025-04", status: "archived", searchTerms: ["litter", "past", "puppies", "spring"] },
      ],
    },
    {
      title: "Preparation",
      open: true,
      items: [
        { label: "Puppy list", href: "/en/puppy-list", searchTerms: ["essentials", "preparation", "gear", "supplies"] },
        { label: "Feeding", href: "/en/puppy-list#feeding", searchTerms: ["food", "kibble", "bowl", "water", "fountain"] },
        { label: "Grooming", href: "/en/puppy-list#grooming", searchTerms: ["brush", "comb", "scissors", "shampoo", "nails"] },
        { label: "Sleep & comfort", href: "/en/puppy-list#sleep", searchTerms: ["crate", "blanket", "bed", "heartbeat", "fleece"] },
        { label: "Health & safety", href: "/en/puppy-list#health", searchTerms: ["harness", "leash", "tag", "gate", "training pads"] },
        { label: "Toys & enrichment", href: "/en/puppy-list#toys", searchTerms: ["kong", "toy", "ball", "puzzle", "rope", "enrichment"] },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Write to us", href: "/en/contact", searchTerms: ["hi", "hello", "email", "phone", "message", "question", "form"] },
      ],
    },
  ],
};

export type NavText = {
  index: string;
  entries: (n: number) => string;
  sections: (n: number) => string;
  filter: string;
  none: string;
  present: string;
  keyhint: string;
  footnote: string;
  footnoteCta: { label: string; href: string };
  statusLive: string;
  statusUpcoming: string;
  statusArchived: string;
  // Mobile: bottom-sheet + language toggle labels.
  more: string;
  otherLang: string;
};

export const TEXT: Record<Lang, NavText> = {
  fr: {
    index: "Index",
    entries: (n) => (n === 1 ? "1 page" : `${n} pages`),
    sections: (n) => (n === 1 ? "1 section" : `${n} sections`),
    filter: "Chercher",
    none: "Rien à montrer",
    present: "Vous êtes ici",
    keyhint: "Flèches pour naviguer, entrée pour ouvrir",
    footnote: "",
    footnoteCta: { label: "Nous écrire", href: "/contact" },
    statusLive: "En activité",
    statusUpcoming: "À venir",
    statusArchived: "Passée",
    more: "Plus",
    otherLang: "English",
  },
  en: {
    index: "Index",
    entries: (n) => (n === 1 ? "1 page" : `${n} pages`),
    sections: (n) => (n === 1 ? "1 section" : `${n} sections`),
    filter: "Search",
    none: "Nothing to show",
    present: "You are here",
    keyhint: "Arrows to browse, return to open",
    footnote: "",
    footnoteCta: { label: "Write to us", href: "/en/contact" },
    statusLive: "Active",
    statusUpcoming: "Upcoming",
    statusArchived: "Past",
    more: "More",
    otherLang: "Français",
  },
};

export function statusLabel(t: NavText, s: Status | undefined): string | null {
  if (!s) return null;
  if (s === "live") return t.statusLive;
  if (s === "upcoming") return t.statusUpcoming;
  if (s === "archived") return t.statusArchived;
  return null;
}

export function groupMeta(group: Group, t: NavText): string {
  const upcoming = group.items.filter((i) => i.status === "upcoming").length;
  if (upcoming > 0) return `${upcoming} ${t.statusUpcoming.toLowerCase()}`;
  const live = group.items.filter((i) => i.status === "live").length;
  if (live > 0) return `${live} ${t.statusLive.toLowerCase()}`;
  const pageItems = group.items.filter((i) => !i.href.includes("#"));
  const anchorItems = group.items.filter((i) => i.href.includes("#"));
  if (anchorItems.length > 0 && pageItems.length <= 1) {
    return t.sections(anchorItems.length);
  }
  const uniquePages = new Set(group.items.map((i) => i.href.split("#")[0])).size;
  return t.entries(uniquePages);
}
