import { SiteShell } from "../../_components/SiteShell";
import {
  PageHead,
  NumberedEntries,
  TicketCTA,
  langText,
} from "../../_components/blocks";

const terms = [
  {
    number: "01",
    title: "2-year genetic health guarantee",
    text: "Every puppy is covered against serious hereditary conditions for 14 months from their date of birth. If a covered condition is diagnosed by a vet, we offer a replacement. Full details are outlined in the purchase contract.",
    tag: "Health",
  },
  {
    number: "02",
    title: "Vet exam within 15 days",
    text: "We ask that you have your puppy seen by a vet within the first 15 days of bringing them home. It gives you peace of mind and gives us a chance to catch anything early.",
    tag: "Timing",
  },
  {
    number: "03",
    title: "No spay or neuter before six months",
    text: "We ask that you wait until your puppy is at least six months old before any spay or neuter surgery, and we encourage you to have that conversation with your vet to find the right timing for your individual dog.",
    tag: "Health",
  },
  {
    number: "04",
    title: "$500 deposit",
    text: "A $500 CAD deposit holds your spot after we've spoken. It's applied in full to the price of the puppy when you pick them up.",
    tag: "Financial",
  },
  {
    number: "05",
    title: "Puppy always comes back to us",
    text: "If for any reason you can no longer keep your pup, talk to us and we will always take them back in.",
    tag: "Important",
  },
  {
    number: "06",
    title: "Companion quality",
    text: "Our puppies are placed as companions only and are not to be used for breeding. Adult size and coat colour vary from dog to dog.",
    tag: "Use",
  },
  {
    number: "07",
    title: "One vaccine at a time",
    text: "We recommend keeping to one vaccine per vet visit to reduce immune stress and make it easier to identify any reactions if they come up.",
    tag: "Health",
  },
];

export default function GuaranteePageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      currentHref="/en/guarantee"
      crumbs={{ trail: "home /", here: "our promises" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Our promises"
          title={<>What comes with <span className="em">every puppy</span><span className="punct">.</span></>}
          sub="The part where we put it in writing"
          lede="We raise our puppies with a lot of care and we want that to carry through long after they leave us."
        />
        <NumberedEntries items={terms} />
      </section>

      <TicketCTA
        id="contact"
        head="Guarantee"
        headline={t.ctaHeadline}
        lede="A question about the contract or the guarantee? Happy to answer."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
