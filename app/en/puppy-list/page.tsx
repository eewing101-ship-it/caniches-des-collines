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

const categories = [
  {
    label: "Feeding",
    icon: "🍽",
    items: [
      { name: "Small breed puppy kibble", desc: "Sized for tiny jaws. Make sure it's labelled for puppies, not all life stages.", href: "https://www.amazon.ca" },
      { name: "Non-slip double bowl set", desc: "A stable base means less mess. One for water, one for food.", href: "https://www.amazon.ca" },
      { name: "Silicone feeding mat", desc: "Protects your floors and wipes clean in seconds. Worth every penny.", href: "https://www.amazon.ca" },
      { name: "Filtered pet water fountain", desc: "Encourages steady hydration all day, especially in warmer months.", href: "https://www.amazon.ca" },
    ],
  },
  {
    label: "Grooming",
    icon: "✂",
    items: [
      { name: "Soft slicker brush", desc: "Essential for working through a poodle's curly coat without causing breakage.", href: "https://www.amazon.ca" },
      { name: "Wide and fine-tooth comb", desc: "Complements the brush for catching knots hiding close to the skin.", href: "https://www.amazon.ca" },
      { name: "Rounded-tip scissors", desc: "For a quick trim around the eyes and paws between grooming appointments.", href: "https://www.amazon.ca" },
      { name: "Gentle unscented dog shampoo", desc: "A mild formula suited to sensitive skin. Rinse very thoroughly.", href: "https://www.amazon.ca" },
      { name: "Small dog nail clippers", desc: "Nails grow fast. Start the habit early so it stays stress-free.", href: "https://www.amazon.ca" },
    ],
  },
  {
    label: "Sleep and Comfort",
    icon: "🛏",
    items: [
      { name: "Small dog crate (size S)", desc: "A calm, secure space the puppy can call their own. Used well, they choose to go in.", href: "https://www.amazon.ca" },
      { name: "Well-padded crate liner", desc: "Machine washable. Look for removable microfibre covers for easy cleaning.", href: "https://www.amazon.ca" },
      { name: "Fleece blanket", desc: "Puppies get cold easily. A soft blanket in the crate makes a real difference those first nights.", href: "https://www.amazon.ca" },
      { name: "Heartbeat comfort toy", desc: "Mimics the warmth and rhythm of the mother. Genuinely helps with the first few nights.", href: "https://www.amazon.ca" },
    ],
  },
  {
    label: "Health and Safety",
    icon: "🏥",
    items: [
      { name: "Puppy harness (not a collar)", desc: "A harness protects the toy poodle's delicate trachea. Use this from day one.", href: "https://www.amazon.ca" },
      { name: "Lightweight 1.5m leash", desc: "Short, light, easy to handle. Perfect for teaching leash walking from the start.", href: "https://www.amazon.ca" },
      { name: "Engraved ID tag", desc: "Simple and effective. Name on one side, your phone number on the other.", href: "https://www.amazon.ca" },
      { name: "Stair safety gate", desc: "A must until the puppy's coordination and confidence are fully developed.", href: "https://www.amazon.ca" },
      { name: "Training pads", desc: "Handy for the first few weeks to contain accidents to specific areas.", href: "https://www.amazon.ca" },
    ],
  },
  {
    label: "Toys and Enrichment",
    icon: "🎾",
    items: [
      { name: "Classic Kong (size XS)", desc: "Stuff it with kibble or natural peanut butter. Hours of calm engagement.", href: "https://www.amazon.ca" },
      { name: "Rubber teething toy", desc: "Soothes sore gums during teething and redirects attention away from furniture.", href: "https://www.amazon.ca" },
      { name: "Beginner puzzle feeder", desc: "A poodle's brain needs work. Start easy and increase the challenge gradually.", href: "https://www.amazon.ca" },
      { name: "Small dog tennis ball", desc: "Standard tennis balls are too big. The mini versions are a much better fit.", href: "https://www.amazon.ca" },
      { name: "Rope chew toy", desc: "Good for the teeth and great for tug sessions. Replace when they start to fray.", href: "https://www.amazon.ca" },
    ],
  },
];

