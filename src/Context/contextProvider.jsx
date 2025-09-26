 import React, { useState } from 'react'
import Mycontext from './MyContext'
 
 function ContextProvider({children}) {
    const [toggle,setToggle]=useState(true)
   return (
      <>
        <Mycontext.Provider value={{toggle,setToggle}}> 
        {children}
        </Mycontext.Provider>
      </>
      
   )
 }
 export default ContextProvider









 