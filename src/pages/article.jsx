import React from "react";

import {
  Link,
  useParams
} from "react-router-dom";

import Layout from "../components/layout.jsx";

import {
  writingArticles
} from "../data/writing.js";

import "./writing.css";


export default function Article() {
  const {
    slug
  } =
    useParams();


  const article =
    writingArticles.find(
      (
        item
      ) =>
        item.slug ===
        slug
    );


  if (!article) {
    return (
      <Layout>

        <main className="article-page article-not-found">

          <h1>
            Article not found.
          </h1>


          <Link to="/writing">
            Back to writing
          </Link>

        </main>

      </Layout>
    );
  }


  return (
    <Layout>

      <article className="article-page">

        <header className="article-header">

          <Link
            to="/writing"
            className="article-back"
          >
            Writing
          </Link>


          <span>
            {article.category}
          </span>


          <h1>
            {article.title}
          </h1>


          <p>
            {article.excerpt}
          </p>

        </header>


        <figure className="article-hero-image">

          <img
            src={
              article.image
            }
            alt=""
          />

        </figure>


        <div className="article-body">

          {article.content.map(
            (
              paragraph,
              index
            ) => (

              <p key={index}>
                {paragraph}
              </p>

            )
          )}

        </div>

      </article>

    </Layout>
  );
}