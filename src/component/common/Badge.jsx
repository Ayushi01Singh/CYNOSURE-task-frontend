

// Badge.jsx
const Badge = ({ label, bg, color }) => (
  <span style={{
    background: bg,
    color: color,
    borderRadius: 8,
    padding: "4px 12px",
    fontSize: 11,
    fontWeight: 600,
    whiteSpace: "nowrap",
  }}>
    {label}
  </span>
);

export default Badge;