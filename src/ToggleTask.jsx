import { useState } from "react";

function ToggleTask(){
    const [display,setDisplay]=useState(false);

    return(
        <div>
            <h1>Toggle Task</h1>
            {
                display?<h1>Goutam Sen</h1>:null
            }

            <button onClick={()=>setDisplay(!display)}>Toggle</button>
        </div>
    )
}

export default ToggleTask;