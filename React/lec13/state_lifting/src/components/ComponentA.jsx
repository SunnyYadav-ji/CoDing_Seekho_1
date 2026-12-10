import { useState } from "react";


export default function ComponentA({count,setCount}){
    // const [count, setCount] = useState(0);
    
        return(
            <>
            Hello from CompoA <br />
            <button onClick={()=>setCount(count + 1)}> CountA:{count}</button>
            </>
        )
}