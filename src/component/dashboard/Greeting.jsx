import React from "react";

export const Greeting = ({ name = "kamlesh" }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    // marginBottom: 20,
  }}>
    <span style={{marginLeft: 14, fontSize: 20, fontWeight: 700, color: "#111827" }}>
      Hello {name},
    </span>
    
    <button style={{
      background: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: 8,
      padding: "6px 16px",
      fontWeight: 700,
      fontSize: 13,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6,
    }}>
      Create +
    </button>
  </div>
);

export default Greeting;