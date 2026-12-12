import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState
} from "react";

import "./driftwall.css";


const columnFactor =
    (
        index,
        variance
    ) => {

        const pseudo =
            (
                (
                    index
                    *
                    .6180339887
                    +
                    .35
                )
                %
                1
            )
            *
            2
            -
            1;


        return (
            1
            +
            variance
            *
            pseudo
        );

    };


export default function DriftWall({

    items = [],

    columns = 5,

    tileWidth = 220,

    tileHeight = 145,

    gap = 16,

    radius = 8,

    tilt = 10,

    turn = -8,

    roll = 0,

    perspective = 1400,

    depth = 80,

    speed = 23,

    direction = "up",

    variance = .25,

    parallax = .3,

    lift = 45,

    dim = .58,

    overlayColor = "#183d2b"

}) {

    const containerRef =
        useRef(null);


    const planeRef =
        useRef(null);


    const trackRefs =
        useRef([]);


    const offsetsRef =
        useRef([]);


    const pointerRef =
        useRef({
            x: 0,
            y: 0
        });


    const [
        containerHeight,
        setContainerHeight
    ] =
        useState(600);


    const [
        activeId,
        setActiveId
    ] =
        useState(null);


    const columnItems =
        useMemo(
            () => {

                const result =
                    Array.from(
                        {
                            length:
                                columns
                        },
                        () => []
                    );


                items.forEach(
                    (
                        item,
                        index
                    ) => {

                        result[
                            index
                            %
                            columns
                        ]
                            .push(
                                item
                            );

                    }
                );


                return result;

            },
            [
                items,
                columns
            ]
        );


    const columnMeta =
        useMemo(
            () => {

                const unit =
                    tileHeight
                    +
                    gap;


                return columnItems
                    .map(
                        column => {

                            const copyHeight =
                                Math.max(

                                    unit,

                                    column.length
                                    *
                                    unit

                                );


                            const copies =
                                Math.max(

                                    2,

                                    Math.ceil(
                                        containerHeight
                                        *
                                        1.7
                                        /
                                        copyHeight
                                    )
                                    +
                                    1

                                );


                            return {
                                copyHeight,
                                copies
                            };

                        }
                    );

            },
            [
                columnItems,
                tileHeight,
                gap,
                containerHeight
            ]
        );


    useLayoutEffect(
        () => {

            if (
                !containerRef.current
            ) {

                return;
            }


            const observer =
                new ResizeObserver(
                    entries => {

                        setContainerHeight(
                            entries[0]
                                .contentRect
                                .height
                            ||
                            600
                        );

                    }
                );


            observer.observe(
                containerRef.current
            );


            return () =>
                observer.disconnect();

        },
        []
    );


    useEffect(
        () => {

            offsetsRef.current =
                columnMeta
                    .map(
                        (
                            meta,
                            index
                        ) =>
                            meta.copyHeight
                            *
                            (
                                (
                                    index
                                    *
                                    .37
                                )
                                %
                                1
                            )
                    );

        },
        [
            columnMeta
        ]
    );


    const pointerMove =
        useCallback(
            event => {

                const rect =
                    containerRef.current
                        ?.getBoundingClientRect();


                if (
                    !rect
                ) {

                    return;
                }


                pointerRef.current = {

                    x:
                        (
                            event.clientX
                            -
                            rect.left
                        )
                        /
                        rect.width
                        -
                        .5,

                    y:
                        (
                            event.clientY
                            -
                            rect.top
                        )
                        /
                        rect.height
                        -
                        .5

                };

            },
            []
        );


    useEffect(
        () => {

            if (
                !items.length
            ) {

                return;
            }


            let frame;

            let previous =
                performance.now();


            const animate =
                now => {

                    const delta =
                        Math.min(
                            .05,
                            (
                                now
                                -
                                previous
                            )
                            /
                            1000
                        );


                    previous =
                        now;


                    if (
                        planeRef.current
                    ) {

                        planeRef.current
                            .style
                            .transform =
                                `
                                translate(-50%, -50%)
                                scale(1.18)
                                rotateX(${
                                    tilt
                                    -
                                    pointerRef.current.y
                                    *
                                    parallax
                                    *
                                    7
                                }deg)
                                rotateY(${
                                    turn
                                    +
                                    pointerRef.current.x
                                    *
                                    parallax
                                    *
                                    7
                                }deg)
                                rotateZ(${roll}deg)
                                translateZ(${-depth}px)
                                `;

                    }


                    trackRefs.current
                        .forEach(
                            (
                                track,
                                index
                            ) => {

                                const meta =
                                    columnMeta[index];


                                if (
                                    !track
                                    ||
                                    !meta
                                ) {

                                    return;
                                }


                                const alternate =
                                    index % 2 === 0
                                        ?
                                        1
                                        :
                                        -1;


                                const directionSign =
                                    direction === "up"
                                        ?
                                        1
                                        :
                                        -1;


                                offsetsRef.current[index] +=
                                    speed
                                    *
                                    columnFactor(
                                        index,
                                        variance
                                    )
                                    *
                                    alternate
                                    *
                                    directionSign
                                    *
                                    delta;


                                offsetsRef.current[index] =
                                    (
                                        (
                                            offsetsRef.current[index]
                                            %
                                            meta.copyHeight
                                        )
                                        +
                                        meta.copyHeight
                                    )
                                    %
                                    meta.copyHeight;


                                track.style.transform =
                                    `translate3d(
                                        0,
                                        ${-offsetsRef.current[index]}px,
                                        0
                                    )`;

                            }
                        );


                    frame =
                        requestAnimationFrame(
                            animate
                        );

                };


            frame =
                requestAnimationFrame(
                    animate
                );


            return () =>
                cancelAnimationFrame(
                    frame
                );

        },
        [
            items,
            columnMeta,
            speed,
            variance,
            direction,
            tilt,
            turn,
            roll,
            depth,
            parallax
        ]
    );


    if (
        !items.length
    ) {

        return (

            <div className="drift-wall drift-wall-empty">

                <div>

                    <span>
                        ARTICLE WALL
                    </span>

                    <p>
                        Your article images will appear here once their exact filenames are added.
                    </p>

                </div>

            </div>

        );

    }


    return (

        <div
            ref={containerRef}
            className="drift-wall"
            style={{

                "--dw-tile-width":
                    `${tileWidth}px`,

                "--dw-tile-height":
                    `${tileHeight}px`,

                "--dw-gap":
                    `${gap}px`,

                "--dw-radius":
                    `${radius}px`,

                "--dw-perspective":
                    `${perspective}px`,

                "--dw-lift":
                    `${lift}px`,

                "--dw-dim":
                    dim,

                "--dw-overlay":
                    overlayColor

            }}
            onPointerMove={
                pointerMove
            }
        >

            <div
                ref={planeRef}
                className="drift-wall-plane"
            >

                {
                    columnItems.map(
                        (
                            column,
                            columnIndex
                        ) => {

                            const copies =
                                Array.from({
                                    length:
                                        columnMeta[
                                            columnIndex
                                        ]
                                            ?.copies
                                        ||
                                        2
                                });


                            return (

                                <div
                                    className="drift-wall-column"
                                    key={columnIndex}
                                >

                                    <div
                                        className="drift-wall-track"
                                        ref={
                                            element => {

                                                trackRefs.current[
                                                    columnIndex
                                                ] =
                                                    element;

                                            }
                                        }
                                    >

                                        {
                                            copies.map(
                                                (
                                                    _,
                                                    copyIndex
                                                ) =>

                                                    column.map(
                                                        (
                                                            item,
                                                            itemIndex
                                                        ) => {

                                                            const id =
                                                                `${columnIndex}-${copyIndex}-${itemIndex}`;


                                                            const inner = (

                                                                <span className="drift-wall-inner">

                                                                    <img
                                                                        src={item.image}
                                                                        alt={
                                                                            item.title
                                                                            ||
                                                                            ""
                                                                        }
                                                                        draggable={false}
                                                                    />


                                                                    <span className="drift-wall-overlay" />


                                                                    {
                                                                        item.title
                                                                            ?

                                                                            <span className="drift-wall-title">
                                                                                {item.title}
                                                                            </span>

                                                                            :

                                                                            null
                                                                    }

                                                                </span>

                                                            );


                                                            if (
                                                                item.href
                                                            ) {

                                                                return (

                                                                    <a
                                                                        key={id}
                                                                        href={item.href}
                                                                        target="_blank"
                                                                        rel="noreferrer"
                                                                        className={`drift-wall-tile ${
                                                                            activeId === id
                                                                                ?
                                                                                "is-active"
                                                                                :
                                                                                ""
                                                                        }`}
                                                                        onPointerEnter={() => setActiveId(id)}
                                                                        onPointerLeave={() => setActiveId(null)}
                                                                    >

                                                                        {inner}

                                                                    </a>

                                                                );

                                                            }


                                                            return (

                                                                <div
                                                                    key={id}
                                                                    className={`drift-wall-tile ${
                                                                        activeId === id
                                                                            ?
                                                                            "is-active"
                                                                            :
                                                                            ""
                                                                    }`}
                                                                    onPointerEnter={() => setActiveId(id)}
                                                                    onPointerLeave={() => setActiveId(null)}
                                                                >

                                                                    {inner}

                                                                </div>

                                                            );

                                                        }
                                                    )

                                            )
                                        }

                                    </div>

                                </div>

                            );

                        }
                    )
                }

            </div>

        </div>

    );
}