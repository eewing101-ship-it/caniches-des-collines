"use client";

import { useState } from "react";
import { Forminit } from "forminit";
import { SiteShell } from "../_components/SiteShell";
import { PageHead, StatementBand } from "../_components/blocks";

const FORM_ID = "vrz4oetnn91";
const forminit = new Forminit({ proxyUrl: "/api/forminit" });

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg(null);
    const formData = new FormData(e.currentTarget);
    const { error } = await forminit.submit(FORM_ID, formData);
    if (error) {
      setStatus("error");
      setErrorMsg(error.message);
      return;
    }
    setStatus("success");
    e.currentTarget.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (status === "success") {
    return (
      <div className="form-success">
        <p className="marker">Reçu</p>
        <h3>Merci pour le <span className="em">message</span><span className="punct">.</span></h3>
        <p className="lede">On vous répond sous 48 heures.</p>
        <button type="button" className="reset" onClick={() => setStatus("idle")}>
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <span className="tape-l" aria-hidden />
      <span className="tape-r" aria-hidden />

      <div className="form-section">
        <p className="num">01</p>
        <h4>Obligatoire</h4>

        <label>Prénom</label>
        <input required name="fi-sender-fullName" type="text" placeholder="Votre prénom" />

        <label>Courriel</label>
        <input required name="fi-sender-email" type="email" placeholder="vous@courriel.com" />

        <label>Téléphone</label>
        <input required name="fi-sender-phone" type="tel" placeholder="514 000 0000" />

        <label>Message</label>
        <textarea
          required
          name="fi-text-reason"
          rows={5}
          placeholder="Votre question, ou ce que vous avez envie de nous dire."
        />
      </div>

      <div className="form-section">
        <p className="num">02</p>
        <h4>Bon à savoir</h4>

        <label>Ville</label>
        <input name="fi-sender-city" type="text" placeholder="Montréal, Ottawa, Gatineau..." />

        <label>Logement</label>
        <select name="fi-select-housing" defaultValue="">
          <option value="">À choisir, si ça s&apos;applique</option>
          <option value="maison">Maison avec cour</option>
          <option value="maison-sans-cour">Maison sans cour</option>
          <option value="condo">Condo ou appartement</option>
          <option value="autre">Autre</option>
        </select>

        <label>Autres animaux</label>
        <input name="fi-text-otherPets" type="text" placeholder="Un chat, un autre chien, aucun..." />

        <label>Rythme de vie</label>
        <select name="fi-select-lifestyle" defaultValue="">
          <option value="">À choisir, si ça s&apos;applique</option>
          <option value="tranquille">Tranquille</option>
          <option value="modere">Modéré</option>
          <option value="actif">Actif</option>
          <option value="tres-actif">Très actif</option>
        </select>

        <label>Pour quand&nbsp;?</label>
        <select name="fi-select-timing" defaultValue="">
          <option value="">À choisir, si ça s&apos;applique</option>
          <option value="septembre-2027">La portée de septembre 2027</option>
          <option value="flexible">Je suis flexible</option>
          <option value="plus-tard">Plus tard cette année</option>
        </select>
      </div>

      {status === "error" && errorMsg && (
        <p className="form-error">{errorMsg}</p>
      )}

      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Envoi…" : "Envoyer le message"}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <SiteShell
      lang="fr"
      currentHref="/contact"
      crumbs={{ trail: "accueil /", here: "nous écrire" }}
    >
      <section className="page-section">
        <PageHead
          title={
            <>
              Dites <span className="em">allô</span><span className="punct">!</span>
            </>
          }
          lede="Promis, on est aussi sympathiques que nos chiens."
        />

        <div className="contact-wrap">
          <div className="contact-info">
            <div className="meta">
              <div className="row">
                <span className="k">Prochaine portée</span>
                <span className="v">Septembre 2027</span>
              </div>
              <div className="row">
                <span className="k">Délai de réponse</span>
                <span className="v">48 heures</span>
              </div>
              <div className="row">
                <span className="k">Où on est</span>
                <span className="v">Outaouais, QC</span>
              </div>
              <div className="row">
                <span className="k">Langue</span>
                <span className="v">Français · Anglais</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <ContactForm />
            <p className="form-sig">À bientôt&nbsp;!</p>
          </div>
        </div>
      </section>

      <StatementBand
        text={
          <>
            Votre chiot part d&apos;ici choyé. C&apos;est un{" "}
            <span className="em" style={{ whiteSpace: "nowrap" }}>non négociable</span>
            <span className="punct">.</span>
          </>
        }
        sig="Caniches des Collines"
      />
    </SiteShell>
  );
}
