import React, {
  useEffect,
  useMemo,
  useState
} from "react";

import { Link } from "react-router-dom";

import Layout from "../components/layout.jsx";
import DotField from "../components/dotfield.jsx";
import HaloReel from "../components/haloreel.jsx";
import WritingParallax from "../components/writingparallax.jsx";

import { projects } from "../data/projects.js";
import { writingArticles } from "../data/writing.js";


const createWords = [
  "Digital Designs",
  "Websites",
  "Interfaces",
  "Illustrations",
  "Visual Stories",
  "Interactive Experiences"
];


/*
  These files live physically inside:

  public/images/

  In Vite, public files are referenced from the root,
  so public/images/example.jpg becomes /images/example.jpg.
*/

const galleryImages = [
  "/public/images/Idm1 copy.jpeg",
  "/public/images/Idm2 copy.jpeg",
  "/public/images/Idm3 copy.jpeg",
  "/public/images/Idm4 copy.jpeg",
  "/public/images/Idm5 copy.jpeg",
  "/public/images/Idm6 copy.jpeg",
  "/public/images/Idm7 copy.jpeg",
  "/public/images/Idm8 copy.jpeg"
];


export default function Home() {
  const [wordIndex, setWordIndex] =
    useState(0);


  useEffect(() => {
    const interval =
      window.setInterval(() => {
        setWordIndex(
          (current) =>
            (current + 1) %
            createWords.length
        );
      }, 2300);


    return () => {
      window.clearInterval(
        interval
      );
    };
  }, []);


  /*
    Randomise the gallery images once,
    then connect each one to one of
    the existing projects.
  */

  const reelItems =
    useMemo(() => {
      const shuffledImages =
        [...galleryImages].sort(
          () =>
            Math.random() -
            0.5
        );


      if (!projects.length) {
        return shuffledImages.map(
          (src) => ({
            src,
            alt:
              "Portfolio project",

            title:
              "Project",

            href:
              "/projects"
          })
        );
      }


      return shuffledImages.map(
        (
          src,
          index
        ) => {
          const project =
            projects[
              index %
              projects.length
            ];


          return {
            src,

            alt:
              project?.title ||
              "Portfolio project",

            title:
              project?.title ||
              "Project",

            href:
              project?.slug
                ? `/project/${project.slug}`
                : "/projects"
          };
        }
      );
    }, []);


  return (
    <Layout home>

      {/* =====================================================
          HERO
      ====================================================== */}

      <section
        className="hero hero-new"
        id="top"
      >

        <div className="hero-stage hero-new-stage">

          <img
            className="hero-photo hero-new-photo"
            src="/images/lilly_cards.jpeg"
            alt="Lilly Majors looking at cards and artwork"
          />


          <div
            className="hero-new-shade"
            aria-hidden="true"
          />


          <div
            className="hero-dots hero-new-dots"
            aria-hidden="true"
          >

            <DotField
              dotRadius={1.5}
              dotSpacing={22}
              bulgeStrength={16}
              glowRadius={0}
              sparkle={false}
              waveAmplitude={0}
              cursorRadius={125}
              cursorForce={0.025}
              bulgeOnly
              gradientFrom="rgba(245, 240, 231, 0.50)"
              gradientTo="rgba(239, 77, 46, 0.32)"
              glowColor="#ef4d2e"
            />

          </div>


          <div className="hero-new-content">

            <div className="hero-title-group">

              <p className="hero-intro hero-new-intro">
                HELLO, I&apos;M
              </p>


              <h1 className="hero-name hero-new-name">

                <span className="hero-name-line hero-name-lilly">
                  LILLY
                </span>


                <span className="hero-name-line hero-name-majors">
                  MAJORS
                </span>

              </h1>

            </div>


            <div className="hero-create hero-new-create">

              <span className="hero-create-label hero-new-create-label">
                I create
              </span>


              <span
                key={
                  createWords[
                    wordIndex
                  ]
                }
                className="hero-create-word hero-new-create-word"
              >
                {
                  createWords[
                    wordIndex
                  ]
                }
              </span>

            </div>

          </div>

        </div>


        <a
          href="#work"
          className="hero-scroll-circle hero-new-scroll"
          aria-label="Scroll to selected work"
        >

          <svg
            className="hero-scroll-svg"
            viewBox="0 0 80 80"
            aria-hidden="true"
          >

            <path
              d="
                M42 6
                C61 7 74 19 75 38
                C76 57 62 73 43 74
                C23 75 7 62 6 43
                C4 24 17 9 36 7
                C38 7 40 7 42 6Z
              "
              fill="#f5f0e7"
              stroke="#ef4d2e"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />


            <path
              d="M34 5 C39 4 45 5 50 8"
              fill="none"
              stroke="#ef4d2e"
              strokeWidth="4.5"
              strokeLinecap="round"
            />


            <path
              d="M40 23 C40 32 40 41 40 52"
              fill="none"
              stroke="#ef4d2e"
              strokeWidth="4.5"
              strokeLinecap="round"
            />


            <path
              d="M29 45 C34 50 37 54 40 58 C44 54 48 50 52 45"
              fill="none"
              stroke="#ef4d2e"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

          </svg>

        </a>

      </section>



      {/* =====================================================
          SELECTED WORKS
      ====================================================== */}

      <section
        className="selected-projects"
        id="work"
      >

        <div className="selected-projects-reel">

          <HaloReel
            items={reelItems}
            cardWidth={190}
            cardHeight={250}
            minScale={0.42}
            radiusXRatio={0.40}
            centerXRatio={0.19}
            radiusYRatio={0.32}
            holdDuration={1400}
            stepDuration={700}
            spread={1.04}
          />


          <p className="reel-instruction">
            click + drag to explore
          </p>

        </div>


        <div className="selected-projects-copy">

          <h2 aria-label="Selected Works">
            Selected Works
          </h2>


          <Link
            to="/projects"
            className="selected-projects-all"
          >
            View All
          </Link>

        </div>

      </section>



      {/* =====================================================
          WRITING
      ====================================================== */}

      <WritingParallax
        articles={writingArticles}
      />



      {/* =====================================================
          PROCESS
      ====================================================== */}

      <section className="process-section">

        <div className="process-intro">

          <div>

            <span className="eyebrow">
              how i work
            </span>


            <h2>
              More than the final screen.
            </h2>

          </div>


          <p>
            My case studies focus on the
            reasoning behind the work:
            what needed to be solved,
            how the project developed,
            why decisions were made and
            what was ultimately delivered.
          </p>

        </div>


        <div className="process-grid">

          <article className="process-card">

            <span className="process-number">
              01
            </span>


            <h3>
              problem
            </h3>


            <p>
              Understand the audience,
              context, constraints and
              what the project actually
              needs to achieve.
            </p>

          </article>


          <article className="process-card">

            <span className="process-number">
              02
            </span>


            <h3>
              process
            </h3>


            <p>
              Research, organise,
              prototype and explore
              possible directions.
            </p>

          </article>


          <article className="process-card">

            <span className="process-number">
              03
            </span>


            <h3>
              decisions
            </h3>


            <p>
              Explain the reasoning
              behind structure,
              interaction and visual
              choices.
            </p>

          </article>


          <article className="process-card">

            <span className="process-number">
              04
            </span>


            <h3>
              outcome
            </h3>


            <p>
              Show what was delivered,
              what changed and what was
              learned through the project.
            </p>

          </article>

        </div>

      </section>



      {/* =====================================================
          QUALIFICATIONS
      ====================================================== */}

      <section className="qualification-section cream-dots">

        <div className="section-header-row">

          <div>

            <span className="eyebrow">
              qualifications
            </span>


            <h2>
              Communication meets
              technology.
            </h2>

          </div>

        </div>


        <div className="qualification-grid">

          <article className="qualification-card">

            <small>
              education
            </small>


            <h3>
              MSc Interactive Digital Media
            </h3>


            <p>
              Trinity College Dublin
            </p>


            <p>
              First Class Honours
            </p>

          </article>


          <article className="qualification-card">

            <small>
              education
            </small>


            <h3>
              BA Strategic Communications
            </h3>


            <p>
              Kansas State University
            </p>

          </article>


          <article className="qualification-card">

            <small>
              tools
            </small>


            <p className="tool-list">
              Figma · HTML · CSS · JavaScript ·
              Blender · Processing · Twine ·
              Premiere Pro · Audition · GitHub ·
              VS Code
            </p>

          </article>

        </div>

      </section>



      {/* =====================================================
          CONTACT
      ====================================================== */}

      <section className="contact-strip">

        <div>

          <span className="eyebrow cream">
            contact
          </span>


          <h2>
            Let&apos;s make
            something good.
          </h2>

        </div>


        <Link
          to="/contact"
          className="contact-link"
        >
          contact me
        </Link>

      </section>

    </Layout>
  );
}