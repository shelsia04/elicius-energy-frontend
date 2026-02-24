import { useEffect, useState } from "react";
import axios from "axios";
import Chip from "../components/Chip";

const API = "http://127.0.0.1:8000/api";

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await axios.get(`${API}/dashboard/summary`);
    setSummary(res.data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (!summary) return <div>Loading...</div>;

  return (
    <div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <h2 style={{ margin: 0 }}>Dashboard</h2>
        <button
          onClick={load}
          style={{
            marginLeft: "auto",
            padding: "8px 12px",
            borderRadius: 10,
            border: "1px solid #ddd",
            background: "white",
            cursor: "pointer",
          }}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 12 }}>
        <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 12, padding: 14, minWidth: 240, flex: "1 1 240px" }}>
          <div style={{ color: "#555" }}>Total Messages</div>
          <div style={{ fontSize: 30, fontWeight: 800 }}>{summary.total_messages}</div>
        </div>

        <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 12, padding: 14, minWidth: 240, flex: "1 1 240px" }}>
          <div style={{ color: "#555" }}>Recent Alerts</div>
          <div style={{ fontSize: 30, fontWeight: 800 }}>{summary.recent_alerts.length}</div>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <h3>Latest Sensor Readings</h3>
        <div style={{ overflowX: "auto", background: "white", border: "1px solid #e5e5e5", borderRadius: 12 }}>
          <table cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
            <thead>
              <tr style={{ background: "#f7f7f7" }}>
                <th align="left">Time</th>
                <th align="left">Topic</th>
                <th>Temp</th>
                <th>Humidity</th>
                <th>Voltage</th>
                <th>Current</th>
                <th>Pressure</th>
              </tr>
            </thead>
            <tbody>
              {summary.latest_data.map((d) => (
                <tr key={d.id} style={{ borderTop: "1px solid #eee" }}>
                  <td>{String(d.created_at)}</td>
                  <td>{d.topic}</td>
                  <td align="center">{d.temperature}</td>
                  <td align="center">{d.humidity}</td>
                  <td align="center">{d.voltage}</td>
                  <td align="center">{d.current}</td>
                  <td align="center">{d.pressure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <h3>Recent Alerts</h3>
        <div style={{ background: "white", border: "1px solid #e5e5e5", borderRadius: 12, padding: 12 }}>
          {summary.recent_alerts.length === 0 ? (
            <Chip tone="ok">No alerts</Chip>
          ) : (
            summary.recent_alerts.map((a) => (
              <div key={a.id} style={{ padding: "10px 0", borderTop: "1px solid #eee" }}>
                <div style={{ fontWeight: 700 }}>{a.topic}</div>
                <div style={{ marginTop: 6 }}>
                  {a.violated_keys.map((k) => (
                    <Chip key={k}>{k}</Chip>
                  ))}
                </div>
                <div style={{ color: "#555", marginTop: 4, fontSize: 13 }}>
                  {String(a.created_at)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}