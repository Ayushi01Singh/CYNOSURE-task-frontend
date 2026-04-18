import React from "react";
import { Card } from "../common/card";
import { SectionHeader } from "../common/SectionHeader";
import Badge from "../common/Badge";
import { StarIcon } from "../icons/Icons";


export const TodoList = ({ items, tagColors }) => (
  <Card>
    <SectionHeader title="To Do List" />
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map(item => (
        <div key={item.id} style={{
          display: "flex", alignItems: "flex-start", gap: 8,
          paddingBottom: 8, borderBottom: "1px solid #f3f4f6",
          border: "1px solid #e3e6ec",
          borderRadius: "8px", 
          padding: "5px"
        }}>
          <StarIcon filled={item.starred} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{item.sub}</div>
          </div>
          <Badge label={item.tag} {...tagColors[item.tag]} />
        </div>
      ))}
    </div>
  </Card>
);