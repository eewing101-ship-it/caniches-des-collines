"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  GROUPS,
  TEXT,
  groupMeta,
  statusLabel,
  type Item,
  type Lang,
} from "./nav-data";

/* ── Tab icons (thin line-art, inherit color) ───────────── */
const ICONS: Record<string, React.ReactNode> = {
  home: (
    <path d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9" />
  ),
  paw: (
    <>
      <circle cx="6.5" cy="11" r="1.8" />
      <circle cx="11" cy="8" r="1.8" />
      <circle cx="15.5" cy="8" r="1.8" />
      <circle cx="18" cy="12" r="1.6" />
      <path d="M8 17.5c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5c0 1.6-1.6 2.5-4 2.5s-4-.9-4-2.5Z" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="1.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  more: (
    <>
      <circle cx="5.5" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="18.5" cy="12" r="1.4" />
    </>
  ),
};

type Tab = {
  key: string;
  label: string;
  href: string;
  icon: keyof typeof ICONS;
  /** Base paths (no anchor) that mark this tab active. */
  match: string[];
};

const TABS: Record<Lang, Tab[]> = {
  fr: [
    { key: "home", label: "Accueil", href: "/", icon: "home", match: ["/"] },
    { key: "dogs", label: "Chiens", href: "/nos-chiens", icon: "paw", match: ["/nos-chiens", "/les-gas", "/lignee"] },
    { key: "litters", label: "Portées", href: "/portees", icon: "calendar", match: ["/portees"] },
    { key: "contact", label: "Contact", href: "/contact", icon: "mail", match: ["/contact"] },
  ],
  en: [
    { key: "home", label: "Home", href: "/en", icon: "home", match: ["/en"] },
    { key: "dogs", label: "Our dogs", href: "/en/our-dogs", icon: "paw", match: ["/en/our-dogs", "/en/the-studs", "/en/lineage"] },
    { key: "litters", label: "Litters", href: "/en/litters", icon: "calendar", match: ["/en/litters"] },
    { key: "contact", label: "Contact", href: "/en/contact", icon: "mail", match: ["/en/contact"] },
  ],
};

function TabIcon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

export function MobileNav({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const t = TEXT[lang];
  const tabs = TABS[lang];
  const groups = GROUPS[lang];

  const [open, setOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groups.map((g) => [g.title, g.open ?? true]))
  );

  // Escape to close + lock body scroll while the sheet is open.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const otherHref = lang === "fr" ? "/en" : "/";

  // Mark one row current per group, matching the desktop sidebar behaviour.
  const seenHrefByGroup = new Map<string, Set<string>>();
  const isCurrent = (item: Item, firstForHref: boolean) =>
    item.href.split("#")[0] === pathname && firstForHref;

  return (
    <>
      {/* Overflow sheet */}
      <div
        className={`mnav-scrim${open ? " is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`mnav-sheet${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.more}
        aria-hidden={!open}
      >
        <div className="mnav-sheet-head">
          <span className="t">{t.more}</span>
          <button
            type="button"
            className="mnav-close"
            onClick={() => setOpen(false)}
            aria-label="×"
          >
            ×
          </button>
        </div>

        <div className="mnav-sheet-body">
          {groups.map((group) => {
            const isOpen = openGroups[group.title] ?? true;
            seenHrefByGroup.set(group.title, new Set());
            return (
              <div className="mnav-group" key={group.title}>
                <button
                  type="button"
                  className={`mnav-group-head${isOpen ? " is-open" : ""}`}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenGroups((s) => ({ ...s, [group.title]: !isOpen }))
                  }
                >
                  <span className="title">{group.title}</span>
                  <span className="count">{groupMeta(group, t)}</span>
                </button>

                {isOpen && (
                  <ul>
                    {group.items.map((item) => {
                      const seen = seenHrefByGroup.get(group.title)!;
                      const itemBase = item.href.split("#")[0];
                      const firstForHref = !seen.has(itemBase);
                      if (firstForHref) seen.add(itemBase);
                      const current = isCurrent(item, firstForHref);
                      const status = statusLabel(t, item.status);
                      return (
                        <li
                          key={item.label + item.href}
                          className={current ? "current" : ""}
                        >
                          <Link href={item.href} onClick={() => setOpen(false)}>
                            <span className="line">
                              <span className="label">{item.label}</span>
                              {!item.sub && status && (
                                <span className={`status status-${item.status}`}>
                                  {status}
                                </span>
                              )}
                            </span>
                            {item.sub && (
                              <span className="line sub-line">
                                <span className="sub">{item.sub}</span>
                                {status && (
                                  <span
                                    className={`status status-${item.status}`}
                                  >
                                    {status}
                                  </span>
                                )}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}

          {/* Language toggle — shows the other language only */}
          <Link href={otherHref} className="mnav-lang" onClick={() => setOpen(false)}>
            <span
              className={`mnav-flag ${lang === "fr" ? "flag-en" : "flag-fr"}`}
              aria-hidden="true"
            />
            <span>{t.otherLang}</span>
          </Link>
        </div>
      </div>

      {/* Bottom tab bar */}
      <nav className="tabbar" aria-label={t.index}>
        {tabs.map((tab) => {
          const active = tab.match.includes(pathname);
          return (
            <Link
              key={tab.key}
              href={tab.href}
              className={`tab${active ? " is-active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <TabIcon name={tab.icon} />
              <span className="tab-label">{tab.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          className={`tab${open ? " is-active" : ""}`}
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => setOpen((o) => !o)}
        >
          <TabIcon name="more" />
          <span className="tab-label">{t.more}</span>
        </button>
      </nav>
    </>
  );
}
