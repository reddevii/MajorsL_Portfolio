import React from "react";

import {
  Link
} from "react-router-dom";

import Layout from "../components/layout.jsx";

import {
  writingArticles
} from "../data/writing.js";

import "./writing.css";


export default function Writing() {
  return (
    <Layout>

      <main className="writing-page">

        <header className="writing-page-header">

          <span className="eyebrow">
            articles &amp; research
          </span>


          <h1>
            Writing
          </h1>

        </header>


        <div className="writing-page-grid">

          {writingArticles.map(
            (
              article
            ) => (

              <Link
                key={
                  article.slug
                }
                to={`/writing/${article.slug}`}
                className="writing-page-card"
              >

                <div className="writing-page-card-image">

                  <img
                    src={
                      article.image
                    }
                    alt=""
                  />

                </div>


                <div className="writing-page-card-copy">

                  <small>
                    {article.category}
                  </small>


                  <h2>
                    {article.title}
                  </h2>


                  <p>
                    {article.excerpt}
                  </p>

                </div>

              </Link>

            )
          )}

        </div>

      </main>

    </Layout>
  );
}