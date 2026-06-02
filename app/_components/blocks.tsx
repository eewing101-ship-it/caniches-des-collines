import Image from "next/image";
import Link from "next/link";

type Lang = "fr" | "en";

export function ProgrammeHero({
  est,
  number,
  headline,
  byline,
  stamps,
}: {
  est?: string;
  number?: string;
  headline: React.ReactNode;
  byline: string;
  stamps?: { label: string; tone?: "accent" | "rose" | "teal" | "default"; href?: string }[];
}) {
  return (
    <section className="programme">
      {est && <p className="est">{est}</p>}
      <div className="frame">
        {number && <p className="number">{number}</p>}
        <h1>{headline}</h1>
        {byline && <hr className="rule" role="presentation" />}
        {byline && <p className="by-line">{byline}</p>}
        {stamps && stamps.length > 0 && (
          <div className="stamps">
            {stamps.map((s) => {
              const cls = `stamp${s.tone && s.tone !== "default" ? ` ${s.tone}` : ""}`;
              return s.href ? (
                <Link key={s.label} href={s.href} className={cls}>
                  {s.label}
                </Link>
              ) : (
                <span key={s.label} className={cls}>
                  {s.label}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export function ExhibitCard({
  num,
  title,
  sub,
  imageSrc,
  imageAlt,
  plaque,
  dates,
  role,
  body,
  specs,
  tags,
  credit,
}: {
  num?: string;
  title: React.ReactNode;
  sub?: string;
  imageSrc: string;
  imageAlt: string;
  plaque?: string;
  dates?: string;
  role?: string;
  body: React.ReactNode;
  specs?: { k: string; v: string }[];
  tags?: string[];
  credit?: React.ReactNode;
}) {
  return (
    <section className="exhibit">
      {num && <p className="exhibit-num">{num}</p>}
      <h2>{title}</h2>
      {sub && <p className="sub">{sub}</p>}
      <article className="card">
        <div className="picture">
          <span className="tape-l" aria-hidden />
          <span className="tape-r" aria-hidden />
          <Image src={imageSrc} alt={imageAlt} width={800} height={1000} />
          {plaque && <span className="plaque">{plaque}</span>}
        </div>
        <div className="data">
          {dates && <span className="dates">{dates}</span>}
          {role && <span className="role">{role}</span>}
          <div className="body">{body}</div>
          {specs && specs.length > 0 && (
            <div className="specs">
              {specs.map((s) => (
                <div className="row" key={s.k}>
                  <span className="k">{s.k}</span>
                  <span className="v">{s.v}</span>
                </div>
              ))}
            </div>
          )}
          {tags && tags.length > 0 && (
            <div className="tags">
              {tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          )}
          {credit && <p className="credit">{credit}</p>}
        </div>
      </article>
    </section>
  );
}

export function StatementBand({
  marker,
  text,
  sig,
}: {
  marker?: string;
  text: React.ReactNode;
  sig?: string;
}) {
  return (
    <section className="statement">
      {marker && <p className="marker">{marker}</p>}
      <p>{text}</p>
      {sig && <p className="sig">{sig}</p>}
    </section>
  );
}

export function TicketCTA({
  id,
  head,
  headline,
  lede,
  primary,
  secondary,
  stub,
}: {
  id?: string;
  head?: string;
  headline: React.ReactNode;
  lede: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  stub?: string[];
}) {
  return (
    <section className="ticket-section" id={id}>
      <div className="ticket">
        {head && <p className="head">{head}</p>}
        <h2>{headline}</h2>
        <p className="lede">{lede}</p>
        <div className="actions">
          <Link className="primary" href={primary.href}>
            {primary.label}
          </Link>
          {secondary && (
            <Link className="secondary" href={secondary.href}>
              {secondary.label}
            </Link>
          )}
        </div>
        {stub && stub.length > 0 && (
          <div className="stub">
            {stub.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function PageHead({
  kicker,
  title,
  sub,
  lede,
}: {
  kicker?: string;
  title: React.ReactNode;
  sub?: string;
  lede?: React.ReactNode;
}) {
  return (
    <div className="head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h1>{title}</h1>
      {sub && <p className="sub">{sub}</p>}
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

export function NumberedEntries({
  items,
}: {
  items: { number: string; title: string; text: string; tag?: string }[];
}) {
  return (
    <div className="entries">
      {items.map((item) => (
        <div className="entry" key={item.number}>
          <div className="n">{item.number}</div>
          <div className="body">
            <h3>
              {item.title}
              {item.tag && <span className="tag">{item.tag}</span>}
            </h3>
            <p>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export const langText = {
  fr: {
    home: { trail: "accueil /", here: "" },
    timeline: "Printemps-été 2026",
    apply: "Jasons.",
    english: "English",
    waitlist: "Contact",
    nextLitter: "Portée de septembre 2027",
    breed: "Caniche toy",
    ctaHead: "Une question ?",
    ctaHeadline: (<>Écrivez-nous<span className="punct">.</span></>) as React.ReactNode,
    ctaLede: "On répond à chaque message, habituellement en quelques jours.",
  },
  en: {
    home: { trail: "home /", here: "" },
    timeline: "Spring–summer 2026",
    apply: "Let's chat.",
    english: "Français",
    waitlist: "Contact",
    nextLitter: "September 2027 litter",
    breed: "Toy poodle",
    ctaHead: "A question?",
    ctaHeadline: (<>Write to us<span className="punct">.</span></>) as React.ReactNode,
    ctaLede: "We answer every message, usually within a few days.",
  },
} satisfies Record<Lang, Record<string, unknown>>;
