//  import React, { useState } from 'react'

//  function Prea() {

//    const [Count, setCount]=useState(0) 


//    return (
//      <div>
//             <h1>  numer is  {Count}</h1>  
//                 <button onClick={()=>setCount(Count+10)}>click</button>
//                  <button onClick={()=>setCount(Count-10)}>decrement</button>
                
//      </div>
//    )
// }
//  export default Prea



//Q! form submit  handler

//      Normal HTML me form submit karte hi page reload hota hai.
// React me hume reload nahi chahiye, isiliye e.preventDefault() use karte hain


//   import React, { useState } from "react"
     
// function Prea(){
       
//      const [user,setUser]= useState(' ')

//   const Submit=(e)=>{
//     e.preventDefault()  
//     console.log(user);
//     setUser(' ')

//   }
//   return(
//     <div>
//         <form  onSubmit={(e)=>{
//         Submit(e)
       
//         }}>
        
//         <input  value={user}
//           onChange={(e)=>{
//          setUser(e.target.value)

//           }}  
//         type="text" placeholder="enter your name " />
//         <button >submit</button>
//         </form>
//       </div>
//   )
// }
// export default Prea






  // Q! useffect

// import React, { useEffect, useState } from 'react'

// function App() {

//        const [count,setCount]=  useState(0)
//          const [total,setTotal]=useState(1)

//           useEffect(()=>{
//                 alert("varsha rawat plase wait ")
//                console.log("heeelo");
//           },[count] )          
//           function Hand(){
//            setCount( count+1)
//                }
//                  function Total(){
//                     setTotal( total+1)
//                  }
//      return (
//        <div>
//              <button onClick={Hand}>click</button>
//               {count}
//                <button onClick={Total}>Dawo</button>
//                {total}
//        </div>
//      )
//    }
   
//    export default App
   












