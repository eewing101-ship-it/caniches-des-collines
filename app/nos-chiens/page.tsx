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
      { threshold: 0.06 }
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
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
      }}
    >{children}</div>
  );
}

const dogs = [
  {
    name: "Nom du chien",
    role: "Reproductrice",
    dob: "À venir",
    reg: "CKC · À venir",
    color: "À confirmer",
    clearances: ["OFA Rotules", "CAER", "Bilan cardiaque", "Panel ADN"],
  },
  {
    name: "Nom du chien",
    role: "Reproducteur",
    dob: "À venir",
    reg: "CKC · À venir",
    color: "À confirmer",
    clearances: ["OFA Rotules", "CAER", "Bilan cardiaque", "Panel ADN"],
  },
];

const healthItems = [
  { label: "OFA Rotules", desc: "Évaluation orthopédique des genoux" },
  { label: "CAER", desc: "Examen ophtalmologique annuel" },
  { label: "Bilan cardiaque", desc: "Auscultation par un vétérinaire" },
  { label: "Panel ADN", desc: "Dépistage génétique complet" },
];

export default function NosChiensPage() {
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
            <Link href="/en/our-dogs" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">EN</Link>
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

      {/* ── CINEMATIC HERO ──────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] pt-[72px] flex flex-col justify-end overflow-hidden" style={{ backgroundColor: "#2A332A" }}>
        {/* Giant watermark number */}
        <div className="pointer-events-none absolute -right-8 top-16 select-none"
          style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(260px, 30vw, 420px)", fontWeight: 300, color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.06)", lineHeight: 1 }}>
          II
        </div>
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px)",
        }} />

        <div className="relative mx-auto max-w-7xl w-full px-6 pb-16 sm:px-10 lg:px-12" style={{ animation: "fadeUp 0.9s ease both" }}>
          <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400 mb-6" style={{ fontFamily: "var(--font-josefin-slab)" }}>
            Enregistrés CKC · Collines-de-l'Outaouais
          </p>
          <h1 className="text-white uppercase leading-[0.9]"
            style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "clamp(52px, 8vw, 120px)", letterSpacing: "-0.01em" }}>
            Nos<br />
            <span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.35)", color: "transparent" }}>reproducteurs.</span>
          </h1>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 border-t pt-8" style={{ borderColor: "#4A5A48" }}>
            <p className="max-w-lg leading-[1.85] text-stone-300"
              style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(17px, 1.5vw, 20px)", fontWeight: 500 }}>
              Chaque chien dans notre programme a été choisi pour sa santé, son caractère et sa structure. Tous passent un bilan complet avant toute reproduction.
            </p>
            <div className="flex items-center gap-6 shrink-0">
              <div className="text-center">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Portées</p>
                <p className="mt-1 text-white" style={{ fontFamily: "var(--font-cormorant)", fontSize: "38px", fontWeight: 300 }}>2026</p>
              </div>
              <div className="w-px h-12" style={{ backgroundColor: "#4A5A48" }} />
              <div className="text-center">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Bilans</p>
                <p className="mt-1 text-white" style={{ fontFamily: "var(--font-cormorant)", fontSize: "38px", fontWeight: 300 }}>4</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DOG PROFILES — full-width alternating ────────────────────────── */}
      <section className="bg-[#F4F1EB]">
        {dogs.map((dog, i) => (
          <div key={i} className={`border-b border-stone-300 ${i % 2 === 0 ? "bg-[#F4F1EB]" : "bg-white"}`}>
            <div className="mx-auto max-w-7xl px-6 py-0 sm:px-10 lg:px-12">
              <Reveal>
                <div className={`grid lg:grid-cols-2 ${i % 2 === 1 ? "lg:direction-rtl" : ""}`}>

                  {/* Photo block */}
                  <div className={`relative min-h-[420px] lg:min-h-[560px] bg-stone-200 flex items-center justify-center ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <Image src="/brand/4.png" alt={dog.name} width={100} height={100} className="h-16 w-16 object-contain opacity-10" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Photo à venir</p>
                    </div>
                    {/* Large index number */}
                    <div className="absolute bottom-0 left-0 p-6"
                      style={{ fontFamily: "var(--font-cormorant)", fontSize: "96px", fontWeight: 300, color: "transparent", WebkitTextStroke: "1px rgba(120,113,108,0.2)", lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>

                  {/* Info block */}
                  <div className={`flex flex-col justify-center px-8 py-14 lg:px-14 lg:py-16 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>{dog.role}</p>
                    <h2 className="mt-2 uppercase tracking-[0.06em] text-stone-900"
                      style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(36px, 4vw, 56px)", lineHeight: 0.95 }}>
                      {dog.name}
                    </h2>

                    <div className="mt-8 grid grid-cols-2 gap-px bg-stone-200 border border-stone-200 rounded-xl overflow-hidden">
                      {[
                        { k: "Né(e) le", v: dog.dob },
                        { k: "Couleur", v: dog.color },
                        { k: "Enregistrement", v: dog.reg },
                        { k: "Statut", v: "Actif" },
                      ].map(({ k, v }) => (
                        <div key={k} className="bg-white px-5 py-4">
                          <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>{k}</p>
                          <p className="mt-1" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 600, color: "#4A6248" }}>{v}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8">
                      <p className="text-[9px] font-bold uppercase tracking-[0.38em] text-stone-400 mb-3" style={{ fontFamily: "var(--font-josefin-slab)" }}>Bilans de santé</p>
                      <div className="flex flex-wrap gap-2">
                        {dog.clearances.map((c) => (
                          <span key={c} className="border bg-[#F4F1EB] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]" style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "rgba(74, 98, 72, 0.35)", color: "#3F4F3D" }}>
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </section>

      {/* ── HEALTH PROTOCOL — horizontal strip ──────────────────────────── */}
      <section className="bg-white border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
              <div className="shrink-0 lg:w-64">
                <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Protocole santé</p>
                <h2 className="mt-4 uppercase tracking-[0.04em] text-stone-900 leading-[0.95]"
                  style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(28px, 3vw, 40px)" }}>
                  Bilan complet. Toujours.
                </h2>
              </div>
              <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200 border border-stone-200">
                {healthItems.map((item, i) => (
                  <Reveal key={item.label} delay={i * 70}>
                    <div className="bg-[#F4F1EB] p-6 h-full">
                      <p className="text-[28px] font-light select-none" style={{ fontFamily: "var(--font-cormorant)", lineHeight: 1, color: "rgba(160, 98, 63, 0.55)" }}>
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>{item.label}</p>
                      <p className="mt-2 leading-snug text-stone-500" style={{ fontFamily: "var(--font-cormorant)", fontSize: "15px", fontWeight: 500 }}>{item.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PAST LITTERS — minimal empty state ──────────────────────────── */}
      <section className="bg-[#F4F1EB] border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Historique</p>
                <h2 className="mt-3 uppercase tracking-[0.04em] text-stone-900"
                  style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(26px, 3vw, 38px)" }}>
                  Portées passées.
                </h2>
              </div>
            </div>
            <div className="border-2 border-dashed border-stone-300 px-10 py-14 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                Programme en démarrage — aucune portée passée pour le moment
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── NEXT LITTER CTA ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#2A332A" }}>
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border px-8 py-16 sm:px-14 sm:py-20" style={{ backgroundColor: "#374537", borderColor: "#4A5A48" }}>
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-8 select-none opacity-[0.06]">
                <Image src="/brand/4.png" alt="" width={380} height={380} className="h-auto w-72 object-contain" style={{ filter: "invert(1)" }} />
              </div>
              <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Prochaine portée</p>
                  <h2 className="mt-5 text-4xl font-bold uppercase tracking-[0.05em] text-white sm:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-josefin-slab)", lineHeight: 0.92 }}>
                    Juin 2026.
                  </h2>
                  <p className="mt-7 leading-[1.9] text-stone-300" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "clamp(17px, 1.55vw, 19px)", fontWeight: 500 }}>
                    La liste d'attente est ouverte. Soumettez votre candidature et on prendra le temps de lire votre demande.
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
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
