import React, {
    useEffect,
    useRef
} from "react";


export default function Reveal({

    children,

    className = "",

    delay = 0

}) {

    const ref =
        useRef(null);


    useEffect(
        () => {

            const element =
                ref.current;


            if (
                !element
            ) {

                return;
            }


            const observer =
                new IntersectionObserver(
                    entries => {

                        entries.forEach(
                            entry => {

                                if (
                                    entry.isIntersecting
                                ) {

                                    entry.target
                                        .classList
                                        .add(
                                            "is-visible"
                                        );


                                    observer.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {
                        threshold:
                            .1,

                        rootMargin:
                            "0px 0px -6% 0px"
                    }
                );


            observer.observe(
                element
            );


            return () =>
                observer.disconnect();

        },
        []
    );


    return (

        <div
            ref={ref}
            className={`reveal ${className}`}
            style={{
                "--reveal-delay":
                    `${delay}ms`
            }}
        >

            {children}

        </div>

    );
}