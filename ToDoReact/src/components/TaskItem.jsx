function TaskItem({task ,deleteTask ,doneTask}){






// 

    return(


   
<p className={task.done ? "done" : ""}> {task.text} 
 <button className="deleteBtnClass" onClick={()=>(deleteTask(task.id))}><i className="fas fa-trash"></i></button>
 <button onClick={()=>(doneTask(task.id))}><i className="fas fa-check"></i></button> </p>

   
    )
}
export default TaskItem