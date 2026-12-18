import { useState } from "react"

function ToDoApp()
{
    const [tname,settname] = useState(null)
    const [tlist,settlist] = useState([])
    function addtask(e)
    {
        e.preventDefault()
        if(tname!==null)
        {
            settlist([...tlist,tname])
            settname("")
        }
        else
        {
            alert("Enter Task")
        }
    }
    function deltask(i)
    {
        if(window.confirm("Are you sure to delete?"))
        {
            settlist(tlist.filter((task,index)=>index !== i))
            //tlist = ["PayBills, Assignments, Grocery"]
            
            // const tasklist = [...tlist]
            // tasklist.splice(i,1)
            // settlist(tasklist)
        }
    }
    return(
        <>
            <h2>ToDo App</h2>
            <form name="form1" onSubmit={addtask}>
                <input type="text" value={tname} name="taskname" required placeholder="Task Name" onChange={(e)=>settname(e.target.value)}/>
                <button type="submit">Add Task</button><br/>
            </form>
            {
                tlist.length>0?
                <>
                    <h3>Added Tasks</h3>            
                    <ol>
                        {
                            tlist.map((tname,i)=>
                                <li key={i}>{tname} <button onClick={()=>deltask(i)}>Delete</button></li>
                            )
                        }
                    </ol>
                </>:null
            }
        </>
    )
    
}
export default ToDoApp