import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { Link } from "react-router-dom";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform
} from "framer-motion";

import "./haloreel.css";


const TAU = Math.PI * 2;


const clamp = (
  value,
  min,
  max
) =>
  Math.max(
    min,
    Math.min(
      max,
      value
    )
  );


export default function HaloReel({
  items = [],
  cardWidth = 180,
  cardHeight = 235,
  minScale = 0.42,
  radiusXRatio = 0.43,
  centerXRatio = 0.16,
  radiusYRatio = 0.34,
  autoPlay = true,
  holdDuration = 1200,
  stepDuration = 750,
  pauseOnHover = true,
  draggable = true,
  spread = 1.12,
  maxCards = 40,
  dragSensitivity = 1
}) {
  const stageRef =
    useRef(null);

  const reduceMotion =
    useReducedMotion();

  const rotation =
    useMotionValue(0);

  const draggingRef =
    useRef(false);

  const hoverRef =
    useRef(false);

  const dragRef =
    useRef({
      left: 0,
      top: 0,
      angle: 0
    });

  const [size, setSize] =
    useState({
      w: 0,
      h: 0
    });


  useEffect(() => {
    const node =
      stageRef.current;

    if (!node) return;


    const measure = () => {
      setSize({
        w: node.offsetWidth,
        h: node.offsetHeight
      });
    };


    measure();


    const observer =
      new ResizeObserver(
        measure
      );


    observer.observe(node);


    return () =>
      observer.disconnect();
  }, []);


  const count =
    items.length;


  const radiusX =
    size.w *
    radiusXRatio;


  const radiusY =
    size.h *
    radiusYRatio;


  const slots =
    count
      ? clamp(
          Math.ceil(
            TAU *
              Math.max(
                radiusX /
                  (
                    cardWidth *
                    spread
                  ),

                radiusY /
                  (
                    cardHeight *
                    spread
                  )
              )
          ),
          count,
          Math.max(
            count,
            maxCards
          )
        )
      : 0;


  const step =
    slots
      ? TAU /
        slots
      : 0;


  const fit =
    size.w
      ? clamp(
          Math.min(
            size.w /
              (
                radiusX +
                cardWidth
              ),

            size.h /
              (
                2 *
                  radiusY +
                cardHeight
              )
          ),
          0.45,
          1
        )
      : 1;


  const cardW =
    cardWidth *
    fit;


  const cardH =
    cardHeight *
    fit;


  useEffect(() => {
    if (
      !autoPlay ||
      reduceMotion ||
      !count ||
      !step
    ) {
      return;
    }


    let timer;
    let controls;


    const tick = () => {
      timer =
        window.setTimeout(
          () => {
            if (
              draggingRef.current ||
              (
                pauseOnHover &&
                hoverRef.current
              )
            ) {
              tick();

              return;
            }


            controls =
              animate(
                rotation,

                rotation.get() -
                  step,

                {
                  duration:
                    stepDuration /
                    1000,

                  ease:
                    [
                      0.4,
                      0,
                      0.2,
                      1
                    ],

                  onComplete:
                    tick
                }
              );
          },
          holdDuration
        );
    };


    tick();


    return () => {
      window.clearTimeout(
        timer
      );

      controls?.stop();
    };
  }, [
    autoPlay,
    count,
    holdDuration,
    pauseOnHover,
    reduceMotion,
    rotation,
    step,
    stepDuration
  ]);


  const pointerAngle =
    (event) => {
      const {
        left,
        top
      } =
        dragRef.current;


      return Math.atan2(
        (
          event.clientY -
          top -
          size.h / 2
        ) /
          (
            radiusY ||
            1
          ),

        (
          event.clientX -
          left -
          size.w *
            centerXRatio
        ) /
          (
            radiusX ||
            1
          )
      );
    };


  const handlePointerDown =
    (event) => {
      if (
        !draggable ||
        (
          event.pointerType ===
            "mouse" &&
          event.button !== 0
        )
      ) {
        return;
      }


      const rect =
        event.currentTarget
          .getBoundingClientRect();


      dragRef.current = {
        left:
          rect.left,

        top:
          rect.top,

        angle:
          0
      };


      dragRef.current.angle =
        pointerAngle(event);


      draggingRef.current =
        true;


      event.currentTarget
        .setPointerCapture(
          event.pointerId
        );
    };


  const handlePointerMove =
    (event) => {
      if (
        !draggingRef.current
      ) {
        return;
      }


      const angle =
        pointerAngle(event);


      const delta =
        (
          (
            angle -
            dragRef.current.angle +
            Math.PI *
              3
          ) %
          TAU
        ) -
        Math.PI;


      dragRef.current.angle =
        angle;


      rotation.set(
        rotation.get() +
          delta *
            dragSensitivity
      );
    };


  const endDrag =
    (event) => {
      if (
        !draggingRef.current
      ) {
        return;
      }


      draggingRef.current =
        false;


      if (
        event.currentTarget
          .hasPointerCapture(
            event.pointerId
          )
      ) {
        event.currentTarget
          .releasePointerCapture(
            event.pointerId
          );
      }


      const snapped =
        Math.round(
          rotation.get() /
            step
        ) *
        step;


      if (reduceMotion) {
        rotation.set(
          snapped
        );

        return;
      }


      animate(
        rotation,
        snapped,
        {
          duration:
            0.5,

          ease:
            [
              0.16,
              1,
              0.3,
              1
            ]
        }
      );
    };


  const spinBy =
    (direction) => {
      if (!step) return;


      const target =
        Math.round(
          rotation.get() /
            step
        ) *
          step -
        direction *
          step;


      if (reduceMotion) {
        rotation.set(
          target
        );

        return;
      }


      animate(
        rotation,
        target,
        {
          duration:
            stepDuration /
            1000,

          ease:
            [
              0.4,
              0,
              0.2,
              1
            ]
        }
      );
    };


  const handleKeyDown =
    (event) => {
      if (
        event.key !==
          "ArrowRight" &&
        event.key !==
          "ArrowLeft"
      ) {
        return;
      }


      event.preventDefault();


      spinBy(
        event.key ===
          "ArrowRight"
          ? 1
          : -1
      );
    };


  if (!count) {
    return null;
  }


  return (
    <div
      ref={stageRef}
      className="halo-reel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected portfolio projects"
      tabIndex={0}
      onKeyDown={
        handleKeyDown
      }
      onPointerDown={
        handlePointerDown
      }
      onPointerMove={
        handlePointerMove
      }
      onPointerUp={
        endDrag
      }
      onPointerCancel={
        endDrag
      }
    >
      {Array.from(
        {
          length:
            slots
        },
        (
          _,
          index
        ) => (
          <HaloCard
            key={index}
            item={
              items[
                index %
                count
              ]
            }
            index={
              index
            }
            step={
              step
            }
            rotation={
              rotation
            }
            radiusX={
              radiusX
            }
            radiusY={
              radiusY
            }
            centerXRatio={
              centerXRatio
            }
            minScale={
              minScale
            }
            width={
              cardW
            }
            height={
              cardH
            }
            decorative={
              index >=
              count
            }
            onHoverChange={
              (
                hovered
              ) => {
                hoverRef.current =
                  hovered;
              }
            }
          />
        )
      )}
    </div>
  );
}


