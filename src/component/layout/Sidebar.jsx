import React from "react";
import Frame1 from "../../image/Frame1.png";
import Frame2 from "../../image/Frame 2.png";
import Frame3 from "../../image/Frame 3.png";
import Frame4 from "../../image/Frame 4.png";
import Frame5 from "../../image/Frame 5.png";
import Frame6 from "../../image/Frame 6.png";
import Frame7 from "../../image/Frame 7.png";
import Frame10 from "../../image/FrameLast.png";
import Frame8 from "../../image/Frame 8.png";

const sidebarItems = [
  { icon: Frame1, label: "Dashboard", active: true },
  { icon: Frame2, label: "Employees", active: false },
  { icon: Frame3, label: "Tasks", active: false },
  { icon: Frame4, label: "Meetings", active: false },
  { icon: Frame5, label: "Projects", active: false },
  { icon: Frame6, label: "Reports", active: false },
  { icon: Frame7, label: "Settings", active: false },
  { icon: Frame8, label: "Note", active: false },
  { icon: Frame10, label: "Customer", active: false },
 
];

export const Sidebar = () => (
  <aside
    style={{
      width: 58,
      background: "#1c4381",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      flexShrink: 0,
      position: "sticky",
      top: 0,
      height: "100vh",
    }}
  >
    {sidebarItems.map((item, index) => (
      <div
        key={index}
        title={item.label}
        style={{
          width: 58,
          height: 50,
          // borderRadius: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          background: item.active ? "#0a2e7a" : "transparent",
          transition: "background 0.2s",
        }}
      >
        <img src={item.icon} alt={item.label} style={{ width: 25, height: 26 }} />
      </div>
    ))}
  </aside>
);