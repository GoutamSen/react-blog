import { useEffect, useState } from "react";

function ClockTask({color}) {

    const [time,setTime]=useState(0);

    useEffect(()=>{
      setInterval(()=>{
        setTime(new Date().toLocaleTimeString());
      },1000);
    })

    return <div style={{background:"black"}}>
        <h1 style={{color:color}}>{time}</h1>
    </div>
}

export default ClockTask;

