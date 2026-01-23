import "./signup.css"  
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function Signup(){
const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const navigate = useNavigate();

    async function handlesignup() {
        const res = await fetch(`${BACKEND_URL}/signup`,{
            method : "post",
            headers:{
                "content-type":     "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password,
            })
        });
        const data = await res.json();
        if(res.ok){
            alert("sign successfully");
            navigate("/signin")
        }else{
            alert(data.error)
        }
}

return (    
    <div className="signup-wrapper">
    <div id="signup-page">

<h2> <b> Create an account </b></h2> 

<input placeholder="full name " type="text" value={name}  onChange={(e) => setName(e.target.value)} /> <br />
<input type="text" value={email}  placeholder="Email"  onChange={(e) => setEmail(e.target.value)} /> <br />
<input type="password" value={password} placeholder="password"  onChange={(e) => setPassword(e.target.value)} /> <br />
<button onClick={handlesignup}>Sign up</button> <br />

<center><p>By signing up, you agree with the <br />
 <u>Terms of Use & Privacy Policy </u> </p></center>
    </div>
     </div>
)
}   




export default Signup