import "./createtodo.css"
import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";


function Createtodo(){
    const[task ,settask ] = useState("");
    const[todos , settodoes] = useState([]);
    const[completetodos,setcompletetodos] = useState([]);
    const[celebration , setcelebration] = useState(false);
    const [showCompleted, setShowCompleted] = useState(false);

    const { width, height } = useWindowSize();


function addtodo(){
    if(task === "")
        return;
    settodoes([...todos , {text:task,complete:false}]);
    settask("");
}

function deleteCompleted(index) {
  const updated = completetodos.filter((_, i) => i !== index);
  setcompletetodos(updated);
}



function completetodo(index){
    const todoToComplete = todos[index];
const updatetodo =  todos.filter((_, i)=> i !== index)
settodoes(updatetodo);
// add in complete 
setcompletetodos([...completetodos,todoToComplete])
    setcelebration(true);
    setTimeout(()=>{
        setcelebration(false);
    },1000)
}
    return(
        <div className="createtodo">

  {celebration && <Confetti 
     width={width.innerWidth}
    height={height}
    numberOfPieces={500}
    gravity={0.3}
    recycle={false}
  />}

 <div id="sidebar">
    <p><IoMdAdd/> Add task</p> 
    <ul>
        <li>search</li>
        <li>inbox</li>
        <li>todo</li>
        <li>upcoming</li>
        <li>filters&Label</li>
        {/* <h4 onClick={()=> setShowCompleted(true)}>Completed ({completetodos.length})</h4> */}
    </ul> <br /> <br />
    <h4
  className="completed-btn"
  onClick={() => setShowCompleted(true)}
>
  Completed ({completetodos.length})
</h4>
    <h4>my project</h4>     
    <li>Getting started</li>
 </div>


       <div className={`completed-panel ${showCompleted ? "open" : ""}`}>
  <div className="panel-header">
    <h3>Completed Todos</h3>
    {/* <button onClick={() => setShowCompleted(false)}>✖</button> */}
  </div>

  {completetodos.length === 0 && <p>No completed tasks</p>}

  {completetodos.map((todo, index) => (
    <div key={index} className="completed-item">
      <span>{todo.text}</span>
      <button onClick={() => deleteCompleted(index)}>🗑</button>
    </div>


  ))}
</div>

<div id="inbox">
<h1>TODO LIST</h1>
<input placeholder="Enter todo" type="text" value={task} onChange={(e)=> settask(e.target.value)} id="input1" /> 
<button onClick={addtodo}>+ Add</button>

{todos.map((todo , index)=>(
    <div key={index} className="todo-item">
        <input id="input2" type="checkbox" 
     onChange={(()=>{completetodo(index)})} />
   <span id="todo.item-input" className={todo.complete ? "done" : ""}>
              {todo.text}
            </span>
     </div>

))}
</div>
        </div>   
        
        
    )
   
}

export default Createtodo