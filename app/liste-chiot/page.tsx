"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Josefin_Slab, Cormorant_Garamond, Syne } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const josefinSlab = Josefin_Slab({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-josefin-slab",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
});

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.04 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: {
  children: React.ReactNode; className?: string; delay?: number;
}) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >{children}</div>
  );
}

const categories = [
  {
    id: "alimentation",
    label: "Alimentation",
    count: 4,
    items: [
      { name: "Croquettes pour chiot de petite race", desc: "Une croquette de taille adaptée aux petites mâchoires. Vérifiez que c'est formulé pour chiots.", href: "https://www.amazon.ca" },
      { name: "Gamelle antidérapante double", desc: "La base solide évite les renversements. Une pour l'eau, une pour la bouffe.", href: "https://www.amazon.ca" },
      { name: "Tapis de repas en silicone", desc: "Protège le plancher et se nettoie en secondes. Vaut vraiment son prix.", href: "https://www.amazon.ca" },
      { name: "Distributeur d'eau avec filtre", desc: "Encourage une bonne hydratation toute la journée, surtout utile l'été.", href: "https://www.amazon.ca" },
    ],
  },
  {
    id: "toilettage",
    label: "Toilettage",
    count: 5,
    items: [
      { name: "Brosse à poils doux (slicker)", desc: "Indispensable pour démêler la toison bouclée du caniche sans la casser.", href: "https://www.amazon.ca" },
      { name: "Peigne à dents larges et fines", desc: "Complète la brosse pour détecter les noeuds cachés près de la peau.", href: "https://www.amazon.ca" },
      { name: "Cisailles à bouts ronds", desc: "Pour rafraîchir le tour des yeux et des pattes entre les séances chez le toiletteur.", href: "https://www.amazon.ca" },
      { name: "Shampoing pour chien doux et sans parfum", desc: "Formule douce adaptée à la peau sensible. Rincer abondamment.", href: "https://www.amazon.ca" },
      { name: "Coupe-griffes pour petit chien", desc: "Les griffes poussent vite. Prenez l'habitude tôt pour que ce soit sans stress.", href: "https://www.amazon.ca" },
    ],
  },
  {
    id: "sommeil",
    label: "Sommeil & confort",
    count: 4,
    items: [
      { name: "Cage de transport (taille S)", desc: "Un espace calme et sécurisant. Utilisée correctement, le chien y va de lui-même.", href: "https://www.amazon.ca" },
      { name: "Coussin de cage bien rembourré", desc: "Facile à laver. On préfère les housses amovibles en microfibre.", href: "https://www.amazon.ca" },
      { name: "Couverture en polaire", desc: "Les chiots ont froid facilement. Une petite couverture douce dans la cage aide beaucoup.", href: "https://www.amazon.ca" },
      { name: "Jouet peluche avec battement de coeur", desc: "Simule la présence de la mère les premières nuits. Fait vraiment une différence.", href: "https://www.amazon.ca" },
    ],
  },
  {
    id: "sante",
    label: "Santé & sécurité",
    count: 5,
    items: [
      { name: "Harnais pour chiot (pas un collier)", desc: "Le harnais protège la trachée fragile du caniche toy. À utiliser dès le départ.", href: "https://www.amazon.ca" },
      { name: "Laisse de 1,5 m légère", desc: "Légère, courte et facile à tenir. Idéale pour l'apprentissage de la marche en laisse.", href: "https://www.amazon.ca" },
      { name: "Médaillon d'identification gravé", desc: "Simple et efficace. Nom + numéro de téléphone sur le dessus, rien de plus.", href: "https://www.amazon.ca" },
      { name: "Barrière de sécurité pour escaliers", desc: "Essentiel tant que la coordination du chiot n'est pas développée.", href: "https://www.amazon.ca" },
      { name: "Tapis absorbant entraînement", desc: "Pratique pendant les premières semaines pour limiter les accidents à des zones précises.", href: "https://www.amazon.ca" },
    ],
  },
  {
    id: "jouets",
    label: "Jouets & enrichissement",
    count: 5,
    items: [
      { name: "Kong classique taille XS", desc: "On y met de la nourriture ou du beurre d'arachide naturel. Des heures d'occupation garanties.", href: "https://www.amazon.ca" },
      { name: "Jouet de dentition en caoutchouc", desc: "Soulage les douleurs de dentition et détourne l'attention de vos meubles.", href: "https://www.amazon.ca" },
      { name: "Puzzle alimentaire niveau 1", desc: "Stimule le cerveau actif du caniche toy. Commencer simple, augmenter la difficulté graduellement.", href: "https://www.amazon.ca" },
      { name: "Balle de tennis pour petit chien", desc: "La balle standard est trop grosse. Les versions pour petit chien sont bien meilleures.", href: "https://www.amazon.ca" },
      { name: "Jouets en corde à mâcher", desc: "Bon pour les dents et idéal pour jouer à tirer avec vous. Remplacer s'ils s'effilochent.", href: "https://www.amazon.ca" },
    ],
  },
];

