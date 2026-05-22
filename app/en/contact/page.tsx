"use client";

import React from "react";

import Image from "next/image";
import Link from "next/link";
import { Josefin_Slab, Cormorant_Garamond, Syne } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { Forminit } from "forminit";

const FORM_ID = "vrz4oetnn91";
const forminit = new Forminit({ proxyUrl: "/api/forminit" });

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

const labelClass = "block text-[10px] font-bold uppercase tracking-[0.32em] text-stone-500 mb-2";
const inputClass = "w-full rounded-lg border-2 border-stone-200 bg-white px-4 py-3 text-stone-900 placeholder-stone-400 transition-colors focus:border-stone-500 focus:outline-none";
const selectClass = `${inputClass} cursor-pointer`;
const textareaClass = `${inputClass} resize-none`;

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelClass} style={{ fontFamily: "var(--font-josefin-slab)" }}>{label}</label>
      {children}
    </div>
  );
}

function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const formData = new FormData(e.currentTarget);
    const { error } = await forminit.submit(FORM_ID, formData);
    if (error) {
      setStatus("error");
      setErrorMsg(error.message);
      return;
    }
    setStatus("success");
    e.currentTarget.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border-2 border-stone-200 bg-white px-8 py-14 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-stone-200 bg-[#F4F1EB]">
          <span className="text-2xl">✓</span>
        </div>
        <Eyebrow>Received</Eyebrow>
        <H2 className="mt-4 text-2xl sm:text-3xl">Thank you for your application.</H2>
        <Body italic className="mt-4 max-w-md mx-auto">
          We take the time to read every application carefully. If your profile is a good match, we'll reach out by email or phone in the coming days.
        </Body>
        <button
          onClick={() => setStatus("idle")}
          className="mt-8 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-500 underline underline-offset-4 hover:text-stone-800"
          style={{ fontFamily: "var(--font-josefin-slab)" }}
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name">
          <input required name="fi-sender-fullName"
            type="text" placeholder="Your name" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Email">
          <input required name="fi-sender-email"
            type="email" placeholder="your@email.com" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Phone">
          <input name="fi-sender-phone"
            type="tel" placeholder="613 000 0000" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="City">
          <input required name="fi-sender-city"
            type="text" placeholder="Ottawa, Montreal..." className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Housing Type">
          <select required name="fi-select-housing"
            className={selectClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }}>
            <option value="">Select...</option>
            <option value="house-yard">House with yard</option>
            <option value="house-no-yard">House without yard</option>
            <option value="condo">Condo / apartment</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Other Pets">
          <input name="fi-text-otherPets"
            type="text" placeholder="None, one cat, two dogs..." className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
      </div>

      <Field label="Lifestyle and Activity Level">
        <select required name="fi-select-lifestyle"
          className={selectClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }}>
          <option value="">Select...</option>
          <option value="quiet">Quiet, mostly at home</option>
          <option value="moderate">Moderate, mix of indoor and outdoor</option>
          <option value="active">Active, regular walks and outings</option>
          <option value="very-active">Very active, outdoors or sport-focused</option>
        </select>
      </Field>

      <Field label="Why a toy poodle? Tell us what you're looking for.">
        <textarea required name="fi-text-reason"
          rows={5} placeholder="Tell us about your situation, what draws you to the breed, and what you're hoping for in a dog..."
          className={textareaClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
      </Field>

      <Field label="Preferred Timing">
        <select required name="fi-select-timing"
          className={selectClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }}>
          <option value="">Select...</option>
          <option value="june-2026">June 2026 litter</option>
          <option value="flexible">Flexible, whenever available</option>
          <option value="later">Later in the year</option>
        </select>
      </Field>

      {status === "error" && (
        <p className="text-red-600 text-sm" style={{ fontFamily: "var(--font-cormorant)" }}>{errorMsg}</p>
      )}

      <button type="submit" disabled={status === "loading"}
        className="w-full border-2 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.32em] text-[#F4F1EB] transition-all duration-200 sm:w-auto sm:px-12 disabled:opacity-60"
        style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "#4A6248", backgroundColor: "#4A6248" }}
        onMouseEnter={(e) => { if (status !== "loading") { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#4A6248"; } }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#4A6248"; e.currentTarget.style.color = "#F4F1EB"; }}>
        {status === "loading" ? "Submitting…" : "Submit Application"}
      </button>
    </form>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const formData = new FormData(e.currentTarget);
    const { error } = await forminit.submit(FORM_ID, formData);
    if (error) {
      setStatus("error");
      setErrorMsg(error.message);
      return;
    }
    setStatus("success");
    e.currentTarget.reset();
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border-2 border-stone-200 bg-white px-8 py-12 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-stone-200 bg-[#F4F1EB]">
          <span className="text-xl">✓</span>
        </div>
        <Eyebrow>Sent</Eyebrow>
        <H2 className="mt-3 text-xl">Message received.</H2>
        <Body italic className="mt-3">We'll get back to you as soon as we can.</Body>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-500 underline underline-offset-4 hover:text-stone-800"
          style={{ fontFamily: "var(--font-josefin-slab)" }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <input required name="fi-sender-fullName"
            type="text" placeholder="Your name" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Email">
          <input required name="fi-sender-email"
            type="email" placeholder="your@email.com" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
      </div>
      <Field label="Message">
        <textarea required name="fi-text-message"
          rows={5} placeholder="Your question or comment..."
          className={textareaClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
      </Field>
      {status === "error" && (
        <p className="text-red-600 text-sm" style={{ fontFamily: "var(--font-cormorant)" }}>{errorMsg}</p>
      )}
      <button type="submit" disabled={status === "loading"}
        className="border-2 px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.32em] transition-all duration-200 hover:text-[#F4F1EB] disabled:opacity-60"
        style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "#4A6248", color: "#4A6248" }}
        onMouseEnter={(e) => { if (status !== "loading") e.currentTarget.style.backgroundColor = "#4A6248"; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}>
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

export default function ContactEnPage() {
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
            <Link href="/contact" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">FR</Link>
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
            <Eyebrow>Next Litter June 2026</Eyebrow>
            <h2 className="mt-5 uppercase text-stone-900 text-4xl sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700, letterSpacing: "-0.01em" }}>
              Join the<br />
              <span style={{ WebkitTextStroke: "2px #78716c", color: "transparent" }}>waitlist.</span>
            </h2>
            <Body italic className="mt-6 max-w-xl">
              Fill in the form below. We read every application before getting back to you.
            </Body>
          </div>
        </div>
      </section>

      {/* ── WAITLIST FORM ───────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-[#F4F1EB]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]">

            <Reveal>
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Application</Eyebrow>
                <H2 className="mt-5 text-3xl sm:text-4xl">Waitlist.</H2>
                <Body className="mt-6">
                  We don't take everyone. If your profile is a good fit, we'll let you know.
                </Body>
                <div className="mt-8 space-y-4">
                  {[
                    { label: "Every application is read", desc: "We read each one with care, not skimmed." },
                    { label: "A personal response", desc: "If it's a match, we reach out to you directly." },
                    { label: "Deposit comes after", desc: "The $500 deposit is only requested after our conversation." },
                  ].map((item, i) => (
                    <Reveal key={item.label} delay={i * 60}>
                      <div className="flex gap-4 rounded-xl border border-stone-200 bg-white p-4">
                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-stone-400" />
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>{item.label}</p>
                          <p className="mt-1 leading-snug text-stone-600" style={{ fontFamily: "var(--font-cormorant)", fontSize: "15px", fontWeight: 500 }}>{item.desc}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <WaitlistForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── GENERAL CONTACT ─────────────────────────────────────────────── */}
      <section className="border-b border-stone-300 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="mb-12">
              <Eyebrow>Something else?</Eyebrow>
              <H2 className="mt-5 text-3xl sm:text-4xl">General enquiries.</H2>
              <Body className="mt-4 max-w-lg">
                A question about the breed, our programme, or anything else? Write to us directly.
              </Body>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: "#2A332A" }}>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
          <footer className="border-t pt-10" style={{ borderColor: "#4A5A48" }}>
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
