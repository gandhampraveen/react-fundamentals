import { useState,useRef } from "react";

export const StopWatch =()=>{
    const [time,setTime]=useState(0);
    const IntervalId=useRef(null);

    const start=()=>{
        IntervalId.current=setInterval(()=>{
            setTime((prevTime)=>prevTime+1)
        },1000)
    }
    const stop=()=>{
        clearInterval(IntervalId.current)
        
    }
    const reset=()=>{
        setTime(0)
    }
    return(
    <div>
    <h2>Time:{time}</h2>
    <button onClick={start}>Start</button>
    <button onClick={stop}>Stop</button>
    <button onClick={reset}>Reset</button>
    </div>
    );
};