import { Link, useLocation } from "react-router-dom";

const linkStyle = (active) => ({
  padding: "8px 12px",
  borderRadius: 8,
  textDecoration: "none",
  color: active ? "white" : "#111",
  background: active ? "#111" : "#f2f2f2",
});

export default function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <div style={{ fontFamily: "system-ui, Arial", minHeight: "100vh", background: "#fafafa" }}>
      <div style={{ borderBottom: "1px solid #e5e5e5", background: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16, display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ fontWeight: 800 }}>Elicius Energy • Sensor Dashboard</div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link to="/" style={linkStyle(pathname === "/")}>Dashboard</Link>
            <Link to="/alerts" style={linkStyle(pathname === "/alerts")}>Alerts</Link>
            <Link to="/raw-data" style={linkStyle(pathname === "/raw-data")}>Raw Data</Link>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        {children}
      </div>
    </div>
  );
}