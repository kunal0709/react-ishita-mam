  import React from 'react'
import Card from './card'

   
  function Cards({toggle}) {
    return (
      <div>
<Card   toggle={toggle}/>
<Card   toggle={toggle}/>
<Card   toggle={toggle}/>
<Card   toggle={toggle}/>
      </div>
    )
  }
  
  export default Cards
  