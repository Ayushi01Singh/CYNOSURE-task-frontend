import React from "react";
import { Sidebar, Topbar, Greeting, TodoList, MeetingList,
  UpcomingEvents, OngoingProjects, TasksInReview, Feed, StatCard } from "./component";
import { todoItems, tagColors, meetings, projects,
  tasksInReview, feedItems, statusColors } from "./data/mockData";
import "./styles/dashboard.css";
import { CalendarIcon } from "./component/icons/Icons";
import firstCard from "../src/image/firstCard.png"
import secondCard from "../src/image/secondCard.png"
import thirdCard from "../src/image/thirdCard.png"
import lastCard from "../src/image/lastCard.png"


export default function Dashboard() {
  const stats = [
    { icon: <img src={firstCard} alt="meeting" style={{ width: 40, height: 40 }} />, label: "Todays Meeting", value: "12",  },
    { icon: <img src={secondCard} alt="task" style={{ width: 40, height: 40}} />, label: "Todays Task", value: "12", },
    { icon: <img src={thirdCard} alt="report" style={{ width: 40, height: 40}} />, label: "Total Pending task", value: "12",},
    { icon: <img src={lastCard} alt="meeting" style={{ width: 40, height: 40}} />, label: "Todays Meeting", value: "12", },
 ];
  return (
    <div className="dashboard-root">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar />

        <div style={{
          background: "#EBEEF7", borderBottom: "1px solid #e5e7eb",
          padding: "8px 20px", display: "flex", alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span style={{ fontWeight: 700, fontSize: 14, color: "#275cce" }}>Dashboard</span>
          <div style={{
            border: "1px solid #d1d5db", borderRadius: 8, padding: "4px 10px",
            fontSize: 12, color: "#374151", display: "flex", alignItems: "center", gap: 6,
          }}>
            <CalendarIcon /> 2025–2026 ▾
          </div>

        </div>

        <div className="dashboard-content">
          <Greeting name="kamlesh" />
          <div className="dashboard-stats-row">
            {stats.map((stat, idx) => (
              <StatCard key={idx} {...stat} />
            ))}
            <div>
              <UpcomingEvents />
            </div>
          </div>

          <div className="dashboard-main-grid">
            <div className="grid-todo"><TodoList items={todoItems} tagColors={tagColors} /></div>
            <div className="grid-meeting"><MeetingList meetings={meetings} /></div>
            <div className="grid-feed"><Feed items={feedItems} /></div>
            <div className="grid-ongoing"><OngoingProjects projects={projects} /></div>
            <div className="grid-tasks"><TasksInReview tasks={tasksInReview} statusColors={statusColors} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}