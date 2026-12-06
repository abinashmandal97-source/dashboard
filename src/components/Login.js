import { useState } from "react";

function Login() {

const [user,setUser] = useState("");
const [pass,setPass] = useState("");

const login=()=>{

if(user==="admin" && pass==="admin123"){
alert("Login Success");
}else{
alert("Invalid User");
}

};

return(

<div>

<h1>Warehouse Login</h1>

<input
type="text"
placeholder="Username"
onChange={(e)=>setUser(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPass(e.target.value)}
/>

<button onClick={login}>
Login
</button>

</div>

);

}

export default Login;