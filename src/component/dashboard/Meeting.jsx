import React from "react";
import { Card } from "../common/card";
import SectionHeader from "../common/SectionHeader";
import { ClockIcon } from "../icons/Icons";

export const MeetingList = ({ meetings }) => (
  <Card>
    <SectionHeader title="Meeting" />
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {meetings.map(m => (
        <div key={m.id} style={{
          background: "#ffffff",
          padding: "10px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          border: "1px solid #d5d8de",
          borderRadius: "12px",  // Only one borderRadius
        }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#111827" }}>{m.title}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 3, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ color: "#2b49de", display: "flex", alignItems: "center" }}>
                <ClockIcon size={12} />
              </span>
              {m.time}
            </div>
          </div>
          <div style={{
            background: "#ffffff",
            padding: "3px 9px",
            fontSize: 11,
            color: "#000000",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 4,
            flexShrink: 0,
            border: "1px solid #d5d8de",
            borderRadius: "12px",
          }}>
            <ClockIcon size={10} /> {m.duration}
          </div>
        </div>
      ))}
    </div>
  </Card>
);