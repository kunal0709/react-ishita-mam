  // import React,{useRef, useState} from 'react'
  
  // function Usefer() {
  //    const pararef= useRef()
  //         const countFer=useRef(0)
  //      const [count,setCount]  =useState(0)


  //      // function changeBG(){
  //     //   console.log(pararef.current );
  //     // pararef.current.style.background="red"
  //     // } 
  //             // useref
  //       function countHandler(){
  //           console.log(countFer.current +=1);

  //       }
  //   return (
  //     <div>
        
  //           <button onClick={countHandler}> increment</button>
  //           {countFer.current}
  


  //           <button onClick={()=>setCount(count+1)}>  INC</button>
  //       {count}
            
  //     </div>
  //   )
  // }
  
  // export default Usefer  
    



  import React, { useReducer } from 'react'
   import reduce from "./reduce.js"
import initialState from './components/intinalState'
  
    
  function Usefer() {
         const [ state,dispatch]=useReducer(reduce,initialState)

    return (
      
      <div>
        {state.count}

     <button  onClick={ ()=>dispatch({
      type:"increment"
     })}>increment</button>

      <button  onClick={()=>dispatch({
        type:"decrement"
      })}>decrement</button>

      <button onClick={()=>dispatch({
        type:"reset"
      })}>reset</button>
      </div>
    )
  }

  export default Usefer
  
    