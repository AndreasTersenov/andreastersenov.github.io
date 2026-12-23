"use client";

import { useState } from "react";
import PageFade from "../components/PageFade";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import { site } from "../lib/site";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // The site is static, so there is no server to post to: open the visitor's
  // mail app with the message filled in.
  const compose = () => {
    const subject = `Website message from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <PageFade>
      <section className="section">
        <div className="container-1200">
          <SectionHeader title="Get in touch" />

          <p style={{ maxWidth: 620, margin: "-16px 0 32px" }}>
            I&apos;m open to research collaborations, talks, and conversations with industry teams
            working on probabilistic ML, scientific inference, and large-scale data.
          </p>

          <Reveal stagger={0.1}>
            <div className="contact-grid">
              <form
                className="contact-form"
                data-reveal
                onSubmit={(e) => {
                  e.preventDefault();
                  compose();
                }}
              >
                <div>
                  <label htmlFor="c-name">Your name</label>
                  <input
                    id="c-name"
                    required
                    className="input"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Researcher"
                  />
                </div>
                <div>
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    required
                    className="input"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@university.edu"
                  />
                </div>
                <div>
                  <label htmlFor="c-message">Message</label>
                  <textarea
                    id="c-message"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="A few sentences about what you'd like to chat about."
                  />
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <button className="btn btn-primary" type="submit">
                    Open in your email app
                  </button>
                  <span className="caption">Or write to {site.email}</span>
                </div>
              </form>

              <div className="contact-info" data-reveal>
                <div className="item">
                  <span className="lbl">Email</span>
                  <span className="val">
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </span>
                </div>
                <div className="item">
                  <span className="lbl">GitHub</span>
                  <span className="val">
                    <a href="https://github.com/AndreasTersenov" target="_blank" rel="noreferrer">
                      @AndreasTersenov
                    </a>
                  </span>
                </div>
                <div className="item">
                  <span className="lbl">LinkedIn</span>
                  <span className="val">
                    <a href={site.linkedin} target="_blank" rel="noreferrer">Andreas Tersenov</a>
                  </span>
                </div>
                <div className="item">
                  <span className="lbl">ORCID</span>
                  <span className="val">
                    <a href="https://orcid.org/0009-0007-5348-6701" target="_blank" rel="noreferrer">
                      0009-0007-5348-6701
                    </a>
                  </span>
                </div>
                <div className="item">
                  <span className="lbl">Based in</span>
                  <span className="val">{site.location}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageFade>
  );
}
