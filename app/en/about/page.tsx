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
      { threshold: 0.08 }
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

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-[11px] font-bold uppercase tracking-[0.45em] ${light ? "text-stone-400" : "text-stone-500"}`}
      style={{ fontFamily: "var(--font-josefin-slab)" }}>{children}</p>
  );
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`uppercase tracking-[0.05em] text-stone-900 ${className}`}
      style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700 }}>{children}</h2>
  );
}

function Body({ children, className = "", italic = false, light = false }: {
  children: React.ReactNode; className?: string; italic?: boolean; light?: boolean;
}) {
  return (
    <p className={`leading-[1.9] ${light ? "text-stone-300" : "text-stone-700"} ${className}`}
      style={{ fontFamily: "var(--font-cormorant)", fontStyle: italic ? "italic" : "normal", fontSize: "clamp(17px, 1.55vw, 19px)", fontWeight: 500 }}>
      {children}
    </p>
  );
}

const pillars = [
  {
    number: "01",
    title: "Health First",
    text: "Before any litter is planned, both parents go through a complete health evaluation: OFA, CAER, cardiac assessment and full DNA panel. We don't shortcut this. What goes into the programme is what families receive.",
  },
  {
    number: "02",
    title: "Temperament Over Appearance",
    text: "A well-bred toy poodle is curious, confident and easy to live with. That's what we breed for. Colour and adult size are secondary. What matters is the dog you'll spend every day with.",
  },
  {
    number: "03",
    title: "Home-Raised From Day One",
    text: "Our puppies grow up inside the home, not in a separate kennel space. They're exposed to sounds, textures, routines and people from birth. By the time they leave at eight weeks, they already have a head start.",
  },
  {
    number: "04",
    title: "Carefully Chosen Families",
    text: "We don't place puppies with just anyone. We read every application, we talk to families, and we make decisions based on compatibility. This isn't a transaction. It's a placement for the lifetime of the dog.",
  },
];

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className={`${josefinSlab.variable} ${cormorant.variable} ${syne.variable} min-h-screen bg-[#F4F1EB] text-stone-900 overflow-x-hidden`}
      style={{ fontFamily: "var(--font-josefin-slab)" }}>

      <header className="fixed top-0 left-0 right-0 z-40 border-b border-stone-300 bg-[#F4F1EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 sm:px-10 lg:px-12">
          <Link href="/en" className="flex items-center gap-3">
            <Image src="/brand/4.png" alt="Maison des Caniches des Collines" width={40} height={40} className="h-9 w-9 object-contain" priority />
            <div className="hidden sm:block leading-tight">
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Collines-de-l'Outaouais</p>
              <p className="mt-0.5 text-[13px] font-bold uppercase tracking-[0.16em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>Caniches des Collines</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {[
              { label: "Our Dogs", href: "/en/our-dogs" },
              { label: "Guarantee", href: "/en/guarantee" },
              { label: "About", href: "/en/about" },
              { label: "Contact", href: "/en/contact" },
            ].map((item) => (
              <Link key={item.label} href={item.href} className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-600 transition hover:text-stone-900">{item.label}</Link>
            ))}
            <Link href="/a-propos" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">FR</Link>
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
              <Link key={item.label} href={item.href} className="block py-3 text-sm font-bold uppercase tracking-[0.28em] text-stone-700 hover:text-stone-900">{item.label}</Link>
            ))}
          </div>
        )}
      </header>

      {/* ── PAGE HEADER ─────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white pt-[72px]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <div style={{ animation: "fadeUp 0.85s ease both" }}>
            <Eyebrow>CKC Registered · Bilingual</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[-0.01em] text-stone-900"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700 }}>
              What we do.<br />
              <span style={{ WebkitTextStroke: "2px #78716c", color: "transparent" }}>Why we do it.</span>
            </h2>
            <Body italic className="mt-6 max-w-xl">
              Maison des Caniches des Collines is a toy poodle breeding programme based in the Collines-de-l'Outaouais region of Quebec. What you read here is exactly what we are.
            </Body>
          </div>
        </div>
      </section>

      {/* ── INTRO SECTION ───────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start">

            <Reveal>
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-stone-200" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-stone-300 bg-[#EAE6DC] shadow-sm">
                  <Image
                    src="/brand/collines.jpg"
                    alt="Collines-de-l'Outaouais"
                    width={800}
                    height={700}
                    className="h-auto w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-stone-200 bg-white/96 px-5 py-3.5 shadow-lg backdrop-blur-sm">
                    <p className="text-[9px] font-bold uppercase tracking-[0.38em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>The Region</p>
                    <p className="mt-0.5 text-base" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600, color: "#4A6248" }}>
                      Collines-de-l'Outaouais, Quebec
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="space-y-6">
                <Eyebrow>The Programme</Eyebrow>
                <H2 className="text-3xl sm:text-4xl">A breeding programme that takes it seriously.</H2>
                <Body>
                  Maison des Caniches des Collines is not a large-scale operation. We raise a small number of puppies each year, with the care and attention that requires.
                </Body>
                <Body>
                  We focus on one breed. The toy poodle is our speciality, and we have no intention of changing that. This focus lets us understand the breed, its lines, and what makes a genuinely good dog.
                </Body>
                <Body>
                  Every puppy leaves with CKC registration papers, a first vaccine, deworming treatment, a microchip and a veterinary certificate. We don't rush the exit.
                </Body>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PILLARS ─────────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">

            <Reveal>
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Philosophy</Eyebrow>
                <H2 className="mt-5 text-3xl sm:text-4xl">What we<br />believe.</H2>
                <Body className="mt-6 max-w-xs">
                  A good breeding programme is a series of slow decisions made for the right reasons. Here are ours.
                </Body>
              </div>
            </Reveal>

            <div className="space-y-4">
              {pillars.map((p, i) => (
                <Reveal key={p.number} delay={i * 80}>
                  <div className="group grid gap-5 rounded-2xl border-2 border-stone-200 bg-[#F4F1EB] p-7 shadow-sm transition-all duration-300 hover:border-stone-500 hover:bg-white hover:shadow-md sm:grid-cols-[64px_1fr] sm:items-start">
                    <div className="text-5xl font-light transition-colors duration-300 group-hover:text-stone-500 select-none"
                      style={{ fontFamily: "var(--font-cormorant)", color: "rgba(160, 98, 63, 0.55)" }}>
                      {p.number}
                    </div>
                    <div>
                      <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                        {p.title}
                      </h3>
                      <p className="mt-3 leading-[1.85] text-stone-700" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 500 }}>
                        {p.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── INFO CARDS ──────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-8 sm:grid-cols-2">

            <Reveal>
              <div className="rounded-2xl border-2 border-stone-200 bg-white p-8 sm:p-10">
                <Eyebrow>The Region</Eyebrow>
                <H2 className="mt-4 text-2xl sm:text-3xl">Collines-de-l'Outaouais.</H2>
                <Body className="mt-5">
                  We're based in the MRC des Collines-de-l'Outaouais, in the Outaouais region of Quebec. It's quiet, green, and lightly populated, just a short distance from the Ontario border. Our dogs grow up well here.
                </Body>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-2xl border-2 border-stone-200 bg-white p-8 sm:p-10">
                <Eyebrow>Bilingual Service</Eyebrow>
                <H2 className="mt-4 text-2xl sm:text-3xl">French and English.</H2>
                <Body className="mt-5">
                  We work equally comfortably in French and English. Contracts, conversations, and follow-up after adoption are all available in both languages. You choose what works for you.
                </Body>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div className="rounded-2xl border-2 border-stone-200 bg-white p-8 sm:p-10">
                <Eyebrow>CKC Registration</Eyebrow>
                <H2 className="mt-4 text-2xl sm:text-3xl">Canadian Kennel Club.</H2>
                <Body className="mt-5">
                  Every puppy is registered with the Canadian Kennel Club (CKC). Papers are provided to every buyer. Our breeding dogs are also registered, and their health results are available on request.
                </Body>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="rounded-2xl border-2 border-stone-200 bg-white p-8 sm:p-10">
                <Eyebrow>Home-Raised</Eyebrow>
                <H2 className="mt-4 text-2xl sm:text-3xl">Not in a kennel.</H2>
                <Body className="mt-5">
                  Our puppies are born and raised inside the home, in a real domestic environment. They don't know isolated kennel life. By the time they reach their new families, they're already comfortable with what home feels like.
                </Body>
              </div>
            </Reveal>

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
                  <Eyebrow light>Next Litter June 2026</Eyebrow>
                  <h2 className="mt-5 text-4xl font-bold uppercase tracking-[0.05em] text-white sm:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-josefin-slab)", lineHeight: 0.92 }}>
                    The waitlist is open.
                  </h2>
                  <Body italic light className="mt-7">
                    Submit your application. We'll read it, and if it's a good fit, we'll be in touch.
                  </Body>
                </div>
                <div className="flex flex-col gap-4">
                  <Link href="/en/contact"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-[#F4F1EB] bg-[#F4F1EB] px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-900 transition-all duration-200 hover:bg-transparent hover:text-[#F4F1EB]">
                    Apply Now
                  </Link>
                  <Link href="/en/our-dogs"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-stone-600 px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 transition-all duration-200 hover:border-stone-400 hover:text-white">
                    Our Dogs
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
