import React from "react";
import { Card } from "../common/card";
import { ClockIcon } from "lucide-react";

export const UpcomingEvents = () => (
  <Card>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <span style={{ fontWeight: 700, fontSize: 15, borderLeft: "3px solid #3b82f6", paddingLeft: 8 }}>
        Upcoming Events
      </span>
      <div style={{ display: "flex", gap: 6 }}>
        <button style={{ border: "1px solid #e5e7eb", borderRadius: 18, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#fff" }}>
          {"<"}
        </button>
        <button style={{ border: "none", borderRadius: 18, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "#1d4ed8" }}>
         {">"}
        </button>
      </div>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>

      <div style={{ background: "#f3f4f6", borderRadius: 10, padding: "10px 14px", textAlign: "center", flexShrink: 0, width: 52 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: "#111827", lineHeight: 1 }}>03</div>
        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>July</div>
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          Project Kickoff
        </div>
        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          The event details will come here in this line...
        </div>
        <div style={{ fontSize: 11, color: "#6b7280", marginTop: 6, display: "flex", alignItems: "center", gap: 4 }}>
          <ClockIcon size={11} /> 12:00 PM
        </div>
      </div>

      <div style={{ background: "#fef3c7", borderRadius: 10, padding: "10px 14px", textAlign: "center", flexShrink: 0, width: 52 }}>
        <div style={{ fontSize: 26, fontWeight: 800, color: "#111827", lineHeight: 1 }}>05</div>
        <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>July</div>
      </div>
    </div>
  </Card>
);