function ItemCard({ item, index }: { item: { name: string; desc: string; href: string }; index: number }) {
  return (
    <Reveal delay={index * 50}>
      <div className="group flex items-start gap-4 rounded-xl border border-stone-200 bg-white p-5 transition-all duration-200 hover:border-stone-400 hover:shadow-sm">
        <div className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-2 border-stone-300 transition-colors group-hover:border-stone-500" />
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-stone-900" style={{ fontFamily: "var(--font-josefin-slab)" }}>
            {item.name}
          </p>
          <p className="mt-1 leading-snug text-stone-500" style={{ fontFamily: "var(--font-cormorant)", fontSize: "15px", fontWeight: 500 }}>
            {item.desc}
          </p>
        </div>
        <a href={item.href} target="_blank" rel="noopener noreferrer"
          className="shrink-0 self-center text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 transition hover:text-stone-700"
          style={{ fontFamily: "var(--font-josefin-slab)" }}>
          Amazon &rarr;
        </a>
      </div>
    </Reveal>
  );
}

export default function PuppyListPage() {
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
            <Link href="/liste-chiot" className="text-[11px] font-bold uppercase tracking-[0.28em] text-stone-400 transition hover:text-stone-700">FR</Link>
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

      <section className="border-b border-stone-300 bg-white pt-[72px]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <div style={{ animation: "fadeUp 0.85s ease both" }}>
            <Eyebrow>Getting Ready</Eyebrow>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl uppercase text-stone-900"
              style={{ fontFamily: "var(--font-syne)", fontWeight: 700, letterSpacing: "-0.01em" }}>
              Puppy shopping<br />
              <span style={{ WebkitTextStroke: "2px #78716c", color: "transparent" }}>checklist.</span>
            </h1>
            <Body italic className="mt-6 max-w-xl">
              What you actually need before pickup day. No fluff, no gimmicks. Just the things that make the transition easier for everyone involved.
            </Body>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F1EB]">
        <div className="mx-auto max-w-4xl px-6 py-24 sm:px-10 lg:px-12">
          <div className="space-y-16">
            {categories.map((cat, catIndex) => (
              <Reveal key={cat.label} delay={catIndex * 60}>
                <div>
                  <div className="mb-6 flex items-center gap-4 border-b-2 border-stone-200 pb-5">
                    <span className="text-2xl" role="img" aria-hidden="true">{cat.icon}</span>
                    <Eyebrow>{cat.label}</Eyebrow>
                    <span className="ml-auto rounded-full border bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-josefin-slab)", borderColor: "rgba(74, 98, 72, 0.35)", color: "#3F4F3D" }}>
                      {cat.items.length} items
                    </span>
                  </div>
                  <div className="space-y-3">
                    {cat.items.map((item, itemIndex) => (
                      <ItemCard key={item.name} item={item} index={itemIndex} />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-stone-300 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:px-12">
          <Reveal>
            <div className="rounded-2xl border-2 border-stone-200 bg-[#F4F1EB] p-8 sm:p-10">
              <Eyebrow>A Note</Eyebrow>
              <H2 className="mt-4 text-2xl">Amazon links are suggestions, not endorsements.</H2>
              <Body className="mt-4">
                These are starting points, not requirements. Always verify that a product is appropriate for your puppy's size and age before purchasing. When in doubt, your vet is the best resource.
              </Body>
            </div>
          </Reveal>
        </div>
      </section>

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
                    Almost ready.
                  </h2>
                  <Body italic light className="mt-7">
                    If most of your list is checked off, it might be the right time to submit your application.
                  </Body>
                </div>
                <div className="flex flex-col gap-4">
                  <Link href="/en/contact"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-[#F4F1EB] bg-[#F4F1EB] px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-900 transition-all duration-200 hover:bg-transparent hover:text-[#F4F1EB]">
                    Apply Now
                  </Link>
                  <Link href="/en/guarantee"
                    className="inline-flex items-center justify-center whitespace-nowrap border-2 border-stone-600 px-9 py-5 text-[11px] font-bold uppercase tracking-[0.3em] text-stone-400 transition-all duration-200 hover:border-stone-400 hover:text-white">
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
