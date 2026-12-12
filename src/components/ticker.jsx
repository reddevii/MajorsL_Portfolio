import React from "react";

const labels = [
  "ux/ui design",
  "digital experiences",
  "project management",
  "interaction design",
  "visual communication"
];

export default function Ticker() {
  const repeated = [
    ...labels,
    ...labels,
    ...labels
  ];

  return (
    <div
      className="motion-ticker"
      aria-hidden="true"
    >
      <div className="motion-ticker-track">
        {repeated.map(
          (
            label,
            index
          ) => (
            <React.Fragment
              key={`${label}-${index}`}
            >
              <span>
                {label}
              </span>

              <b>✦</b>
            </React.Fragment>
          )
        )}
      </div>
    </div>
  );
}