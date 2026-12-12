import React, {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import "./writingparallax.css";


/* =========================================================
   CAROUSEL SETTINGS
========================================================= */

const VISIBLE_OFFSETS = [
  -3,
  -2,
  -1,
  0,
  1,
  2,
  3
];


const SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 26,
  mass: 0.75
};


/*
  Each homepage article stays
  active for 3.5 seconds total.
*/

const AUTOPLAY_DURATION = 3500;



/* =========================================================
   IMAGE PATH HELPER

   Your writing.js stores paths like:

   /public/images/ldm1 copy.jpeg

   Your files physically live inside:

   public/images/

   Vite serves everything inside public/
   from the root of the website.

   So the browser needs:

   /images/ldm1 copy.jpeg

   This helper converts the path only
   when displaying the image.
========================================================= */

function getImageSrc(image = "") {
  if (!image) {
    return "";
  }


  if (
    image.startsWith(
      "/public/"
    )
  ) {
    return image.replace(
      "/public",
      ""
    );
  }


  return image;
}



/* =========================================================
   COMPONENT
========================================================= */

export default function WritingParallax({
  articles = []
}) {

  /* =======================================================
     REFS
  ======================================================= */

  const sectionRef =
    useRef(null);


  const timerFrameRef =
    useRef(null);


  const timerStartRef =
    useRef(null);



  /* =======================================================
     STATE
  ======================================================= */

  const [
    page,
    setPage
  ] = useState(0);


  const [
    progress,
    setProgress
  ] = useState(0);


  const [
    tier,
    setTier
  ] = useState(
    "desktop"
  );


  const [
    viewportWidth,
    setViewportWidth
  ] = useState(
    typeof window !==
      "undefined"
      ? window.innerWidth
      : 1200
  );



  /* =======================================================
     HOMEPAGE ARTICLES

     Only articles marked:

     featured: true

     are shown here.

     If for some reason no featured
     articles exist, it falls back to
     the first 6 articles.
  ======================================================= */

  const featuredArticles =
    articles.filter(
      (article) =>
        article.featured ===
        true
    );


  const items =
    featuredArticles.length
      ? featuredArticles.slice(
          0,
          6
        )
      : articles.slice(
          0,
          6
        );


  const total =
    items.length;



  /* =======================================================
     CURRENT ACTIVE ARTICLE
  ======================================================= */

  const activeIndex =
    total > 0
      ? (
          (
            page %
            total
          ) +
          total
        ) %
        total
      : 0;



  /* =======================================================
     RESPONSIVE SIZE
  ======================================================= */

  useEffect(() => {

    const handleResize =
      () => {

        const width =
          window.innerWidth;


        setViewportWidth(
          width
        );


        if (
          width < 700
        ) {
          setTier(
            "mobile"
          );
        }

        else if (
          width < 1050
        ) {
          setTier(
            "tablet"
          );
        }

        else {
          setTier(
            "desktop"
          );
        }
      };


    handleResize();


    window.addEventListener(
      "resize",
      handleResize
    );


    return () => {

      window.removeEventListener(
        "resize",
        handleResize
      );

    };

  }, []);



  /* =======================================================
     SUBTLE SECTION PARALLAX

     This only moves the overall
     carousel slightly on scroll.

     It does NOT control the cards.
  ======================================================= */

  useEffect(() => {

    const section =
      sectionRef.current;


    if (!section) {
      return;
    }


    let frame =
      null;


    const update =
      () => {

        frame =
          null;


        const rect =
          section.getBoundingClientRect();


        const sectionCenter =
          rect.top +
          rect.height / 2;


        const viewportCenter =
          window.innerHeight /
          2;


        const difference =
          sectionCenter -
          viewportCenter;


        const offset =
          Math.max(
            -28,
            Math.min(
              28,
              difference *
                -0.035
            )
          );


        section.style.setProperty(
          "--writing-parallax",
          `${offset}px`
        );

      };


    const handleScroll =
      () => {

        if (
          frame !== null
        ) {
          return;
        }


        frame =
          window.requestAnimationFrame(
            update
          );

      };


    update();


    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true
      }
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );


      if (
        frame !== null
      ) {
        window.cancelAnimationFrame(
          frame
        );
      }

    };

  }, []);



  /* =======================================================
     RESET TIMER

     Used whenever the visitor manually
     chooses another article.
  ======================================================= */

  const resetAutoplay =
    useCallback(
      () => {

        timerStartRef.current =
          performance.now();


        setProgress(
          0
        );

      },
      []
    );



  /* =======================================================
     AUTOPLAY TIMER

     3.5 seconds total per card.

     Does NOT pause on hover.

     The same timing controls:
     - article switching
     - orange tracker
     - countdown
  ======================================================= */

  useEffect(() => {

    if (
      total <= 1
    ) {
      setProgress(
        0
      );

      return;
    }


    timerStartRef.current =
      performance.now();


    const tick =
      (now) => {

        if (
          timerStartRef.current ===
          null
        ) {
          timerStartRef.current =
            now;
        }


        const elapsed =
          now -
          timerStartRef.current;


        const percentage =
          Math.min(
            (
              elapsed /
              AUTOPLAY_DURATION
            ) *
              100,
            100
          );


        setProgress(
          percentage
        );


        /*
          Time is up.

          Move exactly one article
          forward and immediately
          begin another 3.5 second
          cycle.
        */

        if (
          elapsed >=
          AUTOPLAY_DURATION
        ) {

          setPage(
            (current) =>
              current + 1
          );


          timerStartRef.current =
            now;


          setProgress(
            0
          );

        }


        timerFrameRef.current =
          window.requestAnimationFrame(
            tick
          );

      };


    timerFrameRef.current =
      window.requestAnimationFrame(
        tick
      );


    return () => {

      if (
        timerFrameRef.current !==
        null
      ) {

        window.cancelAnimationFrame(
          timerFrameRef.current
        );

      }

    };

  }, [total]);



  /* =======================================================
     CLICK SIDE CARD
  ======================================================= */

  const selectOffset =
    useCallback(
      (offset) => {

        if (
          offset === 0
        ) {
          return;
        }


        resetAutoplay();


        setPage(
          (current) =>
            current +
            offset
        );

      },
      [
        resetAutoplay
      ]
    );



  /* =======================================================
     CLICK TRACKER DOT
  ======================================================= */

  const selectIndex =
    useCallback(
      (index) => {

        if (
          !total
        ) {
          return;
        }


        let difference =
          index -
          activeIndex;


        /*
          Take the shortest route
          through the circular carousel.
        */

        if (
          difference >
          total / 2
        ) {

          difference -=
            total;

        }

        else if (
          difference <
          -total / 2
        ) {

          difference +=
            total;

        }


        resetAutoplay();


        setPage(
          (current) =>
            current +
            difference
        );

      },
      [
        activeIndex,
        total,
        resetAutoplay
      ]
    );



  /* =======================================================
     KEYBOARD NAVIGATION
  ======================================================= */

  const handleKeyDown =
    (event) => {

      if (
        event.key ===
        "ArrowLeft"
      ) {

        event.preventDefault();


        resetAutoplay();


        setPage(
          (current) =>
            current - 1
        );

      }


      if (
        event.key ===
        "ArrowRight"
      ) {

        event.preventDefault();


        resetAutoplay();


        setPage(
          (current) =>
            current + 1
        );

      }

    };



  /* =======================================================
     CARD POSITIONING
  ======================================================= */

  const getVariant =
    (offset) => {

      /* ===================================================
         MOBILE
      =================================================== */

      if (
        tier ===
        "mobile"
      ) {

        const activeWidth =
          Math.min(
            330,
            viewportWidth -
              42
          );


        const activeHeight =
          430;



        /* ACTIVE */

        if (
          offset === 0
        ) {

          return {
            x:
              -activeWidth /
              2,

            y:
              -activeHeight /
              2,

            width:
              activeWidth,

            height:
              activeHeight,

            opacity:
              1,

            zIndex:
              50,

            pointerEvents:
              "auto"
          };

        }



        /* LEFT */

        if (
          offset === -1
        ) {

          return {
            x:
              -activeWidth /
                2 -
              52,

            y:
              -165,

            width:
              42,

            height:
              330,

            opacity:
              1,

            zIndex:
              80,

            pointerEvents:
              "auto"
          };

        }



        /* RIGHT */

        if (
          offset === 1
        ) {

          return {
            x:
              activeWidth /
                2 +
              10,

            y:
              -165,

            width:
              42,

            height:
              330,

            opacity:
              1,

            zIndex:
              80,

            pointerEvents:
              "auto"
          };

        }



        /* HIDE DISTANT CARDS */

        return {
          x:
            offset < 0
              ? -500
              : 500,

          y:
            -100,

          width:
            35,

          height:
            200,

          opacity:
            0,

          zIndex:
            0,

          pointerEvents:
            "none"
        };

      }



      /* ===================================================
         TABLET
      =================================================== */

      if (
        tier ===
        "tablet"
      ) {

        switch (
          offset
        ) {

          case 0:
            return {
              x:
                -260,

              y:
                -195,

              width:
                520,

              height:
                390,

              opacity:
                1,

              zIndex:
                50,

              pointerEvents:
                "auto"
            };


          case -1:
            return {
              x:
                -370,

              y:
                -150,

              width:
                90,

              height:
                300,

              opacity:
                1,

              zIndex:
                90,

              pointerEvents:
                "auto"
            };


          case 1:
            return {
              x:
                280,

              y:
                -150,

              width:
                90,

              height:
                300,

              opacity:
                1,

              zIndex:
                90,

              pointerEvents:
                "auto"
            };


          case -2:
            return {
              x:
                -440,

              y:
                -110,

              width:
                55,

              height:
                220,

              opacity:
                0.9,

              zIndex:
                80,

              pointerEvents:
                "auto"
            };


          case 2:
            return {
              x:
                385,

              y:
                -110,

              width:
                55,

              height:
                220,

              opacity:
                0.9,

              zIndex:
                80,

              pointerEvents:
                "auto"
            };


          case -3:
            return {
              x:
                -500,

              y:
                -80,

              width:
                38,

              height:
                160,

              opacity:
                0.7,

              zIndex:
                70,

              pointerEvents:
                "auto"
            };


          case 3:
            return {
              x:
                462,

              y:
                -80,

              width:
                38,

              height:
                160,

              opacity:
                0.7,

              zIndex:
                70,

              pointerEvents:
                "auto"
            };


          default:
            return {
              x:
                0,

              y:
                0,

              width:
                0,

              height:
                0,

              opacity:
                0,

              pointerEvents:
                "none"
            };

        }

      }



      /* ===================================================
         DESKTOP

         STRAIGHT / CENTERED LAYOUT
      =================================================== */

      switch (
        offset
      ) {

        /* ACTIVE */

        case 0:
          return {
            x:
              -325,

            y:
              -210,

            width:
              650,

            height:
              420,

            opacity:
              1,

            zIndex:
              50,

            pointerEvents:
              "auto"
          };


        /* LARGE LEFT */

        case -1:
          return {
            x:
              -485,

            y:
              -165,

            width:
              135,

            height:
              330,

            opacity:
              1,

            zIndex:
              100,

            pointerEvents:
              "auto"
          };


        /* LARGE RIGHT */

        case 1:
          return {
            x:
              350,

            y:
              -165,

            width:
              135,

            height:
              330,

            opacity:
              1,

            zIndex:
              100,

            pointerEvents:
              "auto"
          };


        /* MEDIUM LEFT */

        case -2:
          return {
            x:
              -590,

            y:
              -125,

            width:
              82,

            height:
              250,

            opacity:
              0.92,

            zIndex:
              90,

            pointerEvents:
              "auto"
          };


        /* MEDIUM RIGHT */

        case 2:
          return {
            x:
              508,

            y:
              -125,

            width:
              82,

            height:
              250,

            opacity:
              0.92,

            zIndex:
              90,

            pointerEvents:
              "auto"
          };


        /* SMALL LEFT */

        case -3:
          return {
            x:
              -665,

            y:
              -90,

            width:
              54,

            height:
              180,

            opacity:
              0.72,

            zIndex:
              80,

            pointerEvents:
              "auto"
          };


        /* SMALL RIGHT */

        case 3:
          return {
            x:
              611,

            y:
              -90,

            width:
              54,

            height:
              180,

            opacity:
              0.72,

            zIndex:
              80,

            pointerEvents:
              "auto"
          };


        default:
          return {
            x:
              0,

            y:
              0,

            width:
              0,

            height:
              0,

            opacity:
              0,

            zIndex:
              0,

            pointerEvents:
              "none"
          };

      }

    };



  /* =======================================================
     TIMER TEXT

     3.5 → 0.0
  ======================================================= */

  const remainingTime =
    Math.max(
      0,
      (
        AUTOPLAY_DURATION *
        (
          1 -
          progress /
            100
        )
      ) /
        1000
    ).toFixed(
      1
    );



  /* =======================================================
     NO ARTICLES
  ======================================================= */

  if (
    total === 0
  ) {
    return null;
  }



  /* =======================================================
     RENDER
  ======================================================= */

  return (

    <section
      ref={
        sectionRef
      }
      className="writing-parallax-section"
      id="writing"
    >

      {/* ===================================================
          TITLE
      =================================================== */}

      <header className="writing-parallax-header">

        <h2>
          Writing
        </h2>

      </header>



      {/* ===================================================
          CONNECTED CAROUSEL
      =================================================== */}

      <div
        className="writing-connected-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured writing"
        tabIndex={0}
        onKeyDown={
          handleKeyDown
        }
      >

        <div className="writing-carousel-stage">

          {VISIBLE_OFFSETS.map(
            (
              offset
            ) => {

              const virtualIndex =
                page +
                offset;


              const itemIndex =
                (
                  (
                    virtualIndex %
                    total
                  ) +
                  total
                ) %
                total;


              const article =
                items[
                  itemIndex
                ];


              const isActive =
                offset === 0;


              const imageSrc =
                getImageSrc(
                  article.image
                );


              const articleId =
                article.id ||
                article.slug;



              return (

                <motion.article
                  key={
                    virtualIndex
                  }
                  className={`writing-connected-card ${
                    isActive
                      ? "is-active"
                      : "is-side"
                  }`}
                  initial={
                    false
                  }
                  animate={
                    getVariant(
                      offset
                    )
                  }
                  transition={
                    SPRING
                  }
                  style={{
                    position:
                      "absolute",

                    left:
                      "50%",

                    top:
                      "50%"
                  }}
                  onClick={() => {

                    if (
                      !isActive
                    ) {

                      selectOffset(
                        offset
                      );

                    }

                  }}
                >

                  {/* =========================================
                      SIDE CARD IMAGE
                  ========================================= */}

                  <motion.div
                    className="writing-side-image"
                    initial={
                      false
                    }
                    animate={{
                      opacity:
                        isActive
                          ? 0
                          : 1
                    }}
                    transition={{
                      duration:
                        0.2
                    }}
                  >

                    <img
                      src={
                        imageSrc
                      }
                      alt={
                        article.imageAlt ||
                        article.title
                      }
                      draggable={
                        false
                      }
                    />

                  </motion.div>



                  {/* =========================================
                      ACTIVE CARD
                  ========================================= */}

                  <motion.div
                    className="writing-active-card"
                    initial={
                      false
                    }
                    animate={{
                      opacity:
                        isActive
                          ? 1
                          : 0,

                      scale:
                        isActive
                          ? 1
                          : 0.96
                    }}
                    transition={
                      SPRING
                    }
                    style={{
                      pointerEvents:
                        isActive
                          ? "auto"
                          : "none"
                    }}
                  >

                    {/* COPY */}

                    <div className="writing-active-copy">

                      <span className="writing-active-category">
                        {
                          article.category
                        }
                      </span>


                      <h3>
                        {
                          article.title
                        }
                      </h3>


                      <p>
                        {
                          article.summary ||
                          article.excerpt
                        }
                      </p>


                      <Link
                        to={`/writing/${articleId}`}
                        className="writing-read-button"
                        onClick={(
                          event
                        ) => {
                          event.stopPropagation();
                        }}
                      >
                        Read Article
                      </Link>

                    </div>



                    {/* IMAGE */}

                    <div className="writing-active-image">

                      <img
                        src={
                          imageSrc
                        }
                        alt={
                          article.imageAlt ||
                          article.title
                        }
                        draggable={
                          false
                        }
                      />

                    </div>

                  </motion.div>

                </motion.article>

              );

            }
          )}

        </div>



        {/* =================================================
            TIMER + ARTICLE TRACKER
        ================================================== */}

        <div className="writing-carousel-status">

          <div
            className="writing-carousel-tabs"
            role="tablist"
            aria-label="Featured articles"
          >

            {items.map(
              (
                article,
                index
              ) => {

                const selected =
                  index ===
                  activeIndex;


                return (

                  <button
                    key={
                      article.id ||
                      article.slug
                    }
                    type="button"
                    role="tab"
                    aria-selected={
                      selected
                    }
                    aria-label={`Show ${article.title}`}
                    className={`writing-carousel-tab ${
                      selected
                        ? "is-active"
                        : ""
                    }`}
                    onClick={() => {

                      selectIndex(
                        index
                      );

                    }}
                  >

                    {selected && (

                      <span
                        className="writing-carousel-progress"
                        style={{
                          transform:
                            `scaleX(${progress / 100})`
                        }}
                      />

                    )}

                  </button>

                );

              }
            )}

          </div>



          {/* COUNTDOWN */}

          <span
            className="writing-carousel-time"
            aria-hidden="true"
          >
            {
              remainingTime
            }s
          </span>

        </div>

      </div>



      {/* ===================================================
          VIEW ALL WRITING
      =================================================== */}

      <div className="writing-parallax-footer">

        <Link
          to="/writing"
          className="writing-view-all"
        >
          View All
        </Link>

      </div>

    </section>

  );
}