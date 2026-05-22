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
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
      }}
    >{children}</div>
  );
}

const pillars = [
  {
    number: "01",
    title: "La santé avant tout",
    text: "Avant de planifier une portée, les deux parents passent un bilan complet : OFA, CAER, bilan cardiaque et panel ADN. On ne raccourcit pas ce processus. Ce qu'on met dans le programme détermine ce que les familles reçoivent.",
  },
  {
    number: "02",
    title: "Le caractère, pas juste l'apparence",
    text: "Un caniche toy bien tempéré est curieux, confiant et facile à vivre. On sélectionne pour ça. La couleur et la taille adulte sont des considérations secondaires. Ce qui compte, c'est le chien que vous allez vivre au quotidien.",
  },
  {
    number: "03",
    title: "Élevés dans la maison",
    text: "Nos chiots grandissent dans l'environnement domestique dès le départ. Ils sont exposés aux bruits, aux textures, aux routines et aux personnes. Quand ils partent à 8 semaines, ils ont déjà une longueur d'avance.",
  },
  {
    number: "04",
    title: "Des familles choisies avec soin",
    text: "On ne place pas un chiot dans n'importe quelle maison. On lit chaque candidature, on échange avec les familles, et on fait des choix basés sur la compatibilité. Ce n'est pas une transaction : c'est un placement pour la vie du chien.",
  },
];

const facts = [
  { label: "Région", value: "Collines-de-l'Outaouais, QC" },
  { label: "Langues", value: "Français & Anglais" },
  { label: "Enregistrement", value: "Club Canin Canadien" },
  { label: "Élevage", value: "En maison, pas en chenil" },
];

