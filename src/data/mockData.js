export const todoItems = [
  { id: 1, title: "Design Task Management ...", sub: "Task Management • To: Deepka Ma'am", tag: "Daily", starred: true },
  { id: 2, title: " Design Wire Frame", sub: "Task Management • To: Gourav Sir", tag: "Weekly", starred: false },
  { id: 3, title: "Scope Document", sub: "Task Management • To: Gourav Sir", tag: "Monthly", starred: false },
  { id: 4, title: "Document Creation ", sub: "Task Management • To: Gourav Sir", tag: "Yearly", starred: false },
];

export const tagColors = {
  Daily: { bg: "#fae4e6", color: "#bd2935" },
  Weekly: { bg: "#fff3cd", color: "#ecc44e" },
  Monthly: { bg: "#cfe2ff", color: "#084298" },
  Yearly: { bg: "#bfbcfd", color: "#5f56df" },
};



export const meetings = [
  { id: 1, title: "Team Stand-up Meeting", time: "09:15 AM – 11:15 AM", duration: "75 min" },
  { id: 2, title: "Discussion with Client", time: "10:00 PM – 11:15 AM", duration: "75 min" },
  { id: 3, title: "Interview Front end Developer", time: "11:30 AM – 01:30 PM", duration: "15 min" },
];

export const projects = [
  {
    id: 1, title: "Update Employee Contact ...", desc: "Ensure all employee contact details are up-to-date in the ESS portal. This includes phone numbers...",
    time: "09:30 PM – 10:00 AM", progress: 45, tasks: 12, activities: 40,
    progressColor: "#50a8d4",  // blue
    avatars: ["#f97316", "#3b82f6", "#10b981"],
  },
  {
    id: 2, title: "Approve Leave Requests", desc: "Review and approve pending leave applications submitted via the HCM portal. Ensure leave...",
    time: "09:30 PM – 10:00 AM", progress: 100, tasks: 12, activities: 40,
    progressColor: "#10b981",  // green
    avatars: ["#a855f7", "#ec4899", "#f59e0b"],
  },
  {
    id: 3, title: "Generate Monthly Attendance Report", desc: "Compile and generate the monthly attendance report for all departments. Verify attendance...",
    time: "09:30 PM – 10:00 AM", progress: 60, tasks: 12, activities: 40,
    progressColor: "#f59e0b",  // amber
    avatars: ["#14b8a6", "#6366f1", "#f43f5e"],
  },
];

export const tasksInReview = [
  { id: 1, title: "Design Task Management ...", sub: "Submitted: Yesterday • To: Deepa Ma'am", status: "Submitted" },
  { id: 2, title: "Design Wire Frame", sub: "Submitted: Yesterday • To: Gourav Sir", status: "Submitted" },
  { id: 3, title: "Scope Document", sub: "Submitted: Yesterday • To: Gourav Sir", status: "Submitted" },
  { id: 4, title: "Document Creation", sub: "Submitted: Yesterday • To: Gourav Sir", status: "Submitted" },
  { id: 5, title: "User Experience Research", sub: "Submitted: Yesterday • To: Deepa Ma'am", status: "In Review" },
  { id: 6, title: "Prototype Development", sub: "Submitted: Yesterday • To: Aditya Sir", status: "In Review" },
  { id: 7, title: "Usability Testing Report", sub: "Submitted: Yesterday • To: Deepa Ma'am", status: "In Review" },
  { id: 8, title: "Design System Documentation", sub: "Submitted: Yesterday • To: Aditya Sir", status: "In Review" },
];

export const feedItems = [
  { id: 1, title: "New Task Assigned", desc: "You have been assigned a new task by Ramesh pandey (Team Lead) in the...", by: "Ramesh Pandey", time: "12:32", color: "#3b82f6", unread: true },
  { id: 2, title: "New Task Assigned", desc: "You have been assigned a new task by Ramesh pandey (Team Lead) in the...", by: "Ramesh Pandey", time: "12:32", color: "#3b82f6", unread: true },
  { id: 3, title: "Travel management reached a Milestone", desc: "Agenda of the meeting will be come here and also share your thoughts on th...", by: "System generated", time: "12:32", color: "#10b981", hasImage: true },
  { id: 4, title: "Task Approved", desc: "Your AppXchange task has been approved.", by: "Ramnee Ma'am", time: "14:27", color: "#10b981" },
  { id: 5, title: "You were added in a Project", desc: "Your have been added in Task management Project", by: "Gourav sir", time: "14:27", color: "#f59e0b" },
];

export const statusColors = {
  "Submitted": {
    bg: "#dcfce7",      // light green background
    color: "#16a34a",   // green text
  },
  "In Review": {
    bg: "#fff7ed",      // light orange background
    color: "#ea580c",   // orange text
  },
  "Deadline Review": {
    bg: "#fef2f2",      // light red background
    color: "#dc2626",   // red text
  },
};