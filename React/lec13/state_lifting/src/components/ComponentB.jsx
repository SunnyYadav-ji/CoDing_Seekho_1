import { useState } from "react";

export default function ComponentB({count,setCount}){
    // const [count, setCount] = useState(0);
    
         return(
            <>
            Hello from CompoB <br />
            <button onClick={()=>setCount(count + 1)}> CountB:{count}</button>
            </>
        )
     
}