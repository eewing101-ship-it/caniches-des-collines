import { SiteShell } from "../../_components/SiteShell";
import {
  PageHead,
  NumberedEntries,
  TicketCTA,
  langText,
} from "../../_components/blocks";

const pillars = [
  {
    number: "01",
    title: "Health first",
    text: "Before any litter is planned, both my girl and their chosen stud go through full health testing to CKC standards, covering OFA, CAER, cardiac assessment and a complete DNA panel. I don't cut corners on this because the health of every puppy starts long before they're born.",
  },
  {
    number: "02",
    title: "Cute and well-bred",
    text: "A well-bred toy poodle should have the personality to match their looks: fun, energetic, smart and easy to train. We take both seriously and we don't think you should have to compromise on either.",
  },
  {
    number: "03",
    title: "Home-raised from day one",
    text: "Our puppies grow up inside our home rather than in a separate kennel space, which means they're exposed to sounds, routines and people from the very beginning. By the time they leave at eight weeks they're already well on their way to fitting into yours.",
  },
  {
    number: "04",
    title: "Families chosen with care",
    text: "When you take the dive to adopt, we will take the time to have a conversation and determine which of our puppies is the best fit for you. With their own unique personalities, we want to make sure it's a perfect match!",
  },
];

export default function AboutPageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      currentHref="/en/about"
      crumbs={{ trail: "home /", here: "our approach" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Our approach"
          title={<>How we <span className="em">think about</span> breeding<span className="punct">.</span></>}
          sub="Four principles that guide our decisions"
        />
        <NumberedEntries items={pillars} />
      </section>

      <TicketCTA
        id="contact"
        head="Our approach"
        headline={t.ctaHeadline}
        lede="A question on health, temperament or how we choose families? Happy to answer."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
