 import React from 'react'
import Mycontext from './Context/MyContext'

 
 function Nav() {
    const {toggle,setToggle}=useContext(Mycontext)
return (
    <div>
    <nav>
        <button onClick={()=>{
        setToggle(!toggle)
        }}> switch there</button>
    </nav>
</div>
   )
 }
 
 export default Nav
 





