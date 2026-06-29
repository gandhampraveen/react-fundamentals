import { useReducer } from "react";

const initialState=0
const Reducer=(state,action)=>{
    switch(action){
        case "increment":
            return state+1
        case "decrement":
            return state-1
        case "reset":
            return initialState
        default:
            return state
    }
};
export const Counter=()=>{
    const [state,dispatch]=useReducer(Reducer,initialState)
    return(
        <div>
            <h1>Counter with Reducer</h1>
            <h2>{state}</h2>
            <button onClick={()=>dispatch("increment")}>Increment</button>
            <button onClick={()=>dispatch("decrement")}>Decrement</button>
            <button onClick={()=>dispatch("reset")}>Reset</button>
        </div>
    );
};
