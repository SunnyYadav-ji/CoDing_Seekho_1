import { useEffect, useState } from 'react'
import './App.css'

function App() {
  //  const [count ,setCount] = useState(0);
  // const [time,setTime] = useState(new Date().toLocaleString());
  
  const [data ,setData] =useState([]);

  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((response) => response.json()) // Aapka Response.json()
    .then((response) => setData(response)); // Aapka setData(response)
  },[]);


  //  useEffect(()=>{
  //   //  console.log(count);
  //   // setInterval(()=>{
  //   //      setCount(count + 1);
  //   // },1000);


  //   // setCount(count + 1);
  //   // let time_d = new Date();
  //   // console.log(time_d.toLocaleString())

  //   // let data = new Date();
  //   // setTime(data.toLocaleString())
    
  //  const timer = setInterval( ()=>{const localTime = (new Date).toLocaleString()
  //   console.log(localTime);
  //   setTime(localTime);},1000);

  //   return () => clearInterval(timer);
    
  //  } ,[]);
  

  return (
    <>

     {/* <p>count :{count}</p> */}
     <div className="bg-brown">

     {/* <p> time :{time}</p> */}
      
      { data.map((el)=>{
       return  <img 
       src={el.image} />
       })
      }


     </div>
    </>
  )
}

export default App
