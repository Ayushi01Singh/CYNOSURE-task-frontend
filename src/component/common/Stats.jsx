import React from "react";

export const StatCard = ({ icon, label, value, iconBg }) => (
  <div style={{
    background: "#fff", borderRadius: 12,
    padding: "16px 20px",
    gap: 14,
    boxShadow: "0 1px 4px rgba(0,0,0,0.07)", 
    flex: "1 1 160px",
  }}>
    <div style={{
      width: 42, height: 42, borderRadius: 10, background: iconBg, marginBottom: 8,
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
    }}>{icon}</div>
    <div>
      <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: "#111827" }}>{value}</div>
    </div>
  </div>
);