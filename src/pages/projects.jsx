import React from "react";

import {
  Link
} from "react-router-dom";

import Layout from "../components/layout.jsx";

import {
  projects
} from "../data/projects.js";

export default function Projects() {
  return (
    <Layout>

      <section className="page-hero cream-dots">

        <span className="eyebrow">
          work
        </span>

        <h1>
          selected
          <br />
          projects.
        </h1>

        <p>
          UX/UI, interactive media,
          communication and project
          work.
        </p>

      </section>


      <section className="project-list cream-dots">

        {projects.map(
          (project) => (
            <Link
              key={
                project.slug
              }
              to={`/project/${project.slug}`}
              className="project-list-item"
            >
              <span>
                {
                  project.number
                }
              </span>

              <div>
                <small>
                  {
                    project.type
                  }
                </small>

                <h2>
                  {
                    project.title
                  }
                </h2>

                <p>
                  {
                    project.summary
                  }
                </p>
              </div>

              <strong>
                ↗
              </strong>
            </Link>
          )
        )}

      </section>

    </Layout>
  );
}