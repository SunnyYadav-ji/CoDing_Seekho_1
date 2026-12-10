// import { useState } from 'react'
// import './App.css'


// function ChillerTodo({todo,del}){

//   return(
//     <div>
//       <p>{todo.name}</p>
//       <button onClick={()=> del(todo.id)}>Delete</button>
//     </div>
//   )
// }


// function App() {
//   const [count, setCount] = useState(0)
//   const[todos, setTodos] = useState([
//     {
//     id :1,"name":"React padhna hai"
//     },
//     {
//     id:2,"name":"js Revise karni hai"
//     }
//   ]);


//   function handleDelete(id){
//     setTodos(todos.filter((todo)=> todo.id !== id));
//   }

//   return (
   
//    <>
//     {/*todo application*/}
//    <button onClick={()=>setCount(count + 1)}>count :{count}</button>
//     {
//       todos.map((items)=>(
//       <ChillerTodo 
//           todo={items} 
//           del={handleDelete}
//        />
//         ))
//       }
//    </>
//   )
// }

// export default App



import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  

  const [items ,setItems] = useState([
    { id:1 ,name: "Apple", price: 100 ,quantity:9},
    { id:2 ,name: "Banana", price: 40 ,quantity:5},
    { id:3 ,name: "Mango", price: 80 ,quantity:8},
    { id:4 ,name: "Orange", price: 60 ,quantity:12},
  ]);

  function add(id){
    setItems(items.map(item => item.id === id ?{...item,quantity:item.quantity -1}
      : item
    ));
  }
  
  function sub(id){
   setItems(items.map(item => item.id === id && item.quantity > 0 ?{...item, quantity: item.quantity -1}
   : item
   ));
  }





  return (
    <div>
      <input
        placeholder="Search item..."
        onChange={(e) => setSearch(e.target.value)}
      />

      { items.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()))
      .map((item) => (<p key={item.id}>{item.name} - ₹{item.price} - {item.quantity}</p>  
      // <button onClick={()=>{item.quantity} ={items.quantity=== 0}>+</button>
      // <button onClick={() => add(item.id)}> - </button>
   
   ))}
    </div>
  );
}

export default App;