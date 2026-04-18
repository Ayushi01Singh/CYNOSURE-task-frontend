import React from "react";

export const Card = ({ children, style = {} }) => (
  <div style={{
    background: "#fff", borderRadius: 14, padding: "18px 18px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.07)", ...style,
  }}>{children}</div>
);