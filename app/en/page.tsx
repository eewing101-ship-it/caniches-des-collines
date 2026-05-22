"use client";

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

// ─── Data ────────────────────────────────────────────────────────────────────

const steps = [
  {
    number: "01",
    title: "Application",
    text: "Fill out the form. We read every submission carefully before getting back to you.",
  },
  {
    number: "02",
    title: "Our Response",
    text: "If it looks like a good fit, we'll get in touch to set up a call and get to know you a bit.",
  },
  {
    number: "03",
    title: "Deposit & Confirmation",
    text: "A $500 deposit holds your spot. We'll keep you updated as soon as a litter is confirmed.",
  },
  {
    number: "04",
    title: "Your Puppy",
    text: "Ready at 8 weeks minimum, with everything included: CKC papers, first vaccine, deworming, vet certificate.",
  },
];

const faqs = [
  {
    q: "What is the price of a puppy?",
    a: "Between $3,000 and $4,500 CAD depending on temperament and colour. The price includes CKC registration, first vaccine, deworming, microchip and a vet certificate.",
  },
  {
    q: "How does the selection process work?",
    a: "We read your application, evaluate the fit, and reach out if it's a match. The deposit comes after not before.",
  },
  {
    q: "Are the parents health tested?",
    a: "Yes. Both parents go through a full protocol before any breeding: OFA, CAER, cardiac evaluation and DNA panel. Results are available on request.",
  },
  {
    q: "Is a toy poodle a good fit for apartment living?",
    a: "Very much so. Under 10 lbs, non-shedding, hypoallergenic they adapt easily to most lifestyles and qualify as in-cabin companions on most flights.",
  },
  {
    q: "Do you offer service in French?",
    a: "Yes we're fully bilingual. Contracts, communications, follow-up: everything is available in both French and English.",
  },
];

