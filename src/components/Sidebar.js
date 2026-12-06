import Sidebar from "../components/Sidebar";
function Sidebar() {

return (
  <div style={{ display: "flex" }}>
    <Sidebar />

    <div style={{ flex: 1, padding: "20px" }}></div>

<div className="sidebar">

<h2>WH IT</h2>

<ul>

<li>📊 Dashboard</li>

<li>📱 HHT Devices</li>

<li>🎫 Tickets</li>

<li>🌐 Network</li>

<li>🖨 Printers</li>

<li>📈 Reports</li>

</ul>

</div>
  </div>
);

}

export default Sidebar;
