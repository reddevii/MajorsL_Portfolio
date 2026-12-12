import React from "react";

import Layout from "../components/layout.jsx";

export default function Contact() {
  return (
    <Layout>

      <section className="contact-page">

        <div>
          <span className="eyebrow cream">
            contact
          </span>

          <h1>
            let's
            talk.
          </h1>

          <p>
            For opportunities,
            collaborations or just to
            say hello.
          </p>
        </div>


        <div className="contact-options">

          <a href="mailto:lilly.majors@gmail.com">
            <span>
              email
            </span>

            <strong>
              lilly.majors@gmail.com
            </strong>

            <b>↗</b>
          </a>


          <a
            href="https://www.linkedin.com/in/lilly-majors-0a1413186"
            target="_blank"
            rel="noreferrer"
          >
            <span>
              linkedin
            </span>

            <strong>
              connect with me
            </strong>

            <b>↗</b>
          </a>


          <a
            href="https://github.com/reddevii"
            target="_blank"
            rel="noreferrer"
          >
            <span>
              github
            </span>

            <strong>
              reddevii
            </strong>

            <b>↗</b>
          </a>

        </div>

      </section>

    </Layout>
  );
}