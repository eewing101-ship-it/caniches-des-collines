import Image from "next/image";
import { SiteShell } from "../../_components/SiteShell";
import {
  PageHead,
  StatementBand,
  TicketCTA,
  langText,
} from "../../_components/blocks";

export default function AboutUsPageEn() {
  const t = langText.en;
  return (
    <SiteShell
      lang="en"
      currentHref="/en/about-us"
      crumbs={{ trail: "home /", here: "about us" }}
    >
      <section className="page-section">
        <PageHead
          kicker="About us"
          title={<>My <span className="em">story</span><span className="punct">.</span></>}
        />

        <div className="about-spread">
          <aside className="about-portrait">
            <span className="tape-l" aria-hidden />
            <span className="tape-r" aria-hidden />
            <div className="photo photo-swap">
              <Image
                src="/photos/ACC44F6E-D681-4800-9016-40568F7D2BD9.PNG"
                alt="Emma and one of the poodles"
                width={900}
                height={1125}
                className="photo-default"
              />
              <Image
                src="/photos/9B9F938C-3D52-4675-9E6E-B03B1DF3F25F.PNG"
                alt=""
                width={900}
                height={1125}
                className="photo-hover"
                aria-hidden
              />
            </div>
            <p className="caption">The family.</p>
          </aside>

          <div className="about-prose">
            <p className="lead">
              I have always had a passion for animals, and moving out to the Outaouais region in 2024 gave me the grace to finally pursue it fully. I am originally from Montreal and have a background in tech implementation and web development. I got my breeding certification when I settled into the region and Caniches des Collines grew from there.
            </p>

            <p>
              The poodles in my life make sure I take the time to step away from my desk, close my laptop and get outside. They keep the house alive with their bubbly personalities, and I am blessed to be able to breed these unique, clever dogs and help place them with their soul families.
            </p>

            <p className="pullquote">
              They are <span className="em">clever</span> enough to outsmart you and sweet enough that you do not mind<span className="punct">.</span>
            </p>

            <p>
              My girl is still on her way, but the foundation is already in place. Health tested parents, careful pairings, and a home where every puppy is raised with real attention before they ever leave.
            </p>

            <p>
              When you reach out, you will hear from me directly. I like to get to know the families behind every inquiry, and finding the right fit matters just as much to me as it does to you.
            </p>

            <p className="signature">Emma</p>
            <p className="sig-sub">Caniches des Collines</p>
          </div>
        </div>
      </section>

      <StatementBand
        text={
          <>
            Every dog here is part of the{" "}
            <span className="em">family</span>
            <span className="punct">.</span>
          </>
        }
        sig="Caniches des Collines"
      />

      <TicketCTA
        id="contact"
        head="About us"
        headline={t.ctaHeadline}
        lede="Curious about our story or want to ask something else? Happy to chat."
        primary={{ label: t.apply, href: "/en/contact" }}
      />
    </SiteShell>
  );
}
