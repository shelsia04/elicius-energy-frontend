export default function Chip({ children, tone = "danger" }) {
  const styles = {
    danger: { background: "#ffe5e5", color: "#b00020", border: "1px solid #ffb3b3" },
    neutral: { background: "#f3f4f6", color: "#111", border: "1px solid #e5e7eb" },
    ok: { background: "#e7fbe7", color: "#0b6b0b", border: "1px solid #bff0bf" },
  }[tone];

  return (
    <span
      style={{
        ...styles,
        display: "inline-block",
        padding: "4px 8px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      {children}
    </span>
  );
}