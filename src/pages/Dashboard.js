import React from "react";

function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>WH IT Health Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "15px"
        }}
      >
        <div
          style={{
            background: "#2563EB",
            color: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Total HHT</h3>
          <h2>125</h2>
        </div>

        <div
          style={{
            background: "#16A34A",
            color: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Working</h3>
          <h2>108</h2>
        </div>

        <div
          style={{
            background: "#DC2626",
            color: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Repair</h3>
          <h2>17</h2>
        </div>

        <div
          style={{
            background: "#EA580C",
            color: "white",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h3>Open Tickets</h3>
          <h2>3</h2>
        </div>
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          marginTop: "20px",
          borderRadius: "10px"
        }}
      >
        <h2>Device Table</h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse"
          }}
        >
          <thead>
            <tr>
              <th>Device</th>
              <th>Store</th>
              <th>Status</th>
              <th>Battery</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>HHT-001</td>
              <td>Sonipat</td>
              <td>Working</td>
              <td>95%</td>
            </tr>

            <tr>
              <td>HHT-002</td>
              <td>Kundli</td>
              <td>Repair</td>
              <td>20%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
