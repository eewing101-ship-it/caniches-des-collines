import Link from "next/link";
import { FolderIndex } from "./FolderIndex";
import { MobileNav } from "./MobileNav";
import { SiteFooter } from "./SiteFooter";

type Lang = "fr" | "en";

export function SiteShell({
  lang,
  crumbs,
  children,
}: {
  lang: Lang;
  currentHref?: string;
  crumbs?: { trail: string; here: string };
  timeline?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="layout" data-lang={lang}>
      <FolderIndex lang={lang} />
      <MobileNav lang={lang} />
      <main className="stream">
        {crumbs && (
          <div className="crumbs">
            <span className="trail">
              {crumbs.trail} <span className="here">{crumbs.here}</span>
            </span>
            <span className="crumb-lang">
              <Link href="/" className={lang === "fr" ? "on" : ""}>FR</Link>
              <span aria-hidden> · </span>
              <Link href="/en" className={lang === "en" ? "on" : ""}>EN</Link>
            </span>
          </div>
        )}
        {children}
        <SiteFooter lang={lang} />
      </main>
    </div>
  );
}