// ─── Reveal hook ──────────────────────────────────────────────────────────────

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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePageEN() {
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
            <Image
              src="/brand/4.png"
              alt="Maison des Caniches des Collines"
              width={40}
              height={40}
              className="h-9 w-9 object-contain"
              priority
            />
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
            {["The Programme", "The Breed", "Process", "Contact"].map((item) => (
              <a key={item} href="#"
                className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-600 transition hover:text-stone-900"
              >
                {item}
              </a>
            ))}
            <Link href="/" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">
              FR
            </Link>
            <Link href="/en/contact"
              className="border-2 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.28em] transition duration-200 hover:text-[#F4F1EB]"
              style={{ borderColor: "#4A6248", color: "#4A6248" }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#4A6248"; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              Waitlist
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
            {["The Programme", "The Breed", "Process", "Contact"].map((item) => (
              <a key={item} href="#" className="block py-3 text-sm font-bold uppercase tracking-[0.28em] text-stone-700 hover:text-stone-900">
                {item}
              </a>
            ))}
            <Link href="/" className="block py-3 text-sm font-bold uppercase tracking-[0.28em] text-stone-400 hover:text-stone-700">
              Français
            </Link>
          </div>
        )}
      </header>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col border-b border-stone-300 pt-[64px]" style={{ animation: "fadeIn 2s ease both" }}>
        <div className="w-full pt-10">
          <p
            className="whitespace-nowrap text-center"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontSize: "calc(100vw / 64)",
              fontWeight: 500,
              color: "#57534e",
              letterSpacing: "0.02em",
              lineHeight: 1.2,
            }}
          >
            A family breeding programme in the Collines-de-l'Outaouais. Puppies from solid lines, raised in our home to be ready for yours.
          </p>
        </div>

        <div className="flex flex-1 items-center justify-center px-6">
          <div className="relative flex items-center justify-center">
            <Image
              src="/brand/4.png"
              alt=""
              aria-hidden
              width={1200}
              height={1200}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-auto w-[min(1120px,180vw)] max-w-none object-contain opacity-[0.07] select-none"
              priority
            />

            <div
              className="relative px-10 py-12 sm:px-16 sm:py-16"
              style={{
                border: "1px solid #4A6248",
                boxShadow: "0 0 0 1px rgba(74, 98, 72, 0.25)",
                backgroundColor: "rgba(244, 241, 235, 0.8)",
              }}
            >
              <h1
                className="text-center uppercase text-stone-900"
                style={{
                  fontFamily: "var(--font-syne)",
                  fontWeight: 700,
                  fontSize: "clamp(2.6rem, 5.6vw, 5.4rem)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.01em",
                }}
              >
                <span className="block">Small in size.</span>
                <span
                  className="block"
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 400,
                    fontSize: "0.78em",
                    letterSpacing: "0.18em",
                    color: "#4A6248",
                  }}
                >
                  Exceptional
                </span>
                <span className="block">in every way.</span>
              </h1>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="h-9 w-px bg-gradient-to-b from-stone-500 to-transparent" style={{ animation: "scrollPulse 2s ease-in-out infinite" }} />
        </div>
      </section>

      {/* ── LITTER BANNER ───────────────────────────────────────────────── */}
      <div className="overflow-hidden border-y-2 py-3.5" style={{ backgroundColor: "#2A332A", borderColor: "#4A5A48" }}>
        <div className="flex whitespace-nowrap" style={{ animation: "marquee 28s linear infinite" }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="flex items-center" style={{ fontFamily: "var(--font-josefin-slab)" }}>
              <span className="px-8 text-[11px] font-bold uppercase tracking-[0.45em] text-[#F4F1EB]">
                Next Litter Expected June 2026
              </span>
              <span className="px-2 text-xs" style={{ color: "#7C9A6E" }}>✦</span>
              <span className="px-8 text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400">
                Waitlist Now Open
              </span>
              <span className="px-2 text-xs" style={{ color: "#7C9A6E" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── INTRO ───────────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-stone-200" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-stone-300 shadow-sm">
                  <Image
                    src="/brand/collines.jpg"
                    alt="Collines-de-l'Outaouais"
                    width={800}
                    height={900}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5">
                <Body>
                  From day one, our puppies are in the middle of everything. People, noise, routine. By the time they go home, none of it is new to them.
                </Body>
                <Body>
                  We health test before every breeding: patellas, eyes, heart and DNA panel. We pick our dogs for temperament and structure, not just looks.
                </Body>
                <Body>
                  If you know what you're looking for in a dog, you'll know what you're looking at here.
                </Body>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── BREED ───────────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">

            <Reveal>
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-stone-200" />
                <div className="relative overflow-hidden rounded-2xl border-2 border-stone-300 shadow-md">
                  <Image
                    src="/brand/poodle%201.jpg"
                    alt="Toy poodle"
                    width={800}
                    height={800}
                    className="h-auto w-full object-cover"
                    style={{ aspectRatio: "1 / 1" }}
                  />
                  <div className="absolute bottom-4 right-4 rounded-xl border-2 border-stone-200 bg-white/96 px-5 py-3 shadow-lg backdrop-blur-sm">
                    <p className="text-[9px] font-bold uppercase tracking-[0.38em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                      Adult weight
                    </p>
                    <p className="mt-0.5 text-2xl" style={{ fontFamily: "var(--font-cormorant)", fontWeight: 600, color: "#4A6248" }}>
                      &lt; 10 lb
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                      In-cabin eligible
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <Eyebrow>The Breed</Eyebrow>
              <H2 className="mt-5 text-3xl sm:text-4xl">
                The toy poodle.<br />Underrated.<br />Always.
              </H2>
              <div className="mt-6 space-y-4">
                <Body>
                  Toy poodles are smart, affectionate and genuinely low-maintenance. They don't shed, they're hypoallergenic, and they weigh under 10 lbs. The intelligence catches most people off guard: these dogs figure things out fast.
                </Body>
                <Body>
                  It's not a delicate or high-maintenance breed. Well-raised, it's a solid, curious, and surprisingly easy dog to live with. People are usually caught off guard by that.
                </Body>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Non-shedding", "Hypoallergenic", "Under 10 lbs", "Highly intelligent", "In-cabin eligible"].map((tag) => (
                  <span key={tag}
                    className="rounded-full border-2 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em]"
                    style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "rgba(74, 98, 72, 0.35)", color: "#3F4F3D" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PROCESS ─────────────────────────────────────────────────────── */}
      <section id="process" className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">

            <Reveal>
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Process</Eyebrow>
                <H2 className="mt-5 text-3xl sm:text-4xl">
                  Simple.<br />Direct.
                </H2>
                <Body className="mt-6 max-w-xs">
                  We don't take everyone. If your application is a good fit, we'll let you know.
                </Body>
                <div className="mt-10">
                  <Link href="/en/contact"
                    className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-stone-700 transition hover:text-stone-900"
                  >
                    <span>Submit an Application</span>
                    <span className="h-px w-8 bg-stone-500 transition-all duration-300 group-hover:w-14 group-hover:bg-stone-900" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <div className="space-y-4">
              {steps.map((step, i) => (
                <Reveal key={step.number} delay={i * 80}>
                  <div
                    className="group grid gap-5 rounded-2xl border-2 border-stone-200 bg-[#F4F1EB] p-7 shadow-sm transition-all duration-300 hover:bg-white hover:shadow-md sm:grid-cols-[64px_1fr] sm:items-start"
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#4A6248"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = ""; }}
                  >
                    <div
                      className="text-5xl font-light transition-colors duration-300 select-none"
                      style={{ fontFamily: "var(--font-cormorant)", color: "rgba(160, 98, 63, 0.55)" }}
                    >
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold uppercase tracking-[0.1em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                        {step.title}
                      </h3>
                      <p className="mt-2 font-semibold text-stone-700 leading-[1.85]" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 500 }}>
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-4xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="mb-12 text-center">
              <Eyebrow>Frequently Asked Questions</Eyebrow>
              <H2 className="mt-5 text-3xl sm:text-4xl">What you want to know.</H2>
            </div>
          </Reveal>
          <AccordionSection />
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#2A332A" }}>
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div
              className="relative overflow-hidden rounded-[2rem] border px-8 py-16 sm:px-14 sm:py-20"
              style={{ backgroundColor: "#374537", borderColor: "#4A5A48" }}
            >
              <div aria-hidden className="pointer-events-none absolute -right-8 -bottom-8 select-none opacity-[0.06]">
                <Image src="/brand/4.png" alt="" width={380} height={380} className="h-auto w-72 object-contain" style={{ filter: "invert(1)" }} />
              </div>

              <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
                <div className="max-w-2xl">
                  <Eyebrow light>Next Litter June 2026</Eyebrow>
                  <h2
                    className="mt-5 text-4xl font-bold uppercase tracking-[0.05em] text-white sm:text-5xl lg:text-6xl"
                    style={{ fontFamily: "var(--font-josefin-slab)", lineHeight: 0.92 }}
                  >
                    The waitlist is open.
                  </h2>
                  <Body italic light className="mt-7">
                    Send in your application and we'll be in touch.
                  </Body>
                </div>

                <div className="flex flex-col gap-4">
                  <Link href="/en/contact"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-[#F4F1EB] bg-[#F4F1EB] px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-900 transition-all duration-200 hover:bg-transparent hover:text-[#F4F1EB]"
                  >
                    Submit an Application
                  </Link>
                  <Link href="/"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-stone-600 px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 transition-all duration-200 hover:border-stone-400 hover:text-white"
                  >
                    Version française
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
                « Small in size. Exceptional in every way. »
              </p>
            </div>
          </footer>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.25; }
          50%       { opacity: 0.7; }
        }
      `}</style>
    </main>
  );
}

// ─── Accordion ────────────────────────────────────────────────────────────────

function AccordionSection() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <Reveal key={i} delay={i * 50}>
          <div className="overflow-hidden rounded-2xl border-2 border-stone-200 bg-white transition-all duration-200 hover:border-stone-400">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between px-7 py-5 text-left"
            >
              <span className="pr-4 text-[13px] font-bold uppercase tracking-[0.08em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                {faq.q}
              </span>
              <span
                className="shrink-0 text-2xl font-light transition-transform duration-300"
                style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)", display: "inline-block", color: "#4A6248" }}
              >
                +
              </span>
            </button>
            <div style={{ maxHeight: open === i ? "300px" : "0px", overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)" }}>
              <div className="border-t-2 border-stone-200 px-7 py-5">
                <p className="font-semibold text-stone-700 leading-[1.85]" style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px", fontWeight: 500 }}>
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}