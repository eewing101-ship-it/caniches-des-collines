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

// ─── Reveal ───────────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Primitives ───────────────────────────────────────────────────────────────

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`text-[11px] font-bold uppercase tracking-[0.45em] ${light ? "text-stone-400" : "text-stone-500"}`}
      style={{ fontFamily: "var(--font-josefin-slab)" }}
    >
      {children}
    </p>
  );
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2
      className={`uppercase tracking-[0.05em] text-stone-900 ${className}`}
      style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700 }}
    >
      {children}
    </h2>
  );
}

function Body({ children, className = "", italic = false, light = false }: {
  children: React.ReactNode;
  className?: string;
  italic?: boolean;
  light?: boolean;
}) {
  return (
    <p
      className={`leading-[1.9] ${light ? "text-stone-300" : "text-stone-700"} ${className}`}
      style={{
        fontFamily: "var(--font-cormorant)",
        fontStyle: italic ? "italic" : "normal",
        fontSize: "clamp(17px, 1.55vw, 19px)",
        fontWeight: 500,
      }}
    >
      {children}
    </p>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const dogs = [
  {
    name: "Dog Name",
    role: "Dam",
    dob: "Coming soon",
    reg: "CKC · Coming soon",
    color: "TBD",
    clearances: ["OFA Patellas", "CAER", "Cardiac Eval", "DNA Panel"],
    placeholder: true,
  },
  {
    name: "Dog Name",
    role: "Sire",
    dob: "Coming soon",
    reg: "CKC · Coming soon",
    color: "TBD",
    clearances: ["OFA Patellas", "CAER", "Cardiac Eval", "DNA Panel"],
    placeholder: true,
  },
];

// ─── Dog Card ─────────────────────────────────────────────────────────────────

function DogCard({ dog, index }: { dog: typeof dogs[0]; index: number }) {
  return (
    <Reveal delay={index * 100}>
      <div className="group overflow-hidden rounded-2xl border-2 border-stone-200 bg-white shadow-sm transition-all duration-300 hover:border-stone-400 hover:shadow-md">
        <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE6DC]">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <Image src="/brand/4.png" alt={dog.name} width={120} height={120} className="h-20 w-20 object-contain opacity-20" />
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>
              Photo coming soon
            </p>
          </div>
        </div>

        <div className="p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.38em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                {dog.role}
              </span>
              <h3 className="mt-1 text-xl font-bold uppercase tracking-[0.08em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                {dog.name}
              </h3>
            </div>
            <span className="mt-1 shrink-0 rounded-full border border-stone-200 bg-[#F4F1EB] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-josefin-slab)", color: "#4A6248" }}>
              {dog.color}
            </span>
          </div>

          <div className="mt-5 space-y-2 border-t border-stone-100 pt-5">
            <div className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-[10px] font-bold uppercase tracking-[0.28em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Born</span>
              <span className="font-semibold text-stone-700" style={{ fontFamily: "var(--font-cormorant)", fontSize: "16px" }}>{dog.dob}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-[10px] font-bold uppercase tracking-[0.28em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Reg.</span>
              <span className="font-semibold text-stone-700" style={{ fontFamily: "var(--font-cormorant)", fontSize: "16px" }}>{dog.reg}</span>
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.32em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>
              Health Clearances
            </p>
            <div className="flex flex-wrap gap-1.5">
              {dog.clearances.map((c) => (
                <span key={c} className="rounded-full border bg-[#F4F1EB] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "rgba(74, 98, 72, 0.35)", color: "#3F4F3D" }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function OurDogsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main
      className={`${josefinSlab.variable} ${cormorant.variable} ${syne.variable} min-h-screen bg-[#F4F1EB] text-stone-900 overflow-x-hidden`}
      style={{ fontFamily: "var(--font-josefin-slab)" }}
    >
      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-stone-300 bg-[#F4F1EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-10 lg:px-12">
          <Link href="/en" className="flex items-center gap-3">
            <Image src="/brand/4.png" alt="Maison des Caniches des Collines" width={40} height={40} className="h-9 w-9 object-contain" priority />
            <div className="hidden sm:block leading-tight">
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                Collines-de-l'Outaouais
              </p>
              <p className="mt-0.5 text-[13px] font-bold uppercase tracking-[0.16em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                Caniches des Collines
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {[
              { label: "Our Dogs", href: "/en/our-dogs" },
              { label: "Guarantee", href: "/en/guarantee" },
              { label: "About", href: "/en/about" },
              { label: "Contact", href: "/en/contact" },
            ].map((item) => (
              <Link key={item.label} href={item.href}
                className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-600 transition hover:text-stone-900"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/nos-chiens" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">
              FR
            </Link>
            <Link href="/en/contact" className="border-2 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.28em] transition duration-200 hover:text-[#F4F1EB]"
              style={{ borderColor: "#4A6248", color: "#4A6248" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#4A6248"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              Join Waitlist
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
              { label: "Our Dogs", href: "/en/our-dogs" },
              { label: "Guarantee", href: "/en/guarantee" },
              { label: "About", href: "/en/about" },
              { label: "Contact", href: "/en/contact" },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="block py-3 text-sm font-bold uppercase tracking-[0.28em] text-stone-700 hover:text-stone-900">
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* ── PAGE HEADER ─────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white pt-[72px]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <div style={{ animation: "fadeUp 0.85s ease both" }}>
            <Eyebrow>CKC Registered · Collines-de-l'Outaouais</Eyebrow>
            <h1
              className="mt-5 text-4xl sm:text-5xl lg:text-6xl uppercase text-stone-900"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700, letterSpacing: "-0.01em" }}
            >
              Our breeding<br />
              <span style={{ WebkitTextStroke: "2px #78716c", color: "transparent" }}>dogs.</span>
            </h1>
            <Body italic className="mt-6 max-w-xl">
              Every dog in our programme was selected for health, temperament, and structure. All undergo a full health evaluation before any breeding takes place.
            </Body>
          </div>
        </div>
      </section>

      {/* ── DOGS GRID ───────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="mb-14">
              <Eyebrow>The Programme</Eyebrow>
              <H2 className="mt-5 text-3xl sm:text-4xl">The parents.</H2>
              <Body className="mt-4 max-w-lg">
                Our breeding dogs are health tested to a complete protocol. Results are available on request.
              </Body>
            </div>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {dogs.map((dog, i) => (
              <DogCard key={i} dog={dog} index={i} />
            ))}
          </div>

          {/* Health protocol banner */}
          <Reveal>
            <div className="mt-14 overflow-hidden rounded-2xl border-2 border-stone-200 bg-white p-8 sm:p-10">
              <Eyebrow>Health Protocol</Eyebrow>
              <H2 className="mt-4 text-2xl sm:text-3xl">Full evaluation before every breeding.</H2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "OFA Patellas", desc: "Orthopedic knee evaluation" },
                  { label: "CAER", desc: "Annual ophthalmology exam" },
                  { label: "Cardiac Eval", desc: "Auscultation by a veterinarian" },
                  { label: "DNA Panel", desc: "Full genetic health screening" },
                ].map((item, i) => (
                  <Reveal key={item.label} delay={i * 80}>
                    <div className="rounded-xl border border-stone-200 bg-[#F4F1EB] p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                        {item.label}
                      </p>
                      <p className="mt-2 leading-snug text-stone-600" style={{ fontFamily: "var(--font-cormorant)", fontSize: "16px", fontWeight: 500 }}>
                        {item.desc}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PAST LITTERS ────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <Eyebrow>History</Eyebrow>
            <H2 className="mt-5 text-3xl sm:text-4xl">Past litters.</H2>
            <Body className="mt-4 max-w-lg">
              Information about previous litters will be shared here over time.
            </Body>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 overflow-hidden rounded-2xl border-2 border-dashed border-stone-300 bg-[#F4F1EB] px-10 py-16 text-center">
              <Image src="/brand/4.png" alt="" width={60} height={60} className="mx-auto mb-5 h-12 w-12 object-contain opacity-20" />
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                No past litters yet
              </p>
              <Body italic className="mt-3 text-stone-400">
                Our programme is just getting started. Future litters will be documented here.
              </Body>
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
                  <Eyebrow light>Next Litter</Eyebrow>
                  <h2
                    className="mt-5 text-4xl font-bold uppercase tracking-[0.05em] text-white sm:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-josefin-slab)", lineHeight: 0.92 }}
                  >
                    June 2026.
                  </h2>
                  <Body italic light className="mt-7">
                    The waitlist for our next litter is open. Submit your application and we'll take the time to read it properly.
                  </Body>
                </div>

                <div className="flex flex-col gap-4">
                  <Link href="/en/contact"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-[#F4F1EB] bg-[#F4F1EB] px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-900 transition-all duration-200 hover:bg-transparent hover:text-[#F4F1EB]"
                  >
                    Apply Now
                  </Link>
                  <Link href="/en/guarantee"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-stone-600 px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 transition-all duration-200 hover:border-stone-400 hover:text-white"
                  >
                    Our Guarantee
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <footer className="mt-14 border-t pt-10" style={{ borderColor: "#4A5A48" }}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Image src="/brand/4.png" alt="" width={24} height={24} className="h-5 w-5 object-contain opacity-30" style={{ filter: "invert(1)" }} />
                <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                  Maison des Caniches des Collines
                </p>
              </div>
              <p className="font-semibold text-stone-600" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "15px", fontWeight: 500 }}>
                "Small in size. Exceptional in every way."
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
