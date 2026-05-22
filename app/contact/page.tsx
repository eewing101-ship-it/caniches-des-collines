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
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >{children}</div>
  );
}

const labelClass = "block text-[10px] font-bold uppercase tracking-[0.32em] text-stone-500 mb-2";
const inputClass = "w-full border-2 border-stone-200 bg-white px-4 py-3 text-stone-900 placeholder-stone-400 transition-colors focus:border-stone-500 focus:outline-none";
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
      <div className="py-20 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border-2 border-stone-200 bg-[#F4F1EB]">
          <span className="text-2xl">✓</span>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Reçu</p>
        <h2 className="mt-4 uppercase tracking-[0.05em] text-stone-900 text-2xl sm:text-3xl" style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700 }}>Merci pour votre candidature.</h2>
        <p className="mt-4 leading-[1.9] text-stone-700 max-w-md mx-auto" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "18px", fontWeight: 500 }}>
          On prend le temps de lire chaque demande. Si votre profil correspond, on vous contactera dans les prochains jours.
        </p>
        <button onClick={() => setStatus("idle")}
          className="mt-8 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-500 underline underline-offset-4 hover:text-stone-800"
          style={{ fontFamily: "var(--font-josefin-slab)" }}>
          Soumettre une autre candidature
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nom complet">
          <input required name="fi-sender-fullName"
            type="text" placeholder="Votre nom" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Courriel">
          <input required name="fi-sender-email"
            type="email" placeholder="votre@courriel.com" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Téléphone">
          <input name="fi-sender-phone"
            type="tel" placeholder="514 000 0000" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Ville">
          <input required name="fi-sender-city"
            type="text" placeholder="Montréal, Ottawa..." className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Type de logement">
          <select required name="fi-select-housing"
            className={selectClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }}>
            <option value="">Choisir...</option>
            <option value="maison">Maison avec cour</option>
            <option value="maison-sans-cour">Maison sans cour</option>
            <option value="condo">Condo / appartement</option>
            <option value="autre">Autre</option>
          </select>
        </Field>
        <Field label="Autres animaux">
          <input name="fi-text-otherPets"
            type="text" placeholder="Aucun, un chat, deux chiens..." className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
      </div>

      <Field label="Mode de vie et niveau d'activité">
        <select required name="fi-select-lifestyle"
          className={selectClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }}>
          <option value="">Choisir...</option>
          <option value="tranquille">Calme, sédentaire</option>
          <option value="modere">Mode de vie modéré</option>
          <option value="actif">Actif, nombreuses sorties</option>
          <option value="tres-actif">Très actif, sport ou plein air</option>
        </select>
      </Field>

      <Field label="Pourquoi un caniche toy ?">
        <textarea required name="fi-text-reason"
          rows={4} placeholder="Parlez-nous de votre situation, de ce qui vous attire vers la race..."
          className={textareaClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
      </Field>

      <Field label="Délai envisagé">
        <select required name="fi-select-timing"
          className={selectClass} style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }}>
          <option value="">Choisir...</option>
          <option value="juin-2026">Portée de juin 2026</option>
          <option value="flexible">Flexible, selon disponibilité</option>
          <option value="plus-tard">Plus tard dans l'année</option>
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
        {status === "loading" ? "Envoi en cours…" : "Soumettre ma candidature"}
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
      <div className="py-10 text-center border-2 border-stone-200">
        <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500" style={{ fontFamily: "var(--font-josefin-slab)" }}>Envoyé</p>
        <h3 className="mt-3 uppercase tracking-[0.05em] text-stone-900 text-xl" style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700 }}>Message reçu.</h3>
        <button onClick={() => setStatus("idle")}
          className="mt-5 text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 underline underline-offset-4 hover:text-stone-700"
          style={{ fontFamily: "var(--font-josefin-slab)" }}>Envoyer un autre message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nom">
          <input required name="fi-sender-fullName"
            type="text" placeholder="Votre nom" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
        <Field label="Courriel">
          <input required name="fi-sender-email"
            type="email" placeholder="votre@courriel.com" className={inputClass}
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "17px" }} />
        </Field>
      </div>
      <Field label="Message">
        <textarea required name="fi-text-message"
          rows={5} placeholder="Votre question ou commentaire..."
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
        {status === "loading" ? "Envoi en cours…" : "Envoyer"}
      </button>
    </form>
  );
}

