"use client";

import { useState } from "react";
import { SiteShell } from "../../_components/SiteShell";
import { PageHead, TicketCTA, langText } from "../../_components/blocks";

type Stage = "puppy" | "lifetime";

const categories = [
  {
    id: "feeding",
    label: "Feeding",
    count: 4,
    items: [
      { name: "Small breed puppy kibble", desc: "Sized for tiny jaws. Make sure it's labelled for puppies, not all life stages.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Non-slip double bowl set", desc: "A stable base means less mess. One for water, one for food.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Silicone feeding mat", desc: "Protects your floors and wipes clean in seconds. Worth every penny.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Filtered pet water fountain", desc: "Encourages steady hydration all day, especially in warmer months.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "grooming",
    label: "Grooming",
    count: 5,
    items: [
      { name: "Soft slicker brush", desc: "Essential for working through a poodle's curly coat without causing breakage.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Wide and fine-tooth comb", desc: "Complements the brush for catching knots hiding close to the skin.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Rounded-tip scissors", desc: "For a quick trim around the eyes and paws between grooming appointments.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Gentle unscented dog shampoo", desc: "A mild formula suited to sensitive skin. Rinse very thoroughly.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Small dog nail clippers", desc: "Nails grow fast. Start the habit early so it stays stress-free.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "sleep",
    label: "Sleep & comfort",
    count: 4,
    items: [
      { name: "Small dog crate (size S)", desc: "A calm, secure space the puppy can call their own. Used well, they choose to go in.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Well-padded crate liner", desc: "Machine washable. Look for removable microfibre covers for easy cleaning.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Fleece blanket", desc: "Puppies get cold easily. A soft blanket in the crate makes a real difference those first nights.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Heartbeat comfort toy", desc: "Mimics the warmth and rhythm of the mother. Genuinely helps with the first few nights.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
    ],
  },
  {
    id: "health",
    label: "Health & safety",
    count: 8,
    items: [
      { name: "Puppy harness (not a collar)", desc: "A harness protects the toy poodle's delicate trachea. Use this from day one.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Lightweight 1.5m leash", desc: "Short, light, easy to handle. Perfect for teaching leash walking from the start.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Engraved ID tag", desc: "Simple and effective. Name on one side, your phone number on the other.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Stair safety gate", desc: "A must until the puppy's coordination and confidence are fully developed.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Pee pads", desc: "Handy for the first few weeks to contain accidents to specific areas.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Portable WC", desc: "A grass-style or tray potty for apartments, balconies, and travel days.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Winter boots", desc: "Protect tiny paws from road salt, ice and frozen ground in the colder months.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Winter jacket", desc: "Toy poodles get cold fast. A snug, waterproof jacket makes winter walks possible.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
  {
    id: "toys",
    label: "Toys & enrichment",
    count: 5,
    items: [
      { name: "Classic Kong (size XS)", desc: "Stuff it with kibble or natural peanut butter. Hours of calm engagement.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Rubber teething toy", desc: "Soothes sore gums during teething and redirects attention away from furniture.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Beginner puzzle feeder", desc: "A poodle's brain needs work. Start easy and increase the challenge gradually.", href: "https://www.amazon.ca", stage: "puppy" as Stage },
      { name: "Small dog tennis ball", desc: "Standard tennis balls are too big. The mini versions are a much better fit.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
      { name: "Rope chew toy", desc: "Good for the teeth and great for tug sessions. Replace when they start to fray.", href: "https://www.amazon.ca", stage: "lifetime" as Stage },
    ],
  },
];

const STAGE_LABEL: Record<Stage, string> = {
  puppy: "Puppy",
  lifetime: "Lifetime",
};

type FilterStage = "all" | Stage;

export default function PuppyListPageEn() {
  const t = langText.en;
  const [filter, setFilter] = useState<FilterStage>("all");
  const filteredCategories = categories
    .map((c) => ({ ...c, items: c.items.filter((i) => filter === "all" || i.stage === filter) }))
    .filter((c) => c.items.length > 0);

  return (
    <SiteShell
      lang="en"
      currentHref="/en/puppy-list"
      crumbs={{ trail: "preparation /", here: "puppy list" }}
      timeline={t.timeline}
    >
      <section className="page-section">
        <PageHead
          kicker="Preparation"
          title={<>Get ready before the <span className="em">chaos</span> starts<span className="punct">.</span></>}
          sub="The stuff you actually need"
        />

        <p className="affiliate-note">
          Some links here are affiliate links. We earn a small commission if you use them — another way to support what we do.
        </p>

        <div className="filter-bar">
          <span className="filter-label">Filter list</span>
          <button
            type="button"
            className={`filter-tag${filter === "all" ? " active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={`filter-tag stage-puppy${filter === "puppy" ? " active" : ""}`}
            onClick={() => setFilter("puppy")}
          >
            Puppy
          </button>
          <button
            type="button"
            className={`filter-tag stage-lifetime${filter === "lifetime" ? " active" : ""}`}
            onClick={() => setFilter("lifetime")}
          >
            Lifetime
          </button>
        </div>

        {filteredCategories.map((cat) => (
          <div className="category" id={cat.id} key={cat.id}>
            <div className="cat-head">
              <h3>{cat.label}</h3>
              <span className="count">{cat.items.length} items</span>
            </div>
            <ul>
              {cat.items.map((item) => (
                <li className="item" key={item.name}>
                  <div>
                    <div className="item-head">
                      <h4>{item.name}</h4>
                      <span className={`item-stage stage-${item.stage}`}>{STAGE_LABEL[item.stage]}</span>
                    </div>
                    <p>{item.desc}</p>
                  </div>
                  <a className="link" href={item.href} target="_blank" rel="noopener">
                    View →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <TicketCTA
        id="contact"
        head="Preparation"
        headline={t.ctaHeadline}
        lede="A question about gear or getting ready for a puppy? Happy to answer."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
