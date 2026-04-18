import React from "react";
import { Card } from "../common/card";
import { SectionHeader } from "../common/SectionHeader";
import Badge from "../common/Badge";

export const TasksInReview = ({ tasks, statusColors }) => (
  <Card>
    <SectionHeader title="Tasks in Review" hasToday={false} hasAdd={false} />
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {tasks.map(t => (
        <div key={t.id} style={{
          display: "flex", 
          alignItems: "center", 
          justifyContent: "space-between",
          padding: "12px",
          gap: 8,
          border: "1px solid #dcdde0",
          borderRadius: "12px", 
        }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 12, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.title}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 1 }}>{t.sub}</div>
          </div>
          <Badge
            label={t.status}
            bg={statusColors[t.status]?.bg || "#ffffff"}
            color={statusColors[t.status]?.color || "#374151"}
          />
        </div>
      ))}
    </div>
  </Card>
);