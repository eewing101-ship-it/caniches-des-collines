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

const terms = [
  {
    number: "01",
    title: "2-Year Genetic Health Guarantee",
    text: "Every puppy is guaranteed against serious hereditary genetic conditions for 24 months from the date of birth. If a covered condition is diagnosed by a licensed veterinarian, we will offer a replacement or partial refund per the terms of the contract.",
  },
  {
    number: "02",
    title: "Vet Exam Within 15 Days",
    text: "The buyer must have the puppy examined by a licensed veterinarian of their choice within 15 days of taking possession. If any pre-existing health concern is identified, we must be informed immediately. Conditions not flagged within this window are not covered under the guarantee.",
  },
  {
    number: "03",
    title: "No Spay or Neuter Before 14 Months",
    text: "We ask all buyers to wait until the puppy is at least 14 months old before proceeding with spay or neuter surgery. Early desexing can interfere with hormonal development and long-term bone health in toy breeds.",
  },
  {
    number: "04",
    title: "$500 Non-Refundable Deposit",
    text: "A deposit of $500 CAD is required to hold your place on the waitlist. This deposit is non-refundable if you cancel your application. It is applied in full toward the purchase price at the time of the transaction.",
  },
  {
    number: "05",
    title: "Puppy Must Always Return to Us",
    text: "If you are ever unable to care for the dog, for any reason, the puppy must be returned to us. Under no circumstances may one of our dogs be surrendered to a shelter or rehomed to a third party without our written consent. This is a non-negotiable condition of every sale.",
  },
  {
    number: "06",
    title: "Pet Quality Only",
    text: "All puppies are sold as companions, not for breeding or show. Adult size and final coat colour are not guaranteed, as both vary with individual development. We breed for health and temperament, not a specific look.",
  },
  {
    number: "07",
    title: "One Vaccine Per Vet Visit",
    text: "We recommend that buyers request no more than one vaccine per visit. This reduces immune stress and makes it easier to identify the source of any reaction should one occur.",
  },
];

export default function GuaranteePage() {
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
            <Link href="/garantie" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">FR</Link>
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
            <Eyebrow>Quebec AWSA · CKC Standards</Eyebrow>
            <h2
              className="mt-5 text-4xl sm:text-5xl lg:text-6xl uppercase text-stone-900"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 0.98 }}
            >
              Health guarantee<br />
              <span style={{ WebkitTextStroke: "2px #78716c", color: "transparent" }}>and purchase terms.</span>
            </h2>
            <Body italic className="mt-6 max-w-xl">
              We believe in transparency. Here is a plain-language summary of the key terms that apply to every puppy sale. The full contract is available as a PDF.
            </Body>
            <div className="mt-8">
              <a href="/contract-maison-des-caniches.pdf"
                className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-stone-700 transition hover:text-stone-900">
                <span>Download Full Contract (PDF)</span>
                <span className="h-px w-8 bg-stone-500 transition-all duration-300 group-hover:w-14 group-hover:bg-stone-900" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TERMS ───────────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">

            <Reveal>
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Terms</Eyebrow>
                <H2 className="mt-5 text-3xl sm:text-4xl">Clear.<br />Honest.</H2>
                <Body className="mt-6 max-w-xs">
                  These terms apply to every sale. They protect the puppy just as much as they protect you.
                </Body>
                <div className="mt-8 rounded-xl border border-stone-200 bg-white p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Legal Framework</p>
                  <p className="mt-2 leading-snug text-stone-700" style={{ fontFamily: "var(--font-cormorant)", fontSize: "16px", fontWeight: 500 }}>
                    Our contract complies with Quebec's Animal Welfare and Safety Act (AWSA) and the breeding standards of the Canadian Kennel Club (CKC).
                  </p>
                </div>
                <div className="mt-6">
                  <a href="/contract-maison-des-caniches.pdf"
                    className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-stone-700 transition hover:text-stone-900">
                    <span>Read the full contract</span>
                    <span className="h-px w-8 bg-stone-500 transition-all duration-300 group-hover:w-14 group-hover:bg-stone-900" />
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="space-y-4">
              {terms.map((term, i) => (
                <Reveal key={term.number} delay={i * 70}>
                  <div className="group grid gap-5 rounded-2xl border-2 border-stone-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-stone-500 hover:shadow-md sm:grid-cols-[64px_1fr] sm:items-start">
                    <div className="text-5xl font-light transition-colors duration-300 select-none"
                      style={{ fontFamily: "var(--font-cormorant)", color: "rgba(160, 98, 63, 0.55)" }}>
                      {term.number}
                    </div>
                    <div>
                      <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                        {term.title}
                      </h3>
                      <p className="mt-3 leading-[1.85] text-stone-700" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 500 }}>
                        {term.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER ──────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:px-12">
          <Reveal>
            <div className="rounded-2xl border-2 border-stone-200 bg-[#F4F1EB] p-8 sm:p-10">
              <Eyebrow>Important</Eyebrow>
              <H2 className="mt-4 text-2xl">This summary is not the contract.</H2>
              <Body className="mt-4">
                What you see here is an overview of the key conditions. The full purchase contract, signed by both parties, is the only document with legal standing. It will be provided to you before any transaction is finalized.
              </Body>
              <div className="mt-6">
                <a href="/contract-maison-des-caniches.pdf"
                  className="inline-flex items-center justify-center border-2 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4F1EB] transition-all duration-200"
                  style={{ borderColor: "#4A6248", backgroundColor: "#4A6248" }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#4A6248"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#4A6248"; e.currentTarget.style.color = "#F4F1EB"; }}>
                  Download Contract PDF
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
                  <Eyebrow light>Next Litter June 2026</Eyebrow>
                  <h2 className="mt-5 text-4xl font-bold uppercase tracking-[0.05em] text-white sm:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-josefin-slab)", lineHeight: 0.92 }}>
                    The waitlist is open.
                  </h2>
                  <Body italic light className="mt-7">
                    Questions about the terms? Reach out. We take the time to respond to every serious inquiry.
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
