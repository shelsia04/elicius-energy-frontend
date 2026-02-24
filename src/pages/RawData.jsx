import { useEffect, useState } from "react";
import axios from "axios";
import Chip from "../components/Chip";

const API = "http://127.0.0.1:8000/api";
const LIMIT = 10;

export default function RawData() {
  const [topic, setTopic] = useState("");
  const [data, setData] = useState(null);
  const [offset, setOffset] = useState(0);

  const fetchData = async (newOffset = offset) => {
    const base = `${API}/sensor-data?limit=${LIMIT}&offset=${newOffset}`;
    const url = topic ? `${base}&topic=${encodeURIComponent(topic)}` : base;

    const res = await axios.get(url);
    setData(res.data);
    setOffset(newOffset);
  };

  useEffect(() => {
    fetchData(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!data) return <div>Loading...</div>;

  const canPrev = offset > 0;
  const canNext = offset + LIMIT < data.total;

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Raw Sensor Data</h2>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 12 }}>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Filter by topic (ex: sensor/device1)"
          style={{
            padding: 10,
            width: 320,
            borderRadius: 10,
            border: "1px solid #ddd",
            background: "white",
          }}
        />
        <button
          onClick={() => fetchData(0)}
          style={{ padding: "10px 12px", borderRadius: 10, border: "1px solid #ddd", background: "white", cursor: "pointer" }}
        >
          Apply
        </button>

        <div style={{ marginLeft: "auto", color: "#555" }}>
          Total Rows: <b>{data.total}</b>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <button
          disabled={!canPrev}
          onClick={() => fetchData(Math.max(0, offset - LIMIT))}
          style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", background: "white", cursor: canPrev ? "pointer" : "not-allowed" }}
        >
          Prev
        </button>

        <button
          disabled={!canNext}
          onClick={() => fetchData(offset + LIMIT)}
          style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #ddd", background: "white", cursor: canNext ? "pointer" : "not-allowed" }}
        >
          Next
        </button>

        <div style={{ marginLeft: 8, color: "#555", alignSelf: "center" }}>
          Showing <b>{offset + 1}</b>–<b>{Math.min(offset + LIMIT, data.total)}</b>
        </div>
      </div>

      <div style={{ overflowX: "auto", background: "white", border: "1px solid #e5e5e5", borderRadius: 12 }}>
        <table cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", minWidth: 980 }}>
          <thead>
            <tr style={{ background: "#f7f7f7" }}>
              <th align="left">Time</th>
              <th align="left">Topic</th>
              <th>Temp</th>
              <th>Humidity</th>
              <th>Voltage</th>
              <th>Current</th>
              <th>Pressure</th>
              <th align="left">Raw Payload</th>
            </tr>
          </thead>
          <tbody>
            {data.items.map((d) => (
              <tr key={d.id} style={{ borderTop: "1px solid #eee" }}>
                <td>{String(d.created_at)}</td>
                <td style={{ fontWeight: 700 }}>{d.topic}</td>
                <td align="center">{d.temperature}</td>
                <td align="center">{d.humidity}</td>
                <td align="center">{d.voltage}</td>
                <td align="center">{d.current}</td>
                <td align="center">{d.pressure}</td>
                <td style={{ maxWidth: 420 }}>
                  <Chip tone="neutral">{JSON.stringify(d.raw_payload)}</Chip>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}