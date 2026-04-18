import React from "react";

export const ProgressBar = ({ value, color = "#3b82f6" }) => (
  <div style={{ background: "#e5e7eb", borderRadius: 4, height: 6, width: "100%" }}>
    <div style={{ width: `${value}%`, height: "100%", borderRadius: 4, background: color, transition: "width 0.6s ease" }} />
  </div>
);