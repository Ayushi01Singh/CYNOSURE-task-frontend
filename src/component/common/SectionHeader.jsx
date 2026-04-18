import React from "react";

export const SectionHeader = ({ title, hasAdd = true, hasToday = true }) => (
  <div style={{ 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "space-between", 
    marginBottom: 14 
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* Vertical line */}
      <div style={{
        width: 4,
        height: 20,
        background: "#174cc0",
        borderRadius: 2,
      }} />
      <span style={{
        fontSize: 15,
         fontWeight: 700, 
          color: "#174cc0", 
      }}>
        {title}
      </span>
    </div>
    
    {/* Container for buttons with gap */}
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {hasToday && (
        <button style={{
          border: "1px solid #d1d5db", 
          borderRadius: 6, 
          padding: "3px 10px",
          fontSize: 12, 
          background: "#fff", 
          color: "#374151", 
          cursor: "pointer",
        }}>
          Today ▾
        </button>
      )}
      {hasAdd && (
        <button style={{
          width: 24, 
          height: 24, 
          borderRadius: 6, 
          background: "#174cc0",
          border: "none", 
          cursor: "pointer", 
          display: "flex",
          alignItems: "center", 
          justifyContent: "center", 
          color: "#fff",
        }}>
          +
        </button>
      )}
    </div>
  </div>
);

export default SectionHeader;