import React, {
    useEffect,
    useState
} from "react";


const roles = [

    "UX/UI Designer",

    "Digital Experience Designer",

    "Project Manager"

];


export default function RoleRotator() {

    const [
        index,
        setIndex
    ] =
        useState(0);


    useEffect(
        () => {

            const interval =
                window.setInterval(
                    () => {

                        setIndex(
                            current =>
                                (
                                    current + 1
                                )
                                %
                                roles.length
                        );

                    },
                    3400
                );


            return () =>
                window.clearInterval(
                    interval
                );

        },
        []
    );


    return (

        <div className="role-pill">

            <span className="role-star">
                ✦
            </span>


            <div className="role-mask">

                <span
                    className="role-current"
                    key={roles[index]}
                >
                    {roles[index]}
                </span>

            </div>

        </div>

    );
}