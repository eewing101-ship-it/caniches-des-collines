import { SiteShell } from "../../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../../_components/blocks";

type LitterStatus = "upcoming" | "archived";

type Litter = {
  id: string;
  date: string;
  ref: string;
  status: string;
  statusKey: LitterStatus;
  sub: string;
  parents: string;
  colors: string;
  pups: string;
  selection: string;
  desc: string;
};

const litters: Litter[] = [
  {
    id: "2027-09",
    date: "September 2027",
    ref: "Upcoming",
    status: "Upcoming",
    statusKey: "upcoming",
    sub: "Planned litter",
    parents: "Our dam × Our sire",
    colors: "Apricot, cream",
    pups: "3 to 5 puppies (est.)",
    selection: "Talking with interested families",
    desc: "Our first litter of 2026.",
  },
  {
    id: "2025-11",
    date: "November 2025",
    ref: "Past",
    status: "Placed",
    statusKey: "archived",
    sub: "All placed",
    parents: "Our dam × external sire",
    colors: "Apricot, red",
    pups: "4 puppies",
    selection: "Four families confirmed",
    desc: "Four puppies placed in Outaouais, Montreal, Toronto and Ottawa.",
  },
  {
    id: "2025-04",
    date: "April 2025",
    ref: "Past",
    status: "Placed",
    statusKey: "archived",
    sub: "All placed",
    parents: "External dam × Our sire",
    colors: "Cream, black",
    pups: "3 puppies",
    selection: "Three families confirmed",
    desc: "Three puppies placed in Gatineau, Quebec City and Sherbrooke.",
  },
];

export default function LittersPageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      crumbs={{ trail: "home /", here: "litters" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Litters"
          title={<>Our <span className="em">litters</span><span className="punct">.</span></>}
          sub="One coming up, two in the books"
          lede="Each entry shows the parents, how many puppies, and where they are today."
        />
        <div className="litters-grid">
          {litters.map((l) => (
            <article
              key={l.id}
              id={l.id}
              className={`litter-card${l.statusKey === "archived" ? " is-archived" : ""}`}
            >
              <div className="litter-head">
                <span className={`status status-${l.statusKey}`}>{l.status}</span>
                <span className="ref">{l.ref}</span>
              </div>
              <h3 className="date">{l.date}</h3>
              <p className="sub">{l.sub}</p>
              <p className="desc">{l.desc}</p>
              <dl className="specs">
                <div>
                  <dt>Parents</dt>
                  <dd>{l.parents}</dd>
                </div>
                <div>
                  <dt>Colours</dt>
                  <dd>{l.colors}</dd>
                </div>
                <div>
                  <dt>Puppies</dt>
                  <dd>{l.pups}</dd>
                </div>
                <div>
                  <dt>Where they are</dt>
                  <dd>{l.selection}</dd>
                </div>
              </dl>
              {l.statusKey === "upcoming" && (
                <a className="apply" href="/en/contact">
                  Write to us
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <TicketCTA
        id="contact"
        head="Litters"
        headline={t.ctaHeadline}
        lede="Interested in an upcoming litter? Tell us what you're looking for."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