export default function ContactPage() {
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
            <Link href="/en/contact" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">EN</Link>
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

      {/* ── FULL-HEIGHT SPLIT — dark left info / cream right forms ──────── */}
      <div className="pt-[72px] min-h-screen lg:grid lg:grid-cols-[420px_1fr]">

        {/* LEFT DARK PANEL — sticky info */}
        <aside className="px-8 py-16 sm:px-12 flex flex-col lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:overflow-y-auto" style={{ backgroundColor: "#2A332A" }}>
          <div style={{ animation: "fadeUp 0.85s ease both" }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Prochaine portée Juin 2026</p>
            <h1 className="mt-5 uppercase text-white leading-[0.93]"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700, fontSize: "clamp(36px, 4vw, 56px)", letterSpacing: "-0.01em" }}>
              Rejoindre<br />la liste<br />d'attente.
            </h1>
            <p className="mt-6 leading-[1.9] text-stone-300" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "18px", fontWeight: 500 }}>
              On ne prend pas tout le monde. Remplissez le formulaire et on vous recontactera si votre profil correspond.
            </p>
          </div>

          <div className="mt-12 space-y-5" style={{ animation: "fadeUp 0.85s 0.1s ease both" }}>
            {[
              { label: "Lecture de chaque demande", desc: "On lit chaque candidature avec attention." },
              { label: "Réponse personnalisée", desc: "Si c'est un bon match, on vous contacte directement." },
              { label: "Dépôt après la conversation", desc: "Le dépôt de 500 $ vient après notre échange, pas avant." },
            ].map((item) => (
              <div key={item.label} className="flex gap-4 border p-4" style={{ borderColor: "#4A5A48" }}>
                <div className="mt-1.5 h-2 w-2 shrink-0 bg-stone-500" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-300" style={{ fontFamily: "var(--font-josefin-slab)" }}>{item.label}</p>
                  <p className="mt-1 leading-snug text-stone-500" style={{ fontFamily: "var(--font-cormorant)", fontSize: "15px", fontWeight: 500 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer brand */}
          <div className="mt-auto pt-12 border-t" style={{ borderColor: "#4A5A48" }}>
            <div className="flex items-center gap-3">
              <Image src="/brand/4.png" alt="" width={24} height={24} className="h-5 w-5 object-contain opacity-20" style={{ filter: "invert(1)" }} />
              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-stone-600" style={{ fontFamily: "var(--font-josefin-slab)" }}>Caniches des Collines</p>
            </div>
            <p className="mt-2 text-stone-600" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "14px", fontWeight: 500 }}>
              « De petite taille. Exceptionnel en tout point. »
            </p>
          </div>
        </aside>

        {/* RIGHT CREAM PANEL — forms */}
        <div className="bg-[#F4F1EB]">

          {/* Waitlist form section */}
          <div className="px-8 py-16 sm:px-12 border-b border-stone-300">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500 mb-2" style={{ fontFamily: "var(--font-josefin-slab)" }}>Candidature</p>
              <h2 className="uppercase tracking-[0.04em] text-stone-900 mb-10"
                style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(24px, 2.5vw, 36px)" }}>
                Liste d'attente.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <WaitlistForm />
            </Reveal>
          </div>

          {/* General contact section */}
          <div className="px-8 py-16 sm:px-12 bg-white border-b border-stone-300">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.45em] text-stone-500 mb-2" style={{ fontFamily: "var(--font-josefin-slab)" }}>Autre chose ?</p>
              <h2 className="uppercase tracking-[0.04em] text-stone-900 mb-4"
                style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(22px, 2.2vw, 32px)" }}>
                Contact général.
              </h2>
              <p className="leading-[1.9] text-stone-600 max-w-lg mb-10"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "18px", fontWeight: 500 }}>
                Une question sur la race, sur notre programme, ou autre chose ? Écrivez-nous directement.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <ContactForm />
            </Reveal>
          </div>

          {/* Next litter strip */}
          <div className="px-8 py-12 sm:px-12">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400" style={{ fontFamily: "var(--font-josefin-slab)" }}>Prochaine portée</p>
                  <p className="mt-1 uppercase tracking-[0.04em] text-stone-900"
                    style={{ fontFamily: "var(--font-josefin-slab)", fontWeight: 700, fontSize: "clamp(20px, 2vw, 28px)" }}>
                    Juin 2026
                  </p>
                </div>
                <div className="flex gap-4">
                  <Link href="/nos-chiens" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-500 hover:text-stone-900 transition-colors" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                    Nos chiens →
                  </Link>
                  <Link href="/garantie" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-500 hover:text-stone-900 transition-colors" style={{ fontFamily: "var(--font-josefin-slab)" }}>
                    Notre garantie →
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
