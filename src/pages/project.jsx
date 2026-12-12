import React from "react";

import {
  Link,
  useParams
} from "react-router-dom";

import Layout from "../components/layout.jsx";

import {
  projects
} from "../data/projects.js";

export default function Project() {
  const {
    slug
  } =
    useParams();

  const project =
    projects.find(
      (item) =>
        item.slug ===
        slug
    );

  if (!project) {
    return (
      <Layout>
        <section className="page-hero cream-dots">
          <h1>
            Project not found.
          </h1>

          <Link to="/projects">
            back to projects
          </Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>

      <section className="project-detail-hero cream-dots">

        <Link
          to="/projects"
          className="back-link"
        >
          ← all projects
        </Link>

        <span className="eyebrow">
          {project.type}
        </span>

        <h1>
          {project.title}
        </h1>

        <p>
          {project.summary}
        </p>

      </section>


      <section className="case-study">

        <article>
          <span className="eyebrow">
            problem
          </span>

          <h2>
            What was the project
            trying to solve?
          </h2>

          <p>
            Add the specific project
            problem here.
          </p>
        </article>


        <article>
          <span className="eyebrow">
            process
          </span>

          <h2>
            How did I approach it?
          </h2>

          <p>
            Add your research,
            planning, prototyping and
            iteration process here.
          </p>
        </article>


        <article>
          <span className="eyebrow">
            decisions
          </span>

          <h2>
            What decisions mattered?
          </h2>

          <p>
            Explain the design and
            project decisions that
            changed the final work.
          </p>
        </article>


        <article>
          <span className="eyebrow">
            outcome
          </span>

          <h2>
            What happened?
          </h2>

          <p>
            Add the outcome,
            evaluation and what you
            learned.
          </p>
        </article>

      </section>

    </Layout>
  );
}