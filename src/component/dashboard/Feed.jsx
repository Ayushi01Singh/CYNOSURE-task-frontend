import React, { useState } from "react";
import { Card } from "../common/card";
import congrats from "../../image/congrats.svg"

export const Feed = ({ items }) => {
  const [feedTab, setFeedTab] = useState("all");

  const groups = [
    { label: "Thursday, 26 Jun", items: items.slice(0, 2) },
    { label: "Wednesday, 25 Jun", items: items.slice(2, 3) },
    { label: "Tuesday, 24 Jun", items: items.slice(3, 4) },
    { label: "Wednesday, 25 Jun", items: items.slice(4, 5) },
  ];

  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ fontWeight: 700, fontSize: 15, borderLeft: "3px solid #3b82f6", paddingLeft: 8 }}>Feed</span>
        <span style={{
          background: "#ececf0", color: "#2449c0", borderRadius: 20,
          padding: "1px 8px", fontSize: 11, fontWeight: 700,
        }}>2</span>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 8, alignItems: "center" }}>
        {[
          { key: "all",    label: "View All" },
          { key: "unread", label: "Unread (2)" },
          { key: "mark",   label: "Mark all as read" },
        ].map(tab => (
          <button key={tab.key} onClick={() => setFeedTab(tab.key)} style={{
            padding: "4px 12px", borderRadius: 20, fontSize: 12, cursor: "pointer",
            fontWeight: feedTab === tab.key ? 700 : 400,
            background: feedTab === tab.key ? "#2563eb" : "#fff",
            color: feedTab === tab.key ? "#fff" : "#374151",
            border: feedTab === tab.key ? "none" : "1px solid #d1d5db",
            transition: "all 0.2s",
          }}>
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 750, overflowY: "auto" }}>
        {groups.map((group, gIdx) => (
          <div key={gIdx}>

            <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0 8px" }}>
              <div style={{ flex: 1, background: "#e5e7eb" }} />
              <span style={{ fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" }}>{group.label}</span>
              <div style={{ flex: 1, background: "#e5e7eb" }} />
            </div>

            {group.items.map(f => (
              <div key={f.id} style={{
                border: "1px solid #e5e7eb",
                borderRadius: 10,
                padding: "10px 12px",
                marginBottom: 4,
                background: "#fff",
                position: "relative",
              }}>
                {f.unread && (
                  <span style={{
                    position: "absolute", top: 10, right: 10,
                    background: "#dbeafe", color: "#2563eb",
                    fontSize: 10, fontWeight: 700,
                    borderRadius: 6, padding: "2px 8px",
                  }}>Unread</span>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 13, color: "#111827", paddingRight: f.unread ? 60 : 0 }}>
                    {f.title}
                  </span>
                </div>

                <div 
                style={{ fontSize: 11, color: "#6b7280", marginTop: 4, lineHeight: 1.5, paddingLeft: 16 }}
                >
                  {f.desc}
                </div>
                {f.hasImage && (
                  <div style={{
                    marginTop: 8, borderRadius: 8,
                    height: 60, display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 24,
                  }}><img src={congrats}/></div>
                )}
                <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 6, paddingLeft: 16 }}>
                  By : {f.by} | {f.time}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Card>
  );
};