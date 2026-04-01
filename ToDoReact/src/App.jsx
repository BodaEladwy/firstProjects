import { useState ,useEffect } from "react"
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import TaskItem from "./components/TaskItem";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App(){
const [theme , setTheme]=useState("default");
const [errorMsg , setError]=useState("");
const [inputValue, setInputValue] = useState("");
const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) ||[]);
const [time , setTime]=useState("")
function addTask(){
 if (inputValue.trim() === ""){  setError("Task Is Empty ,Please Enter Your Task !")
   setTimeout(() => setError(""), 3000)

      return ;};
    
    setTasks([...tasks, {text : inputValue , id : Date.now() , done : false } ]);
    setInputValue("");
    setError("");  
  

}

function deleteTask(id) {
  setTasks(tasks.filter((task) => task.id !== id))
}


function doneTask(id){
  setTasks(tasks.map((task) => task.id === id ?{ ...task , done: !task.done } : {...task}))

}
useEffect(()=>{
localStorage.setItem("tasks",JSON.stringify(tasks))
},[tasks])
useEffect(() => {

  
   document.body.className = "default"

  const interval = setInterval(() => {
    setTime(new Date().toLocaleTimeString())
  }, 1000)

  return () => clearInterval(interval)
}, [])

function switchTheme(theme){
  document.body.className = theme 
  setTheme(theme)

}
return(
  
<div className={theme}>
<ThemeSwitcher switchTheme={switchTheme} ></ThemeSwitcher>

  <h1>Just Do It.</h1>

<TaskInput inputValue ={inputValue} setInputValue={setInputValue}  addTask ={addTask} errorMsg ={errorMsg} ></TaskInput>
 
<p className="time">Done on 26.9.2025 by me<br />{time} </p>

  <TaskList tasks={tasks}  deleteTask={deleteTask} doneTask={doneTask} >   </TaskList>


</div>


)
}





export default App