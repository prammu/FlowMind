//import React from 'react' 
import React ,{ useState } from 'react'
export default function Taskform({addTask}) {
    const [task, setTask] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [category, setCategory] = useState("General")
    
    const handlesubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        addTask({ task, priority, category, completed: false });

        //reset state
        setTask("");
        setPriority("Medium");
        setCategory("General");
    }   

    return (
        <form onSubmit={handlesubmit} className='task-form'>
           <div id='inp'>
                <input type="text" placeholder='Enter your task here' onChange={(e) => setTask(e.target.value)} value={task} />
                <span><button type="submit">Add Task</button></span>
                <br/>
              </div>
                <div id='btns'>
                    <select onChange={(e) => setPriority(e.target.value)} value={priority}>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                    <select onChange={(e) => setCategory(e.target.value)} value={category}>
                        <option value="general">General</option>
                        <option value="work">Work</option>
                        <option value="personal">Personal</option>
                    </select>
                </div>
        </form>
    )
}