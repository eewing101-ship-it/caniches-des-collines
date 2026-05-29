"use client";

import Image from "next/image";
import Link from "next/link";

type Lang = "fr" | "en";

const WAITLIST_HREF: Record<Lang, string> = {
  fr: "/contact",
  en: "/en/contact",
};

const HOME_HREF: Record<Lang, string> = {
  fr: "/",
  en: "/en",
};

const TEXT = {
  fr: { waitlist: "Liste d'attente" },
  en: { waitlist: "Waitlist" },
} as const;

export function SiteHeader({ lang }: { lang: Lang; currentHref?: string }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link className="brand" href={HOME_HREF[lang]}>
          <Image
            src="/brand/4.png"
            alt=""
            width={28}
            height={28}
            className="logo"
            priority
            aria-hidden
          />
          <span className="name">Caniches des Collines</span>
        </Link>

        <div className="right">
          <span className="lang">
            <Link href="/" className={lang === "fr" ? "on" : ""}>FR</Link>
            <span aria-hidden> · </span>
            <Link href="/en" className={lang === "en" ? "on" : ""}>EN</Link>
          </span>
          <Link className="waitlist" href={WAITLIST_HREF[lang]}>
            {TEXT[lang].waitlist}
          </Link>
        </div>
      </div>
    </nav>
  );
}
