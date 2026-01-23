  import "./signin.css";
  import { useState } from "react";
  import{useNavigate}  from "react-router-dom";
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;


  function Signin() { 
  const[email,setEmail]= useState("");
  const[password,setPassword] = useState("");
  const navigate = useNavigate();

  async function handlesignin() {
    if(!email||!password){
  alert("email and passwoard required")
  return;
    }
  const res = await fetch(`${BACKEND_URL}/signin`,{
    method: "POST",
    headers:{
      "content-type": "application/json",
    },
    body: JSON.stringify({
      email,
      password
    }),
  });

  const data = await res.json();
  if(res.ok){
    localStorage.setItem("token",data.token);
    alert("login successfully")
    navigate("/createtodo")
  }else{
    alert(data.error);
  }

  }

    return (
      <div className="signin-box">
        <h3>Sign in</h3>
        <h5>Signin to manage your <br /> tasks efficiently</h5>
        {/* <h6>Please enter your details</h6> */}

        <input type="email" placeholder="Email" value={email}  onChange={(e)=>setEmail(e.target.value)}/> <br />

        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /> <br />

        <button onClick={handlesignin}>Signin</button>
      <p>
    don't have an account{" "}
    <span
      style={{ color: "blue", cursor: "pointer" }}
      onClick={() => navigate("/signup")}
    >
      signup
    </span>
  </p>
      
      </div>
    );
  }

  export default Signin;
