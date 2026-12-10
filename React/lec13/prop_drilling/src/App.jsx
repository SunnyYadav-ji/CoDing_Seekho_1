import Dashboard from "./components/Dashboard"
import { UserContext } from "./context/userContext"

function App() {

  // const name ="Coding Seekho"

  return (
    <>
      <p> hello form App</p>

      {/* <UserContext.Provider value={name}>
         <Dashboard/>
       </UserContext.Provider>      */}

      <Dashboard/>

    </>
  )
}

export default App