function HaloCard({
  item,
  index,
  step,
  rotation,
  radiusX,
  radiusY,
  centerXRatio,
  minScale,
  width,
  height,
  decorative,
  onHoverChange
}) {
  const cos =
    useTransform(
      rotation,
      (value) =>
        Math.cos(
          index *
            step +
          value
        )
    );


  const sin =
    useTransform(
      rotation,
      (value) =>
        Math.sin(
          index *
            step +
          value
        )
    );


  const x =
    useTransform(
      cos,
      (value) =>
        value *
        radiusX
    );


  const y =
    useTransform(
      sin,
      (value) =>
        value *
        radiusY
    );


  const scale =
    useTransform(
      cos,
      (value) =>
        minScale +
        (
          1 -
          minScale
        ) *
          (
            (
              value +
              1
            ) /
            2
          )
    );


  const opacity =
    useTransform(
      scale,
      [
        minScale,
        1
      ],
      [
        0.42,
        1
      ]
    );


  const zIndex =
    useTransform(
      scale,
      (value) =>
        Math.round(
          value *
          1000
        )
    );


  return (
    <motion.div
      className="halo-card"
      aria-hidden={
        decorative ||
        undefined
      }
      onPointerEnter={() =>
        onHoverChange(
          true
        )
      }
      onPointerLeave={() =>
        onHoverChange(
          false
        )
      }
      style={{
        x,
        y,
        scale,
        opacity,
        zIndex,
        width,
        height,

        left:
          `${centerXRatio * 100}%`,

        top:
          "50%",

        marginLeft:
          -width /
          2,

        marginTop:
          -height /
          2
      }}
    >
      <img
        src={
          item.src
        }
        alt={
          decorative
            ? ""
            : item.alt ||
              ""
        }
        draggable={
          false
        }
      />


      {!decorative && (
        <Link
          to={
            item.href
          }
          className="halo-card-explore"
          aria-label={`Explore ${item.title}`}
          onPointerDown={
            (
              event
            ) => {
              event.stopPropagation();
            }
          }
          onPointerMove={
            (
              event
            ) => {
              event.stopPropagation();
            }
          }
          onPointerUp={
            (
              event
            ) => {
              event.stopPropagation();
            }
          }
        >
          <span className="halo-card-project">
            {item.title}
          </span>


          <span className="halo-card-explore-text">
            Explore
          </span>
        </Link>
      )}

    </motion.div>
  );
}