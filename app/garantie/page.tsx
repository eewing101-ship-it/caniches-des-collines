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
      { threshold: 0.05 }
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
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >{children}</div>
  );
}

const terms = [
  {
    number: "01",
    title: "Garantie génétique de 2 ans",
    text: "On garantit chaque chiot contre les maladies génétiques héréditaires graves pendant 24 mois à compter de la date de naissance. Si une condition couverte est diagnostiquée par un vétérinaire licencié, on offre un remplacement ou un remboursement partiel selon les modalités du contrat.",
    tag: "Santé",
  },
  {
    number: "02",
    title: "Examen vétérinaire dans les 15 jours",
    text: "L'acheteur doit faire examiner le chiot par un vétérinaire de son choix dans les 15 jours suivant la prise en charge. Si un problème de santé préexistant est constaté, on doit en être informés immédiatement. La garantie ne couvre pas les conditions non signalées dans ce délai.",
    tag: "Délai",
  },
  {
    number: "03",
    title: "Stérilisation après 14 mois",
    text: "On demande à tous les acheteurs d'attendre que le chiot ait au moins 14 mois avant de procéder à la castration ou à la stérilisation. Cette pratique est recommandée pour le bon développement hormonal et osseux du caniche toy.",
    tag: "Santé",
  },
  {
    number: "04",
    title: "Dépôt de 500 $ non remboursable",
    text: "Un dépôt de 500 $ CAD est requis pour confirmer votre place sur la liste d'attente. Ce dépôt n'est pas remboursable si vous annulez votre demande. Il est déduit du prix total du chiot au moment de la transaction.",
    tag: "Financier",
  },
  {
    number: "05",
    title: "Le chiot revient toujours à l'éleveur",
    text: "Si vous ne pouvez plus prendre soin du chien pour quelque raison que ce soit, il doit nous être retourné. En aucun cas un de nos chiots ne peut être confié à un refuge ou remis à un tiers sans notre consentement écrit. Cette condition est non négociable.",
    tag: "Essentiel",
  },
  {
    number: "06",
    title: "Qualité compagnon seulement",
    text: "Tous nos chiots sont vendus en tant que compagnons de vie, pas pour la reproduction ni l'exposition. La taille adulte et la couleur définitive ne sont pas garanties : ces caractéristiques varient et dépendent du développement individuel de chaque chien.",
    tag: "Usage",
  },
  {
    number: "07",
    title: "Un vaccin par visite",
    text: "On recommande de ne pas administrer plus d'un vaccin à la fois lors des visites vétérinaires. Cette approche réduit le stress immunitaire et permet de mieux identifier l'origine d'une réaction en cas de problème.",
    tag: "Santé",
  },
];

