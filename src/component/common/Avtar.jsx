import React from "react";

export const Avatar = ({ color, letter = "U", size = 28 }) => (
  <div style={{
    width: size, height: size, borderRadius: "50%", background: color,
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontSize: size * 0.4, fontWeight: 700,
    border: "2px solid #fff", flexShrink: 0,
  }}>{letter}</div>
);

export default Avatar;