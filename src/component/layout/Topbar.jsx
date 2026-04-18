import React from "react";
import link from "../../image/link.svg";
import profile from "../../image/Profile.svg";

export const Topbar = ({ onCreate }) => (
  <header style={{
    background: "#fff", padding: "0 20px", height: 52,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 10,
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        style={{
          fontWeight: 700,
          fontSize: 22,
          color: "#ef4444",
          letterSpacing: "4px", 
          lineHeight: 1.1,
        }}
      >CYNOSURE <br />
        <span
          style={{
            fontSize: 13,
            fontWeight: 500,
            letterSpacing: "1px",
          }}
        >
          <span style={{ color: "#28b15a" }}>technology</span>
          <span style={{ color: "#111827", fontWeight: 700 }}> &gt; </span>
          <span style={{ color: "#3b82f6" }}>s</span>
          <span style={{ color: "#ef4444" }}>t</span>
          <span style={{ color: "#f59e0b" }}>r</span>
          <span style={{ color: "#22c55e" }}>a</span>
          <span style={{ color: "#3b82f6" }}>t</span>
          <span style={{ color: "#ef4444" }}>e</span>
          <span style={{ color: "#f59e0b" }}>g</span>
          <span style={{ color: "#22c55e" }}>y</span>
        </span>
      </span>
      <span style={{ color: "#d1d5db" }}>|</span>
      <span style={{ fontSize: 15, marginTop: 2, color: "#4bc353" }}>
        Employee Self Service
      </span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <span style={{ fontWeight: 600, fontSize: 13 }}>Welcome Employee</span>
      <img src={link}/>
      <img src={profile}/>
    </div>
  </header>
);