import { useEffect, useState } from "react";
import axios from "axios";
import Chip from "../components/Chip";

const API = "http://127.0.0.1:8000/api";

export default function Alerts() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`${API}/alerts?limit=50&offset=0`).then((res) => setData(res.data));
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Alerts</h2>
      <div style={{ color: "#555", marginBottom: 10 }}>Total Alerts: {data.total}</div>

      <div style={{ overflowX: "auto", background: "white", border: "1px solid #e5e5e5", borderRadius: 12 }}>
        <table cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", minWidth: 760 }}>
          <thead>
            <tr style={{ background: "#f7f7f7" }}>
              <th align="left">Time</th>
              <th align="left">Topic</th>
              <th align="left">Violated</th>
              <th align="left">Actual Values</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((a) => (
              <tr key={a.id} style={{ borderTop: "1px solid #eee" }}>
                <td>{String(a.created_at)}</td>
                <td style={{ fontWeight: 700 }}>{a.topic}</td>
                <td>
                  {a.violated_keys.map((k) => (
                    <Chip key={k}>{k}</Chip>
                  ))}
                </td>
                <td style={{ fontFamily: "monospace", fontSize: 12 }}>
                  {JSON.stringify(a.actual_values)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}