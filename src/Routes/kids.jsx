import React from "react";
import { Link } from "react-router-dom";
function kids() {
  return (
    <div>
      <Link to="/kids/Topwear">
        <button>top wear </button>
      </Link>

      <Link to="/kids/Bottomwear">
        <button>bottom wear </button>
      </Link>

      <Link to="/kids/Footwear">
        <button>footwear</button>
      </Link>
    </div>
  );
}

export default kids;
