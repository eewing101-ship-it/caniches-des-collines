import Image from "next/image";
import { SiteShell } from "../_components/SiteShell";
import {
  PageHead,
  StatementBand,
  TicketCTA,
  langText,
} from "../_components/blocks";

export default function QuiSommesNousPage() {
  const t = langText.fr;
  return (
    <SiteShell
      lang="fr"
      currentHref="/qui-sommes-nous"
      crumbs={{ trail: "accueil /", here: "qui sommes-nous" }}
    >
      <section className="page-section">
        <PageHead
          kicker="Qui sommes-nous"
          title={<>Mon <span className="em">histoire</span><span className="punct">.</span></>}
        />

        <div className="about-spread">
          <aside className="about-portrait">
            <span className="tape-l" aria-hidden />
            <span className="tape-r" aria-hidden />
            <div className="photo photo-swap">
              <Image
                src="/photos/ACC44F6E-D681-4800-9016-40568F7D2BD9.PNG"
                alt="Emma et un des caniches"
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
            <p className="caption">La famille.</p>
          </aside>

          <div className="about-prose">
            <p className="lead">
              J&apos;ai toujours eu une passion pour les animaux, et m&apos;établir dans l&apos;Outaouais en 2024 m&apos;a enfin donné l&apos;espace pour la vivre à fond. Je viens de Montréal et j&apos;ai un parcours en implantation technologique et en développement web. C&apos;est en m&apos;installant dans la région que j&apos;ai obtenu ma certification d&apos;éleveuse, et c&apos;est de là qu&apos;est née Caniches des Collines.
            </p>

            <p>
              Les caniches qui partagent ma vie veillent à ce que je prenne le temps de m&apos;éloigner de mon bureau, de fermer mon portable et d&apos;aller prendre l&apos;air. Ils mettent de la vie dans la maison avec leur petit caractère pétillant, et je me sens privilégiée de pouvoir élever ces chiens uniques et brillants, puis d&apos;aider à les placer dans la famille qui leur est destinée.
            </p>

            <p className="pullquote">
              Ils sont assez <span className="em">intelligents</span> pour vous déjouer et assez doux pour que ça ne vous dérange pas<span className="punct">.</span>
            </p>

            <p>
              Ma chienne s&apos;en vient, mais les bases sont déjà bien en place. Des parents dépistés pour la santé, des accouplements pensés avec soin, et une maison où chaque chiot reçoit une vraie attention avant son départ.
            </p>

            <p>
              Quand vous nous écrivez, c&apos;est moi qui vous réponds, directement. J&apos;aime apprendre à connaître les familles derrière chaque demande, et trouver le bon jumelage compte autant pour moi que pour vous.
            </p>

            <p className="signature">Emma</p>
            <p className="sig-sub">Caniches des Collines</p>
          </div>
        </div>
      </section>

      <StatementBand
        text={
          <>
            Chaque chien ici fait partie de la{" "}
            <span className="em">famille</span>
            <span className="punct">.</span>
          </>
        }
        sig="Caniches des Collines"
      />

      <TicketCTA
        id="contact"
        head="Qui sommes-nous"
        headline={t.ctaHeadline}
        lede="Curieux d'en savoir plus sur nous, ou une autre question en tête ? On serait ravis d'en jaser."
        primary={{ label: t.apply, href: "/contact" }}
      />
    </SiteShell>
  );
}
