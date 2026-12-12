import React from "react";

import Layout from "../components/layout.jsx";

export default function About() {
  return (
    <Layout>
      <section className="about-hero cream-dots">
        <div className="about-hero-copy" data-reveal>
          <span className="eyebrow">about</span>
          <h1>
            designer,
            <br />
            communicator
            <br />
            & maker.
          </h1>
          <p>
            I combine strategic communication with interactive digital media,
            approaching design from both the user experience and the story being
            communicated.
          </p>
        </div>

        <div className="about-photo-wrap" data-reveal>
          <img
            src="/images/lilly_shouldersmile.jpeg"
            alt="Lilly Majors outdoors"
            className="about-photo"
          />
          <span className="about-photo-note">Dublin · designer · communicator</span>
        </div>
      </section>

      <section className="about-content-section">
        <div>
          <span className="eyebrow orange">background</span>
          <h2>communication first.</h2>
          <p>
            I completed an MSc in Interactive Digital Media at Trinity College
            Dublin with First Class Honours, following a BA in Strategic
            Communications from Kansas State University.
          </p>
        </div>

        <div>
          <span className="eyebrow orange">experience</span>
          <h2>then interaction.</h2>
          <p>
            My experience spans communications, writing, interactive media,
            teaching and collaborative project work. I am most interested in
            work where visual design, UX thinking and clear project delivery
            overlap.
          </p>
        </div>
      </section>
    </Layout>
  );
}
