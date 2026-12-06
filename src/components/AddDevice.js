import { useState } from "react";

function AddDevice() {

const [device,setDevice]=useState("");

return (
<div>

<h2>Add Device</h2>

<input
type="text"
placeholder="HHT ID"
value={device}
onChange={(e)=>setDevice(e.target.value)}
/>

<button>Add</button>

</div>
);
}

export default AddDevice;