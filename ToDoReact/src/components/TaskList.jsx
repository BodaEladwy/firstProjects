import TaskItem from "./TaskItem"

function TaskList({tasks ,deleteTask ,doneTask}){





return (


<div className="manyTasks" >


{tasks.map((task ) => (<TaskItem task={task} deleteTask={deleteTask} doneTask={doneTask} key={task.id} ></TaskItem>))}  


</div>

)
}






export default TaskList