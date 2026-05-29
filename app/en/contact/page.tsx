"use client";

import { useState } from "react";
import { Forminit } from "forminit";
import { SiteShell } from "../../_components/SiteShell";
import { PageHead, StatementBand } from "../../_components/blocks";

const FORM_ID = "vrz4oetnn91";
const forminit = new Forminit({ proxyUrl: "/api/forminit" });

function ContactFormEn() {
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
        <p className="marker">Received</p>
        <h3>Thanks for the <span className="em">note</span><span className="punct">.</span></h3>
        <p className="lede">We&apos;ll reply within 48 hours.</p>
        <button type="button" className="reset" onClick={() => setStatus("idle")}>
          Send another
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
        <h4>Required</h4>

        <label>First name</label>
        <input required name="fi-sender-fullName" type="text" placeholder="Your first name" />

        <label>Email</label>
        <input required name="fi-sender-email" type="email" placeholder="you@email.com" />

        <label>Phone</label>
        <input required name="fi-sender-phone" type="tel" placeholder="514 000 0000" />

        <label>Message</label>
        <textarea
          required
          name="fi-text-reason"
          rows={5}
          placeholder="Your question or what you'd like to tell us."
        />
      </div>

      <div className="form-section">
        <p className="num">02</p>
        <h4>Nice to have</h4>

        <label>City</label>
        <input name="fi-sender-city" type="text" placeholder="Montreal, Ottawa, Gatineau..." />

        <label>Home</label>
        <select name="fi-select-housing" defaultValue="">
          <option value="">Choose if relevant</option>
          <option value="maison">House with a yard</option>
          <option value="maison-sans-cour">House without a yard</option>
          <option value="condo">Condo or apartment</option>
          <option value="autre">Other</option>
        </select>

        <label>Other animals</label>
        <input name="fi-text-otherPets" type="text" placeholder="A cat, another dog, none..." />

        <label>Lifestyle</label>
        <select name="fi-select-lifestyle" defaultValue="">
          <option value="">Choose if relevant</option>
          <option value="tranquille">Quiet</option>
          <option value="modere">Moderate</option>
          <option value="actif">Active</option>
          <option value="tres-actif">Very active</option>
        </select>

        <label>When</label>
        <select name="fi-select-timing" defaultValue="">
          <option value="">Choose if relevant</option>
          <option value="septembre-2027">September 2027 litter</option>
          <option value="flexible">Flexible</option>
          <option value="plus-tard">Later in the year</option>
        </select>
      </div>

      {status === "error" && errorMsg && (
        <p className="form-error">{errorMsg}</p>
      )}

      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send the note"}
      </button>
    </form>
  );
}

export default function ContactPageEn() {
  return (
    <SiteShell
      lang="en"
      currentHref="/en/contact"
      crumbs={{ trail: "home /", here: "contact" }}
    >
      <section className="page-section">
        <PageHead
          title={
            <>
              Say <span className="em">hi</span><span className="punct">!</span>
            </>
          }
          lede="We promise we're as friendly as our dogs."
        />

        <div className="contact-wrap">
          <div className="contact-info">
            <div className="meta">
              <div className="row">
                <span className="k">Next litter</span>
                <span className="v">September 2027</span>
              </div>
              <div className="row">
                <span className="k">Reply time</span>
                <span className="v">48 hours</span>
              </div>
              <div className="row">
                <span className="k">Where we are</span>
                <span className="v">Outaouais, QC</span>
              </div>
              <div className="row">
                <span className="k">Language</span>
                <span className="v">French · English</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <ContactFormEn />
            <p className="form-sig">Talk soon!</p>
          </div>
        </div>
      </section>

      <StatementBand
        text={
          <>
            Your puppy leaves here spoiled. That is a{" "}
            <span className="em" style={{ whiteSpace: "nowrap" }}>non-negotiable</span>
            <span className="punct">.</span>
          </>
        }
        sig="Caniches des Collines"
      />
    </SiteShell>
  );
}
