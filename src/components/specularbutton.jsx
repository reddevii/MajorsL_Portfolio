import {
    useEffect,
    useRef
} from "react";

import {
    Color,
    Mesh,
    Program,
    Renderer,
    Triangle
} from "ogl";

import "./specularbutton.css";


const PAD =
    20;


const VERT = `#version 300 es

in vec2 position;

void main() {
    gl_Position = vec4(position, 0.0, 1.0);
}
`;


const FRAG = `#version 300 es

precision highp float;

uniform vec2 uCenter;
uniform vec2 uHalfSize;
uniform float uRadius;
uniform float uAngle;
uniform float uPx;
uniform vec3 uLineColor;
uniform vec3 uBaseColor;
uniform float uIntensity;
uniform float uThickness;
uniform float uBaseWidth;

out vec4 fragColor;


float sdRoundedRect(
    vec2 p,
    vec2 b,
    float r
) {
    vec2 q = abs(p) - b + r;

    return
        length(max(q, 0.0))
        +
        min(max(q.x, q.y), 0.0)
        -
        r;
}


void main() {

    vec2 p =
        gl_FragCoord.xy
        -
        uCenter;


    float d =
        sdRoundedRect(
            p,
            uHalfSize,
            uRadius
        );


    vec2 L =
        vec2(
            cos(uAngle),
            sin(uAngle)
        );


    vec2 n =
        normalize(
            p
            /
            (
                uHalfSize
                *
                uHalfSize
            )
            +
            0.000001
        );


    float facing =
        abs(
            dot(
                n,
                L
            )
        );


    float rim =
        pow(
            facing,
            11.0
        );


    float edge =
        1.0
        -
        smoothstep(
            0.0,
            uThickness * 3.0,
            abs(d)
        );


    float base =
        (
            1.0
            -
            smoothstep(
                0.0,
                uBaseWidth,
                abs(d)
            )
        )
        *
        .45;


    float hi =
        edge
        *
        rim
        *
        uIntensity;


    vec3 col =
        uBaseColor
        *
        base
        +
        uLineColor
        *
        hi;


    float alpha =
        clamp(
            base
            +
            hi,
            0.0,
            1.0
        );


    fragColor =
        vec4(
            col,
            alpha
        );
}
`;