export default function AProposPage() {
  const [menuOpen, setMenuOpen] = useState(false);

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
            <Link href="/en/about" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">EN</Link>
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

      {/* ── MANIFESTO HERO — full-bleed giant quote ──────────────────────── */}
      <section className="pt-[72px] bg-white border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          {/* Top label row */}
          <div className="flex items-center justify-between border-b border-stone-200 py-5" style={{ animation: "fadeUp 0.7s ease both" }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Enregistré CKC · Bilingue</p>
            <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>À propos</p>
          </div>

          {/* Pull-quote manifesto */}
          <div className="py-16 lg:py-24" style={{ animation: "fadeUp 0.85s 0.05s ease both" }}>
            <blockquote
              className="text-stone-900 leading-[1.05]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontWeight: 300,
                fontSize: "clamp(38px, 5.5vw, 80px)",
              }}>
              «&thinsp;Un bon élevage,<br />
              c'est une série de décisions<br />
              lentes prises pour les<br />
              <span style={{ WebkitTextStroke: "1px #78716c", color: "transparent" }}>bonnes raisons.&thinsp;»</span>
            </blockquote>
            <div className="mt-10 flex items-center gap-6">
              <div className="h-px flex-1 bg-stone-200 max-w-xs" />
              <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                Maison des Caniches des Collines
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRO — image + 3 paragraphs ─────────────────────────────────── */}
      <section className="bg-[#F4F1EB] border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:items-start">

            <Reveal>
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-stone-200" />
                <div className="relative overflow-hidden border-2 border-stone-300 bg-stone-200 aspect-[4/5]">
                  <Image src="/brand/collines.jpg" alt="Collines-de-l'Outaouais" fill className="object-cover" />
                  <div className="absolute bottom-4 left-4 right-4 border border-stone-200 bg-white/96 px-5 py-3.5 backdrop-blur-sm">
                    <p className="text-[9px] font-bold uppercase tracking-[0.38em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>La région</p>
                    <p className="mt-0.5" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 600, color: "#4A6248" }}>Collines-de-l'Outaouais, Québec</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500 mb-8" style={{ fontFamily: "var(--font-josefin-slab)" }}>Le programme</p>

                <h2 className="uppercase tracking-[-0.01em] text-stone-900 mb-8 leading-[0.95]"
                  style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "clamp(28px, 3vw, 42px)" }}>
                  Un élevage qui prend ça au sérieux.
                </h2>

                <div className="space-y-5">
                  {[
                    "Maison des Caniches des Collines n'est pas une opération industrielle. On élève un petit nombre de chiots par année, avec l'attention que ça mérite.",
                    "On se concentre sur une seule race. Le caniche toy est notre spécialité, et on n'a pas l'intention d'en changer. Cette profondeur nous permet de mieux comprendre la race, ses lignes et ce qui constitue un bon chien.",
                    "Chaque chiot quitte avec les papiers CKC, un premier vaccin, une vermifuge, une micropuce et un certificat vétérinaire. On ne bâcle pas la sortie.",
                  ].map((text, i) => (
                    <p key={i} className="leading-[1.9] text-stone-700"
                      style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(17px, 1.55vw, 19px)", fontWeight: 500 }}>
                      {text}
                    </p>
                  ))}
                </div>

                {/* Fact strip */}
                <div className="mt-10 grid grid-cols-2 gap-px bg-stone-200 border border-stone-200">
                  {facts.map(({ label, value }) => (
                    <div key={label} className="bg-white px-5 py-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>{label}</p>
                      <p className="mt-1" style={{ fontFamily: "var(--font-cormorant)", fontSize: "16px", fontWeight: 600, color: "#4A6248" }}>{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PILLARS — alternating full-width rows ─────────────────────────── */}
      <section className="bg-white border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16 pb-8 border-b border-stone-200">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Philosophie</p>
                <h2 className="mt-4 uppercase tracking-[0.04em] text-stone-900 leading-[0.95]"
                  style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(30px, 3.5vw, 48px)" }}>
                  Ce qu'on croit.
                </h2>
              </div>
              <p className="text-stone-400 max-w-xs" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "17px", fontWeight: 500 }}>
                Voilà les décisions qui guident chaque portée, chaque placement, chaque échange.
              </p>
            </div>
          </Reveal>

          <div className="space-y-0">
            {pillars.map((p, i) => (
              <Reveal key={p.number} delay={i * 80}>
                <div className={`grid gap-8 lg:grid-cols-[120px_1fr_1fr] lg:gap-14 py-10 border-b border-stone-100 ${i % 2 === 1 ? "" : ""}`}>
                  <div className="flex lg:flex-col lg:items-start items-center gap-4">
                    <span className="select-none" style={{ fontFamily: "var(--font-cormorant)", fontSize: "64px", fontWeight: 300, lineHeight: 1, color: "rgba(160, 98, 63, 0.55)" }}>{p.number}</span>
                  </div>
                  <h3 className="uppercase tracking-[0.05em] text-stone-900 self-center"
                    style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(18px, 2vw, 26px)" }}>
                    {p.title}
                  </h3>
                  <p className="leading-[1.9] text-stone-600 self-center"
                    style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(16px, 1.4vw, 18px)", fontWeight: 500 }}>
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── REGION + BILINGUAL — 2-up cards ──────────────────────────────── */}
      <section className="bg-[#F4F1EB] border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { eyebrow: "La région", title: "Les Collines-de-l'Outaouais.", body: "On est installés dans la MRC des Collines-de-l'Outaouais, dans la région de l'Outaouais au Québec. C'est une région tranquille, verte et peu dense, à deux pas de la frontière ontarienne. Nos chiens y grandissent bien." },
              { eyebrow: "Service bilingue", title: "En français et en anglais.", body: "On travaille en français et en anglais avec la même aisance. Contrats, échanges, suivi après l'adoption : tout est disponible dans les deux langues. Vous choisissez ce qui vous convient." },
              { eyebrow: "Enregistrement CKC", title: "Club Canin Canadien.", body: "Tous nos chiots sont enregistrés auprès du Club Canin Canadien (CKC). Les papiers sont fournis à chaque acheteur. Nos reproducteurs sont eux aussi enregistrés, et leurs bilans de santé sont disponibles sur demande." },
              { eyebrow: "Élevage maison", title: "Pas dans un chenil.", body: "Nos chiots naissent et grandissent à l'intérieur, dans l'environnement quotidien. Ils ne connaissent pas la vie en cage isolée. Quand on les remet à leurs nouvelles familles, ils sont déjà habitués à la maison." },
            ].map((card, i) => (
              <Reveal key={card.eyebrow} delay={i * 70}>
                <div className="bg-white border-2 border-stone-200 p-8 sm:p-10 h-full hover:border-stone-400 transition-colors duration-200">
                  <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>{card.eyebrow}</p>
                  <h3 className="mt-3 uppercase tracking-[0.04em] text-stone-900"
                    style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(18px, 2vw, 26px)" }}>
                    {card.title}
                  </h3>
                  <p className="mt-4 leading-[1.85] text-stone-600"
                    style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(16px, 1.4vw, 18px)", fontWeight: 500 }}>
                    {card.body}
                  </p>
                </div>
              </Reveal>
            ))}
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
                    La liste d'attente est ouverte.
                  </h2>
                  <p className="mt-7 leading-[1.9] text-stone-300" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(17px, 1.55vw, 19px)", fontWeight: 500 }}>
                    Soumettez votre candidature. On la lira et si ça correspond, on vous contactera.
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
