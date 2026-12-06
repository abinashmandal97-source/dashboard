import React, { useState } from "react";

function App() {
  const [active, setActive] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [newDevice, setNewDevice] = useState({ id: "", store: "" });

  const [devices, setDevices] = useState([
    { id: "HHT-001", store: "Sonipat Store", status: "Working", battery: "95%", lastSync: "2 min ago" },
    { id: "HHT-002", store: "Kundli Store", status: "Working", battery: "78%", lastSync: "5 min ago" },
    { id: "HHT-003", store: "Rai Store", status: "Repair", battery: "12%", lastSync: "2 hrs ago" },
    { id: "HHT-004", store: "Panipat Store", status: "Working", battery: "88%", lastSync: "1 min ago" },
    { id: "HHT-005", store: "Delhi Store", status: "Repair", battery: "0%", lastSync: "1 day ago" },
  ]);

  const [tickets, setTickets] = useState([
    { id: "TKT-101", device: "HHT-003", issue: "Battery not charging", priority: "High", status: "Open" },
    { id: "TKT-102", device: "HHT-005", issue: "Screen not working", priority: "High", status: "Open" },
    { id: "TKT-103", device: "HHT-002", issue: "Scanner slow", priority: "Medium", status: "In Progress" },
  ]);

  const filtered = devices.filter(d => {
    const s = d.id.toLowerCase().includes(search.toLowerCase()) || d.store.toLowerCase().includes(search.toLowerCase());
    const f = filter === "All" || d.status === filter;
    return s && f;
  });

  const addDevice = () => {
    if (!newDevice.id || !newDevice.store) return alert("ID aau Store bhara");
    setDevices([...devices, { ...newDevice, status: "Working", battery: "100%", lastSync: "Just now" }]);
    setShowAdd(false); setNewDevice({ id: "", store: "" });
  };

  const closeTicket = (id) => setTickets(tickets.filter(t => t.id !== id));
  const deleteDevice = (id) => setDevices(devices.filter(d => d.id !== id));
  const [syncing, setSyncing] = useState(null);

const handleSync = (id) => {
  setSyncing(id);
  setTimeout(() => {
    setDevices(devices.map(d => d.id === id ? {...d, lastSync: "Just now"} : d));
    setSyncing(null);
  }, 1200);
};

const toggleStatus = (id) => {
  setDevices(devices.map(d => d.id === id ? { ...d, status: d.status === "Working" ? "Repair" : "Working" } : d));
};
  const menu = ["Dashboard", "Devices", "Tickets", "Network", "Reports", "Settings"];

  const renderPage = () => {
    if (active === "Devices") {
      return (
        <div>
          <h1>📱 Devices</h1>
          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            <input placeholder="🔍 Search Device / Store..." value={search} onChange={e => setSearch(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid #CBD5E1", flex: 1 }} />
            <select value={filter} onChange={e => setFilter(e.target.value)} style={{ padding: 10, borderRadius: 8 }}><option>All</option><option>Working</option><option>Repair</option></select>
            <button onClick={() => setShowAdd(true)} style={{ background: "#2563EB", color: "white", border: "none", padding: "10px 18px", borderRadius: 8 }}>+ Add Device</button>
          </div>
          {showAdd && (
            <div style={{ background: "white", padding: 16, borderRadius: 12, marginBottom: 12, display: "flex", gap: 10 }}>
              <input placeholder="HHT-006" value={newDevice.id} onChange={e => setNewDevice({ ...newDevice, id: e.target.value })} style={{ padding: 10, flex: 1, borderRadius: 8, border: "1px solid #CBD5E1" }} />
              <input placeholder="Store Name" value={newDevice.store} onChange={e => setNewDevice({ ...newDevice, store: e.target.value })} style={{ padding: 10, flex: 1, borderRadius: 8, border: "1px solid #CBD5E1" }} />
              <button onClick={addDevice} style={{ background: "#16A34A", color: "white", border: "none", padding: "10px 18px", borderRadius: 8 }}>Save</button>
            </div>
          )}
          <div style={{ background: "white", padding: 18, borderRadius: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr style={{ textAlign: "left", color: "#64748B" }}><th>Device</th><th>Store</th><th>Status</th><th>Battery</th><th>Last Sync</th><th>Action</th></tr></thead>
              <tbody>{filtered.map(d => (
                <tr key={d.id} style={{ borderTop: "1px solid #E2E8F0" }}><td style={{ padding: 8 }}><b>{d.id}</b></td><td>{d.store}</td><td><span style={{ background: d.status === "Working" ? "#DCFCE7" : "#FEE2E2", color: d.status === "Working" ? "green" : "red", padding: "4px 10px", borderRadius: 20 }}>{d.status}</span></td><td>{d.battery}</td><td>{d.lastSync}</td><td>
  <button onClick={() => toggleStatus(d.id)} style={{ background: "#F59E0B", color: "white", border: "none", padding: "6px 10px", borderRadius: 8, marginRight: 5 }}>Repair / Working</button>
  <button onClick={() => handleSync(d.id)} style={{ background: "#0EA5E9", color: "white", border: "none", padding: "6px 10px", borderRadius: 8, marginRight: 5 }}>{syncing === d.id ? "Syncing..." : "🔄 Sync"}</button>
  <button onClick={() => deleteDevice(d.id)} style={{ background: "#DC2626", color: "white", border: "none", padding: "6px 10px", borderRadius: 8 }}>Delete</button>
</td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      );
    }

    if (active === "Tickets") {
      return (
        <div>
          <h1>🎫 Tickets - Total {tickets.length}</h1>
          <div style={{ background: "white", padding: 18, borderRadius: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr style={{ textAlign: "left", color: "#64748B" }}><th>Ticket</th><th>Device</th><th>Issue</th><th>Priority</th><th>Action</th></tr></thead>
              <tbody>{tickets.map(t => (
                <tr key={t.id} style={{ borderTop: "1px solid #E2E8F0" }}><td style={{ padding: 8 }}><b>{t.id}</b></td><td>{t.device}</td><td>{t.issue}</td><td>{t.priority}</td><td><button onClick={() => closeTicket(t.id)} style={{ background: "#16A34A", color: "white", border: "none", padding: "6px 12px", borderRadius: 8 }}>Close</button></td></tr>
                
              ))}</tbody>
            </table>
            {tickets.length === 0 && <p style={{ textAlign: "center", color: "green" }}>✅ Sab tickets close!</p>}
          </div>
        </div>
      );
    }

    if (active === "Network") {
      return (
        <div>
          <h1>🌐 Network</h1>
          <div style={{ background: "white", padding: 20, borderRadius: 14, maxWidth: 500 }}>
            {[["WiFi Connectivity", "96%"], ["Server Uptime", "99.9%"], ["Sync Success", "92%"]].map(([l, v]) => (
              <div key={l} style={{ marginBottom: 16 }}><div style={{ display: "flex", justifyContent: "space-between" }}><span>{l}</span><b>{v}</b></div><div style={{ height: 10, background: "#E2E8F0", borderRadius: 10, marginTop: 6 }}><div style={{ width: v, height: 10, background: "#2563EB", borderRadius: 10 }}></div></div></div>
            ))}
            <div style={{ background: "#EFF6FF", padding: 12, borderRadius: 10 }}>✅ All systems operational</div>
          </div>
        </div>
      );
    }

    if (active === "Reports") {
      return (
        <div>
          <h1>📄 Reports</h1>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {["Daily Report", "Weekly Report", "Monthly Report"].map(r => (
              <div key={r} style={{ background: "white", padding: 20, borderRadius: 14, textAlign: "center" }}><h3>{r}</h3><button style={{ background: "#2563EB", color: "white", border: "none", padding: "10px 16px", borderRadius: 8 }}>Download PDF</button></div>
            ))}
          </div>
        </div>
      );
    }

    if (active === "Settings") {
      return (
        <div><h1>⚙️ Settings</h1><div style={{ background: "white", padding: 20, borderRadius: 14, maxWidth: 500 }}><p><b>Company:</b> My Company</p><p><b>Admin:</b> admin@company.com</p><button style={{ background: "#2563EB", color: "white", border: "none", padding: "10px 18px", borderRadius: 8 }}>Save Settings</button></div></div>
      );
    }

    // DASHBOARD - Tuma screenshot wala
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div><h1 style={{ margin: 0 }}>WH IT Health Dashboard</h1><p style={{ color: "#64748B" }}>Welcome back, here is today's overview</p></div>
          <button onClick={() => setShowAdd(true)} style={{ background: "#2563EB", color: "white", border: "none", padding: "10px 18px", borderRadius: 10 }}>+ Add Device</button>
        </div>
        {showAdd && (
          <div style={{ background: "white", padding: 16, borderRadius: 12, marginTop: 12, display: "flex", gap: 10 }}>
            <input placeholder="HHT-006" value={newDevice.id} onChange={e => setNewDevice({ ...newDevice, id: e.target.value })} style={{ padding: 10, flex: 1, borderRadius: 8, border: "1px solid #CBD5E1" }} />
            <input placeholder="Store Name" value={newDevice.store} onChange={e => setNewDevice({ ...newDevice, store: e.target.value })} style={{ padding: 10, flex: 1, borderRadius: 8, border: "1px solid #CBD5E1" }} />
            <button onClick={addDevice} style={{ background: "#16A34A", color: "white", border: "none", padding: "10px 18px", borderRadius: 8 }}>Save</button>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginTop: 20 }}>
          {[{ label: "Total HHT", value: 125, color: "#2563EB" }, { label: "Working", value: 108, color: "#16A34A" }, { label: "Repair", value: 17, color: "#DC2626" }, { label: "Open Tickets", value: tickets.length, color: "#EA580C" }].map(k => (
            <div key={k.label} style={{ background: "white", padding: 18, borderRadius: 14 }}><p style={{ margin: 0, color: "#64748B" }}>{k.label}</p><h1 style={{ color: k.color, margin: "5px 0 0" }}>{k.value}</h1></div>
          ))}
        </div>
        <div style={{ background: "white", padding: 18, borderRadius: 14, marginTop: 16 }}>
          <h3>📊 Working vs Repair</h3>
          <div style={{ display: "flex", gap: 40, alignItems: "flex-end", height: 120 }}>
            <div><div style={{ width: 80, height: 100, background: "#16A34A", borderRadius: "8px 8px 0 0" }}></div><b>Working 108</b></div>
            <div><div style={{ width: 80, height: 40, background: "#DC2626", borderRadius: "8px 8px 0 0" }}></div><b>Repair 17</b></div>
          </div>
        </div>
                <div style={{ background: "white", padding: 18, borderRadius: 14, marginTop: 16 }}>
          <h3>📱 Recent Devices</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#64748B" }}>
                <th>Device</th><th>Store</th><th>Status</th><th>Battery</th>
              </tr>
            </thead>
            <tbody>
              {devices.slice(0, 5).map(d => (
                <tr key={d.id} style={{ borderTop: "1px solid #E2E8F0" }}>
                  <td style={{ padding: 8 }}><b>{d.id}</b></td>
                  <td>{d.store}</td>
                  <td>
                    <span style={{ background: d.status === "Working" ? "#DCFCE7" : "#FEE2E2", color: d.status === "Working" ? "green" : "red", padding: "4px 10px", borderRadius: 20 }}>
                      {d.status}
                    </span>
                  </td>
                  <td>{d.battery}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Segoe UI, sans-serif", background: "#F1F5F9" }}>
      <div style={{ width: 240, background: "#1E3A8A", color: "white", padding: 20, display: "flex", flexDirection: "column" }}>
        <h2 style={{ margin: 0 }}>🔵 HHT Dashboard</h2>
        <p style={{ fontSize: 12, opacity: 0.7 }}>Device Management System</p>
        <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 8 }}>
          {menu.map(m => (
            <div key={m} onClick={() => setActive(m)} style={{ padding: "12px 14px", borderRadius: 10, cursor: "pointer", background: active === m ? "#2563EB" : "transparent", fontWeight: active === m ? "bold" : "normal" }}>
              {m === "Dashboard" && "📊 "}{m === "Devices" && "📱 "}{m === "Tickets" && "🎫 "}{m === "Network" && "🌐 "}{m === "Reports" && "📄 "}{m === "Settings" && "⚙️ "}{m}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", background: "#1E40AF", padding: 14, borderRadius: 12, fontSize: 13 }}><img src="/avatar.png" style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover", marginRight: 8, verticalAlign: "middle" }} /><b>Abinash Mandal</b><br />admin@company.com</div>
      </div>
      <div style={{ flex: 1, padding: 24 }}>{renderPage()}</div>
    </div>
  );
}

export default App;