export default function ListeChiotPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("alimentation");

  const scrollTo = (id: string) => {
    setActiveCategory(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className={`${josefinSlab.variable} ${cormorant.variable} ${syne.variable} min-h-screen bg-[#F4F1EB] text-stone-900 overflow-x-hidden`}
      style={{ fontFamily: "var(--font-josefin-slab)" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-stone-300 bg-[#F4F1EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-10 lg:px-12">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/brand/4.png" alt="Maison des Caniches des Collines" width={40} height={40} className="h-9 w-9 object-contain" priority />
            <div className="hidden sm:block leading-tight">
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Collines-de-l'Outaouais</p>
              <p className="mt-0.5 text-[13px] font-bold uppercase tracking-[0.16em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>Caniches des Collines</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {[
              { label: "Nos chiens", href: "/nos-chiens" },
              { label: "Garantie", href: "/garantie" },
              { label: "À propos", href: "/a-propos" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-600 transition hover:text-stone-900">{item.label}</Link>
            ))}
            <Link href="/en/puppy-list" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">EN</Link>
            <Link href="/contact" className="border-2 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.28em] transition duration-200 hover:text-[#F4F1EB]"
              style={{ borderColor: "#4A6248", color: "#4A6248" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#4A6248"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              Liste d'attente
            </Link>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
            <span className={`block h-[2px] w-6 bg-stone-800 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block h-[2px] w-6 bg-stone-800 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-[2px] w-6 bg-stone-800 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-stone-200 bg-[#F4F1EB] px-6 py-5 md:hidden">
            {[
              { label: "Nos chiens", href: "/nos-chiens" },
              { label: "Garantie", href: "/garantie" },
              { label: "À propos", href: "/a-propos" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="block py-3 text-sm font-bold uppercase tracking-[0.28em] text-stone-700 hover:text-stone-900">{item.label}</Link>
            ))}
          </div>
        )}
      </header>

      {/* ── COMPACT HERO — horizontal banner ─────────────────────────────── */}
      <section className="pt-[72px]" style={{ backgroundColor: "#2A332A" }}>
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 py-12 border-b" style={{ animation: "fadeUp 0.8s ease both", borderColor: "#4A5A48" }}>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Préparez l'arrivée</p>
              <h1 className="mt-3 uppercase text-white leading-[0.95]"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "clamp(32px, 4vw, 56px)", letterSpacing: "-0.01em" }}>
                Liste d'achats pour votre chiot.
              </h1>
            </div>
            <p className="text-stone-400 max-w-xs shrink-0" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "17px", fontWeight: 500 }}>
              Pas de superflu. Juste ce qui rend l'arrivée plus douce pour tout le monde.
            </p>
          </div>

          {/* Category jump-nav */}
          <div className="flex gap-0 overflow-x-auto pb-0 -mx-6 px-6 sm:-mx-10 sm:px-10 lg:-mx-12 lg:px-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollTo(cat.id)}
                className={`shrink-0 px-5 py-4 text-[10px] font-bold uppercase tracking-[0.28em] border-b-2 transition-all duration-200 whitespace-nowrap ${activeCategory === cat.id ? "border-[#F4F1EB] text-white" : "border-transparent text-stone-500 hover:text-stone-300"}`}
                style={{ fontFamily: "var(--font-josefin-slab)" }}
              >
                {cat.label}
                <span className="ml-2 opacity-50">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT — sidebar + items ───────────────────────────────── */}
      <section className="bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-14">

            {/* Sticky sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 py-16">
                <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-stone-400 mb-6" style={{ fontFamily: "var(--font-josefin-slab)" }}>Catégories</p>
                <nav className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => scrollTo(cat.id)}
                      className={`w-full text-left flex items-center justify-between px-3 py-2.5 transition-all duration-150 ${activeCategory === cat.id ? "text-white" : "text-stone-600 hover:text-stone-900 hover:bg-white"}`}
                      style={{ fontFamily: "var(--font-josefin-slab)", backgroundColor: activeCategory === cat.id ? "#4A6248" : undefined }}
                    >
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em]">{cat.label}</span>
                      <span className={`text-[10px] ${activeCategory === cat.id ? "text-stone-400" : "text-stone-400"}`}>{cat.count}</span>
                    </button>
                  ))}
                </nav>

                <div className="mt-10 border-t border-stone-200 pt-8">
                  <p className="text-[9px] font-bold uppercase tracking-[0.38em] text-stone-400 mb-3" style={{ fontFamily: "var(--font-josefin-slab)" }}>Total articles</p>
                  <p className="text-stone-900" style={{ fontFamily: "var(--font-cormorant)", fontSize: "42px", fontWeight: 300, lineHeight: 1 }}>
                    {categories.reduce((acc, c) => acc + c.count, 0)}
                  </p>
                </div>
              </div>
            </aside>

            {/* Items list */}
            <div className="py-16 space-y-16">
              {categories.map((cat, catIdx) => (
                <div key={cat.id} id={cat.id}>
                  <Reveal delay={catIdx * 40}>
                    <div className="flex items-baseline gap-5 mb-6 pb-4 border-b-2 border-stone-900">
                      <h2 className="uppercase tracking-[0.05em] text-stone-900"
                        style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(18px, 2vw, 24px)" }}>
                        {cat.label}
                      </h2>
                      <span className="text-stone-400 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                        {cat.count} articles
                      </span>
                    </div>

                    <div className="space-y-0">
                      {cat.items.map((item, itemIdx) => (
                        <Reveal key={item.name} delay={itemIdx * 40}>
                          <div className="group flex items-start gap-5 py-5 border-b border-stone-200 hover:bg-white hover:-mx-4 hover:px-4 sm:hover:-mx-6 sm:hover:px-6 transition-all duration-200">
                            <div className="mt-1.5 h-3 w-3 shrink-0 border transition-colors" style={{ borderColor: "rgba(74, 98, 72, 0.35)" }} />
                            <div className="flex-1 min-w-0">
                              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                                {item.name}
                              </p>
                              <p className="mt-1.5 leading-snug text-stone-500" style={{ fontFamily: "var(--font-cormorant)", fontSize: "16px", fontWeight: 500 }}>
                                {item.desc}
                              </p>
                            </div>
                            <a href={item.href} target="_blank" rel="noopener noreferrer"
                              className="shrink-0 self-center text-[10px] font-bold uppercase tracking-[0.2em] text-stone-300 hover:text-stone-700 transition-colors"
                              style={{ fontFamily: "var(--font-josefin-slab)" }}>
                              Amazon →
                            </a>
                          </div>
                        </Reveal>
                      ))}
                    </div>
                  </Reveal>
                </div>
              ))}

              {/* Note */}
              <Reveal>
                <div className="border-l-2 border-stone-300 pl-6 py-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-stone-400 mb-2" style={{ fontFamily: "var(--font-josefin-slab)" }}>Note</p>
                  <p className="leading-[1.85] text-stone-500"
                    style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 500 }}>
                    Les liens Amazon sont indicatifs. On ne vous impose rien. En cas de doute, votre vétérinaire est votre meilleure ressource.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#2A332A" }}>
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border px-8 py-16 sm:px-14 sm:py-20" style={{ backgroundColor: "#374537", borderColor: "#4A5A48" }}>
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-8 select-none opacity-[0.06]">
                <Image src="/brand/4.png" alt="" width={380} height={380} className="h-auto w-72 object-contain" style={{ filter: "invert(1)" }} />
              </div>
              <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Prochaine portée Juin 2026</p>
                  <h2 className="mt-5 text-4xl font-bold uppercase tracking-[0.05em] text-white sm:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-josefin-slab)", lineHeight: 0.92 }}>
                    Presque prêt.
                  </h2>
                  <p className="mt-7 leading-[1.9] text-stone-300" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(17px, 1.55vw, 19px)", fontWeight: 500 }}>
                    Si votre liste est presque cochée, c'est peut-être le bon moment pour soumettre votre candidature.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <Link href="/contact" className="inline-flex items-center justify-center whitespace-nowrap border-2 border-[#F4F1EB] bg-[#F4F1EB] px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-900 transition-all duration-200 hover:bg-transparent hover:text-[#F4F1EB]">
                    Soumettre une candidature
                  </Link>
                  <Link href="/garantie" className="inline-flex items-center justify-center whitespace-nowrap border-2 border-stone-600 px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 transition-all duration-200 hover:border-stone-400 hover:text-white">
                    Notre garantie
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <footer className="mt-14 border-t pt-10" style={{ borderColor: "#4A5A48" }}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Image src="/brand/4.png" alt="" width={24} height={24} className="h-5 w-5 object-contain opacity-30" style={{ filter: "invert(1)" }} />
                <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Maison des Caniches des Collines</p>
              </div>
              <p className="font-semibold text-stone-600" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "15px", fontWeight: 500 }}>
                « De petite taille. Exceptionnel en tout point. »
              </p>
            </div>
          </footer>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
