import { useState } from "react";
import "./deshboard.css"; 
import Signin from "./signin";
// import Signup from "./sign.up";



import { GoTasklist } from "react-icons/go";
import { RiDownload2Fill } from "react-icons/ri";
import { SiFigshare } from "react-icons/si";
import { MdWorkspacesFilled } from "react-icons/md";
import { FaQuoteRight } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";

function Deshboard({onSignup}){
const [showsignin, setshowsignin] = useState(false);
// const[signup , setsignup] = useState(false);
  return (
    <div id="wrapper">
      {/* <Signup/> */}
      <Navbar  onsignin = {()=> setshowsignin(!showsignin)} onSignup={onSignup} />
        {showsignin && <div className="overlay" onClick={()=>setshowsignin(false)}>
          <div className="model-wrapper" onClick={(e)=>e.stopPropagation()}>
<Signin/>
          </div>
        </div> }
      <Page/>
      <Task/>
      <Feedback/>
      <Span/>
      <Update/>
    </div>
  )
}

function Navbar({onsignin , onSignup}){
return(
  <div id="navbar">
    <div id="couple">
 <h4><GoTasklist/>  
      </h4>
     <h3>Taskify</h3>
    </div>
    
    <ul>
      <li> <b>feature</b></li>
      <li><b>how it work</b></li>
      <li><b>testimonials</b></li>
      <li><b>pricing</b></li>
    </ul>
    <div id="login">

      
      <div id="signin" onClick={onsignin}> <b> sign in </b> </div>


<div id="signup-button"><button onClick={onSignup}> <b>sign up</b></button></div>
    </div>
    
  </div>
)
}


function Page(){
return(
<div id="page">

<div id="text">
  <h1><b>Organise <br />
 Your life <br />
 Accomplish <br />
 More
 <br /> <br />
  </b></h1> 
  <p>
  Taskify is the intelligent todo <br />
  app designed to help you streamline <br /> 
  your daily tasks, projects, and goals  <br />
   with easy
  </p>
<button>start for free trial</button>
</div>

<div id="img">
  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGQlfB9iSJxszPJ445yKKVyzhunYyUN4y1IA&s" alt="" />
</div>
</div>
)
}

function Task(){
return(
<span id = "task">
  <div id="text">
<h2><b>Getting started with Taskify is simple</b></h2>
  </div>

<div id="component"> 

<div id="dowland">
    < RiDownload2Fill  id="p1"/> 
  <h3>Dowland the app</h3>
  <h5>et Taskify on any device.br <br />
     Available on web, iOS, and  <br />
     Android to keep your tasks <br />
      in sync everywhere.</h5>
</div>


<div id="workflow">
   <MdWorkspacesFilled id="p2"/>
  <h3>Personilize your work</h3>
  <h5>Customize lists, <br />
     set due dates, and create <br />
     tags to fit your unique style. <br />
      Make Taskify truly yours.</h5>
</div>


<div id="goals">
   <SiFigshare id="p3"/>
  <h3>Achieve your Goals</h3>
  <h5>
    tay organized, collaborate <br />
    effectively, and complete <br />
    your projects with unparalleled <br />
     efficiency and focus.
  </h5>
</div>  </div>
</span>
)
}


function Feedback(){
return(
  <div>

<div id="experience">
  <h1>See What your user are saying</h1> </div>
 
 <div className = "feedback">
<div className="users1">
<FaQuoteRight/> <br />
<p>Taskify transformed my productivity! <br />
   The clean interface and powerful features <br />
    make managing projects a breeze. Highly <br />
     recommended for busy professionals.</p>
      <div id = "join1">
       <div>  <CgProfile/></div>
<div id="userx"> <h6 >Ravi.rao.</h6> tech lead at annovate soluation </div>
     </div>
</div>
<div className="users2">
<FaQuoteRight/> <br />
<p>Taskify transformed my productivity! <br />
   The clean interface and powerful features <br />
    make managing projects a breeze. Highly <br />
     recommended for busy professionals.</p>
     <div id = "join1">
       <div>  <CgProfile/></div>
<div id="usery"> <h6 >Emili R.</h6>  producer comapny as techcorp </div>
     </div>
</div>

</div>
  </div>
)
}


function Span(){
  return(
    <div className= "span" >
      <div id="product">
<ul>
  <li><b>Product</b></li><br />
  <li>feature</li>
  <li>pricing</li>
  <li>integration</li>
  <li>updates</li>
</ul>
      </div>

      <div id="company">
<ul>
  <li><b>Company</b></li><br />
  <li>About us</li>
  <li>Blog</li>
  <li>Contact</li>
</ul>
      </div>

      <div id="resources">
        <ul>
          <li><b>Reasources</b></li><br />
          <li>help center</li>
          <li>API Docs</li>
          <li>Community</li>
          <li>Security</li>
        </ul>
      </div>

      <div id="support">
        <ul>
          <li><b>Support</b></li> <br />
          <li>FAQ</li>
          <li>Support ticket</li>
          <li>System status</li>
          <li>Team os service</li>
        </ul>
      </div>

    </div>
  )
}


function Update(){
return(
  <div id="update">
    <b>Stay updates</b>
<br />
<h5>Subscribe to our newsletter for <br />
   the latest updates and tips.</h5>
   <input type="text"  placeholder=" &#9993; your email address"/>  <br />
   <button>Subscribe</button> <br /><br />
<center id="center"> &copy; 2026 Tasking inc. All right reversed</center>

  </div>
)
}


export default Deshboard