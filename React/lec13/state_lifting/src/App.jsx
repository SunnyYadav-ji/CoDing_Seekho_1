import { useState } from 'react'
import './App.css'
import ComponentA from './components/ComponentA'
import ComponentB from './components/ComponentB'

function App() {
  const [count, setCount] = useState(0);
   console.log(count);

  return (
    
    
    <>
      <button onClick={()=>setCount(count + 1)} > Count:{count}</button>
      <br />
       hi 
      <br />
      <ComponentA count={count} setCount={setCount}/>
      <br />
      <ComponentB count={count} setCount={setCount}/>
    </>
  
  )
}

export default App