export default function GarantiePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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
            <Link href="/en/guarantee" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">EN</Link>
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

      {/* ── SPLIT HERO — dark left / cream right ─────────────────────────── */}
      <section className="pt-[72px]">
        <div className="grid lg:grid-cols-2 min-h-[60vh]">
          {/* Left dark panel */}
          <div className="flex flex-col justify-end px-8 py-16 sm:px-14 relative overflow-hidden" style={{ backgroundColor: "#2A332A" }}>
            <div className="pointer-events-none absolute top-0 right-0 select-none opacity-[0.04]"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(180px, 20vw, 280px)", fontWeight: 300, color: "white", lineHeight: 0.85, letterSpacing: "-0.05em" }}>
              VII
            </div>
            <div className="relative" style={{ animation: "fadeUp 0.85s ease both" }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Conforme LBSA · Normes CKC</p>
              <h1 className="mt-5 text-white uppercase leading-[0.92]"
                style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "clamp(42px, 5vw, 72px)", letterSpacing: "-0.01em" }}>
                Garantie<br />& conditions.
              </h1>
              <p className="mt-6 leading-[1.85] text-stone-300 max-w-sm"
                style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(17px, 1.4vw, 19px)", fontWeight: 500 }}>
                On croit en la transparence. Voici un résumé clair des termes qui encadrent l'achat d'un de nos chiots.
              </p>
            </div>
          </div>
          {/* Right cream panel */}
          <div className="bg-white flex flex-col justify-center px-8 py-16 sm:px-14 border-b border-stone-300">
            <div style={{ animation: "fadeUp 0.85s 0.1s ease both" }}>
              <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-stone-400 mb-6" style={{ fontFamily: "var(--font-josefin-slab)" }}>Cadre légal</p>
              <div className="space-y-4">
                {[
                  { label: "Loi applicable", value: "LBSA — Québec" },
                  { label: "Standard", value: "Club Canin Canadien (CKC)" },
                  { label: "Clauses", value: "7 conditions principales" },
                  { label: "Contrat", value: "PDF disponible sur demande" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between border-b border-stone-100 pb-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>{label}</p>
                    <p className="text-stone-900" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 600 }}>{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <a href="/contrat-maison-des-caniches.pdf"
                  className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-stone-700 transition hover:text-stone-900"
                  style={{ fontFamily: "var(--font-josefin-slab)" }}>
                  <span>Télécharger le contrat complet (PDF)</span>
                  <span className="h-px w-8 bg-stone-400 transition-all duration-300 group-hover:w-14 group-hover:bg-stone-900" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TERMS — expandable timeline rows ─────────────────────────────── */}
      <section className="bg-[#F4F1EB] border-b border-stone-300">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:px-10 lg:px-12">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500 mb-12" style={{ fontFamily: "var(--font-josefin-slab)" }}>Les 7 conditions</p>
          </Reveal>

          <div className="relative">
            {/* Vertical rail */}
            <div className="absolute left-[38px] top-0 bottom-0 w-px bg-stone-300 hidden sm:block" />

            <div className="space-y-0">
              {terms.map((term, i) => (
                <Reveal key={term.number} delay={i * 60}>
                  <button
                    onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                    className="w-full text-left"
                  >
                    <div className={`relative flex gap-6 sm:gap-10 py-8 border-b border-stone-200 transition-colors duration-200 ${activeIndex === i ? "bg-white -mx-6 px-6 sm:-mx-10 sm:px-10" : "hover:bg-white/50 -mx-6 px-6 sm:-mx-10 sm:px-10"}`}>
                      {/* Number bubble */}
                      <div
                        className="relative z-10 shrink-0 flex h-[52px] w-[52px] items-center justify-center border-2 transition-all duration-200"
                        style={
                          activeIndex === i
                            ? { borderColor: "#4A6248", backgroundColor: "#4A6248" }
                            : { borderColor: "rgba(74, 98, 72, 0.25)", backgroundColor: "#F4F1EB" }
                        }
                      >
                        <span className={`text-[12px] font-bold tracking-[0.1em] transition-colors ${activeIndex === i ? "text-white" : "text-stone-500"}`}
                          style={{ fontFamily: "var(--font-josefin-slab)" }}>{term.number}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-[0.32em]" style={{ fontFamily: "var(--font-josefin-slab)", color: "#4A6248" }}>{term.tag}</span>
                            <h3 className="mt-1 text-[14px] font-bold uppercase tracking-[0.06em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                              {term.title}
                            </h3>
                          </div>
                          <span className="shrink-0 text-stone-400 text-lg mt-0.5 transition-transform duration-200" style={{ transform: activeIndex === i ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
                        </div>

                        {activeIndex === i && (
                          <p className="mt-4 leading-[1.85] text-stone-700"
                            style={{ fontFamily: "var(--font-cormorant)", fontSize: "18px", fontWeight: 500, animation: "fadeUp 0.3s ease both" }}>
                            {term.text}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER banner ────────────────────────────────────────────── */}
      <section className="bg-white border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16 border-l-4 border-stone-900 pl-8">
              <div className="flex-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Important</p>
                <h2 className="mt-3 uppercase tracking-[0.04em] text-stone-900"
                  style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(22px, 2.5vw, 32px)" }}>
                  Ce résumé n'est pas le contrat.
                </h2>
                <p className="mt-3 leading-[1.85] text-stone-600 max-w-2xl"
                  style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(16px, 1.4vw, 18px)", fontWeight: 500 }}>
                  Ce qui est présenté ici est un aperçu des conditions principales. Le contrat de vente complet, signé par les deux parties, est le seul document ayant valeur légale. Il vous sera remis avant la conclusion de la transaction.
                </p>
              </div>
              <div className="shrink-0">
                <a href="/contrat-maison-des-caniches.pdf"
                  className="inline-flex items-center justify-center border-2 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4F1EB] transition-all duration-200"
                  style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "#4A6248", backgroundColor: "#4A6248" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#4A6248"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#4A6248"; e.currentTarget.style.color = "#F4F1EB"; }}>
                  Télécharger le contrat PDF
                </a>
              </div>
            </div>
          </Reveal>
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
                    La liste d'attente est ouverte.
                  </h2>
                  <p className="mt-7 leading-[1.9] text-stone-300" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(17px, 1.55vw, 19px)", fontWeight: 500 }}>
                    Des questions sur les conditions ? Écrivez-nous. On prend le temps de répondre à chaque demande sérieuse.
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  <Link href="/contact" className="inline-flex items-center justify-center whitespace-nowrap border-2 border-[#F4F1EB] bg-[#F4F1EB] px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-900 transition-all duration-200 hover:bg-transparent hover:text-[#F4F1EB]">
                    Soumettre une candidature
                  </Link>
                  <Link href="/nos-chiens" className="inline-flex items-center justify-center whitespace-nowrap border-2 border-stone-600 px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 transition-all duration-200 hover:border-stone-400 hover:text-white">
                    Nos chiens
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
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