export default function SpecularButton({

    children =
        "View work",

    radius =
        999,

    textColor =
        "#f5f0e7",

    lineColor =
        "#ef4d2e",

    baseColor =
        "#183d2b",

    intensity =
        1,

    thickness =
        1,

    speed =
        .35,

    followMouse =
        true,

    disabled =
        false,

    onClick,

    className =
        "",

    type =
        "button"

}) {

    const buttonRef =
        useRef(null);

    const fxRef =
        useRef(null);


    useEffect(
        () => {

            const button =
                buttonRef.current;

            const fx =
                fxRef.current;


            if (
                !button
                ||
                !fx
            ) {

                return;
            }


            const dpr =
                window.devicePixelRatio
                ||
                1;


            const renderer =
                new Renderer({
                    alpha:
                        true,

                    premultipliedAlpha:
                        true,

                    antialias:
                        true,

                    dpr
                });


            const gl =
                renderer.gl;


            gl.clearColor(
                0,
                0,
                0,
                0
            );


            const geometry =
                new Triangle(gl);


            if (
                geometry.attributes.uv
            ) {

                delete geometry.attributes.uv;

            }


            const program =
                new Program(
                    gl,
                    {

                        vertex:
                            VERT,

                        fragment:
                            FRAG,

                        uniforms: {

                            uCenter: {
                                value:
                                    [0, 0]
                            },

                            uHalfSize: {
                                value:
                                    [1, 1]
                            },

                            uRadius: {
                                value:
                                    0
                            },

                            uAngle: {
                                value:
                                    2.4
                            },

                            uPx: {
                                value:
                                    dpr
                            },

                            uLineColor: {
                                value:
                                    [1, 1, 1]
                            },

                            uBaseColor: {
                                value:
                                    [.1, .2, .1]
                            },

                            uIntensity: {
                                value:
                                    intensity
                            },

                            uThickness: {
                                value:
                                    thickness
                                    *
                                    dpr
                            },

                            uBaseWidth: {
                                value:
                                    dpr
                            }

                        }

                    }
                );


            const mesh =
                new Mesh(
                    gl,
                    {
                        geometry,
                        program
                    }
                );


            fx.appendChild(
                gl.canvas
            );


            const lineColour =
                new Color(
                    lineColor
                );


            const baseColour =
                new Color(
                    baseColor
                );


            program.uniforms
                .uLineColor
                .value =
                    [
                        lineColour.r,
                        lineColour.g,
                        lineColour.b
                    ];


            program.uniforms
                .uBaseColor
                .value =
                    [
                        baseColour.r,
                        baseColour.g,
                        baseColour.b
                    ];


            const sizeRef = {
                width:
                    1,

                height:
                    1
            };


            const resize =
                () => {

                    const rect =
                        button
                            .getBoundingClientRect();


                    sizeRef.width =
                        rect.width;

                    sizeRef.height =
                        rect.height;


                    renderer.setSize(
                        rect.width
                        +
                        PAD * 2,

                        rect.height
                        +
                        PAD * 2
                    );


                    program.uniforms
                        .uCenter
                        .value =
                            [
                                (
                                    PAD
                                    +
                                    rect.width / 2
                                )
                                *
                                dpr,

                                (
                                    PAD
                                    +
                                    rect.height / 2
                                )
                                *
                                dpr
                            ];


                    program.uniforms
                        .uHalfSize
                        .value =
                            [
                                rect.width
                                /
                                2
                                *
                                dpr,

                                rect.height
                                /
                                2
                                *
                                dpr
                            ];


                    program.uniforms
                        .uRadius
                        .value =
                            Math.min(
                                radius,
                                Math.min(
                                    rect.width,
                                    rect.height
                                )
                                /
                                2
                            )
                            *
                            dpr;

                };


            const resizeObserver =
                new ResizeObserver(
                    resize
                );


            resizeObserver.observe(
                button
            );


            resize();


            let pointerAngle =
                null;


            const pointerMove =
                event => {

                    if (
                        !followMouse
                    ) {

                        return;
                    }


                    const rect =
                        button
                            .getBoundingClientRect();


                    const centreX =
                        rect.left
                        +
                        rect.width / 2;


                    const centreY =
                        rect.top
                        +
                        rect.height / 2;


                    pointerAngle =
                        Math.atan2(
                            centreY
                            -
                            event.clientY,

                            event.clientX
                            -
                            centreX
                        );

                };


            window.addEventListener(
                "pointermove",
                pointerMove
            );


            let angle =
                2.4;


            let idleAngle =
                2.4;


            let previous =
                performance.now();


            let frame;


            const animate =
                now => {

                    frame =
                        requestAnimationFrame(
                            animate
                        );


                    const delta =
                        Math.min(
                            (
                                now
                                -
                                previous
                            )
                            /
                            1000,

                            .05
                        );


                    previous =
                        now;


                    idleAngle +=
                        speed
                        *
                        delta;


                    const target =
                        pointerAngle
                        ??
                        idleAngle;


                    const difference =
                        (
                            (
                                target
                                -
                                angle
                                +
                                Math.PI * 3
                            )
                            %
                            (
                                Math.PI * 2
                            )
                        )
                        -
                        Math.PI;


                    angle +=
                        difference
                        *
                        (
                            1
                            -
                            Math.exp(
                                -delta
                                *
                                7
                            )
                        );


                    program.uniforms
                        .uAngle
                        .value =
                            angle;


                    renderer.render({
                        scene:
                            mesh
                    });

                };


            frame =
                requestAnimationFrame(
                    animate
                );


            return () => {

                cancelAnimationFrame(
                    frame
                );


                resizeObserver.disconnect();


                window.removeEventListener(
                    "pointermove",
                    pointerMove
                );


                if (
                    gl.canvas.parentNode
                    ===
                    fx
                ) {

                    fx.removeChild(
                        gl.canvas
                    );

                }


                gl.getExtension(
                    "WEBGL_lose_context"
                )
                    ?.loseContext();

            };

        },
        [
            radius,
            lineColor,
            baseColor,
            intensity,
            thickness,
            speed,
            followMouse
        ]
    );


    return (

        <button
            ref={buttonRef}
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`specular-button ${className}`}
            style={{
                "--spec-text":
                    textColor
            }}
        >

            <span
                ref={fxRef}
                className="specular-button-fx"
                aria-hidden="true"
            />


            <span className="specular-button-label">
                {children}
            </span>

        </button>

    );
}