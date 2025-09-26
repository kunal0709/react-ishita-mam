import React from "react";
import { Link } from "react-router-dom";

function Women() {
  return (  
    <div>
        <Link  to="/Women/Topwear">
         <button >top wear </button>
         </Link>
     
      <Link to="/Women/Bottomwear">
      <button >bottom wear </button>
      </Link>
      
      <Link to="/Women/Footwear">
       <button >footwear</button>
      </Link>
    </div>
  );
}

export default Women;
