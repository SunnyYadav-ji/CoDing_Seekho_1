import { useState } from 'react'
import './App.css'
import { Button } from "@/components/ui/button";
import { LoginForm } from "@/components/login-form"
import { SignupForm } from "@/components/signup-form"

//  function App() {
//   const [islogin,setLogin] = useState(false);
//   return (
//     <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      
//         {
//           islogin ?  <LoginForm className="w-full max-w-sm md:max-w-4xl" />: <SignupForm className="w-full max-w-sm md:max-w-4xl"/>

//         }
        
    
//     </div>

    
//   )
// }


function App() {
const [islogin, setLogin] = useState(true);

return (
<div className="flex min-h-svh flex-col items-center justify-center bg-mute p-6 md:p-10">

  {islogin ? (
    <LoginForm
      className="w-full max-w-sm md:max-w-4xl"
      onToggle={() => setLogin(false)}
    />
  ) : (
    <SignupForm
      className="w-full max-w-sm md:max-w-4xl"
      onToggle={() => setLogin(true)}
    />
  )}

</div>

);
}

export default  App