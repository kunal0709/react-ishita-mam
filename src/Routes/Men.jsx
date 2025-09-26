 import React from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom';
import data from '../product.json'
  
 function Men() {
  const  {category} = useParams();
  console.log(category, "cat")

  console.log(data, "all data")

  const newdata = data.filter((item)=> item.subCategory === category)
  console.log(newdata, "newdata")
  
   return (
     <div>
      <Link to="/Men/Topwear">
      <button  > top wear </button>
      </Link>
     <Link to="/Men/Bottomwear">
      <button  >bottom wear </button>
     </Link>
     
     <Link to="/Men/Footwear">
      <button >footwear</button>
      </Link>

      {
        
        
        newdata.map((item) =>(
          <div key={item.id}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>{item.price}</p>
          </div>
        ))
      }
     </div>
   )
 }
  export default Men
 