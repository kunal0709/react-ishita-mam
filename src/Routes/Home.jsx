import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <Link to="/Men">
        <button>Men's</button>
      </Link>

      <Link to="/Women">
        <button>Women's</button>
      </Link>

      <Link to="/Kids">
        <button>Kid's</button>
      </Link>
    </div>
  );
};

export default Home;
