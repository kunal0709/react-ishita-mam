 import React from 'react'
 
 function Card( {toggle}) {
   return (
     <div>
    {
        toggle ? <p>day</p>
        : 
        <p>night</p>
    }
     </div>
   )
 }
 
 export default Card
 