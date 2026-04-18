import React from "react";
import { Card } from "../common/card";
import { SectionHeader } from "../common/SectionHeader";
import Avatar from "../common/Avtar";
import { ProgressBar } from "../common/Progressbar";
import { ClockIcon } from "../icons/Icons";

export const OngoingProjects = ({ projects }) => (
    <Card>
        <SectionHeader title="Ongoing Projects" hasToday={false} hasAdd={false} />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {projects.map(p => (
                <div key={p.id} style={{
                    borderRadius: 10, border: "1px solid #f3f4f6", padding: "12px 14px",
                }}>
                    <div style={{ fontWeight: 700, fontSize: 13, color: "#111827", marginBottom: 4 }}>{p.title}</div>
                    <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 8, lineHeight: 1.5 }}>{p.desc}</div>
                    
                   <div style={{ 
                        fontSize: 11, 
                        color: "#6b7280", 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "space-between",
                        marginBottom: 8 
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <span style={{ color: "#2944cd", display: "flex", alignItems: "center" }}>
                                <ClockIcon size={12} />
                            </span> 
                            {p.time}
                        </div>
                        <div color={p.progressColor}>
                            {p.progress + "%"}
                        </div>
                    </div>
                    
                    <ProgressBar value={p.progress} color={p.progressColor} />
                    
                    <div style={{ marginTop: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex" }}>
                            {p.avatars.map((c, i) => (
                                <div key={i} style={{ marginLeft: i > 0 ? -8 : 0 }}>
                                    <Avatar color={c} size={26} letter={String.fromCharCode(65 + i)} />
                                </div>
                            ))}
                        </div>
                        <div style={{ fontSize: 11, color: "#6b7280", display: "flex", gap: 10 }}>
                            <span>📋 {p.tasks} Tasks</span>
                            <span>⚡ {p.activities} Activities</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);