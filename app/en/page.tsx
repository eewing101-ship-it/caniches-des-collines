import { SiteShell } from "../_components/SiteShell";
import {
  ProgrammeHero,
  ExhibitCard,
  StatementBand,
  TicketCTA,
  langText,
} from "../_components/blocks";

export default function HomePageEn() {
  const t = langText.en;
  return (
    <SiteShell lang="en" currentHref="/en" crumbs={t.home} timeline={t.timeline}>
      <ProgrammeHero
        headline={
          <>
            <span className="l">Where your</span>
            <span className="l em">curly friend</span>
            <span className="l">starts their journey<span className="punct">.</span></span>
          </>
        }
        byline=""
        stamps={[
          { label: t.nextLitter, tone: "accent", href: "/en/litters#2027-09" },
          { label: t.waitlist, tone: "rose", href: "/en/contact" },
          { label: "Meet the girls", tone: "teal", href: "/en/our-dogs" },
        ]}
      />

      <ExhibitCard
        title={<>The toy poodle<span className="punct">.</span></>}
        sub=""
        imageSrc="/brand/poodle 1.jpg"
        imageAlt="Toy poodle"
        body={
          <>
            <p>
              The toy poodle is a shrunk down version of the standard poodle that keeps its full temperament. They are a bright, even-tempered dog that genuinely wants to please. They are engaging and will bond deeply with their family.
            </p>
            <p>
              Under the small frame is a sturdier dog than most people realize. When raised and socialised well, this is a dog with a steady temperament, athletic and easy to live with, even in an apartment or condo setup. Their lifespan of fifteen to seventeen years means you are getting a companion of many years to accompany you on every adventure (they are perfectly sized for travel!).
            </p>
          </>
        }
        specs={[
          { k: "Adult weight", v: "Under 10 lb" },
          { k: "In-cabin", v: "Eligible" },
          { k: "Coat", v: "Non-shedding" },
          { k: "Temperament", v: "Lively, curious" },
        ]}
        tags={["Hypoallergenic", "Intelligent", "Affectionate", "Athletic", "Long-lived"]}
      />

      <StatementBand
        marker="Standards"
        text={
          <>
            Bred to{" "}
            <span className="em">Canadian Kennel Club</span> standards<span className="punct">.</span>
          </>
        }
        sig="Caniches des Collines"
      />

      <ExhibitCard
        title={<>At home<span className="punct">.</span></>}
        sub="Not in a kennel."
        imageSrc="/brand/Collines.jpg"
        imageAlt="Collines-de-l'Outaouais"
        role="Raised with the family"
        body={
          <>
            <p>
              Puppies grow up inside the home. Socialised every day with sounds, people, normal life. When they leave, they&apos;re ready.
            </p>
            <p>
              We choose our dogs for health, structure and character. Full health panel before any litter: patellas, eyes, heart, DNA.
            </p>
          </>
        }
        specs={[
          { k: "Location", v: "Outaouais, QC" },
          { k: "Raising", v: "Family, in-home" },
          { k: "Protocol", v: "OFA · CAER" },
          { k: "Cardiac", v: "+ DNA panel" },
        ]}
        credit={
          <>
            Results available on request. French or English.
          </>
        }
      />

      <TicketCTA
        id="contact"
        head={t.ctaHead}
        headline={t.ctaHeadline}
        lede={t.ctaLede}
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
