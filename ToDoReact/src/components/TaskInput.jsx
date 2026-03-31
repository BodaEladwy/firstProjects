function TaskInput({ inputValue, setInputValue, addTask, errorMsg  })
{


    return(

        <div className="main">


<input 
className="tasks"
placeholder="put in here your tasks"
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
/>
<button
id="inPutBtn" className="btnStyle" 
  onClick={addTask}
>
  I Got This !
</button>

  {errorMsg && <footer>{errorMsg} </footer>}

 
        </div>
    )
}

export default TaskInput ;