import React from "react";
import "./Nav.css";
import { Link, useLocation } from "react-router-dom";
function RoutesNav() {
  const location = useLocation();
  return (
    <div>
      <nav className="nav">
        <Link to="/Home">
          <button className={location.pathname === "/Home" ? "active" : " "}>
            Home
          </button>
        </Link>
        <Link to="/Contact">
          <button className={location.pathname === "/Contact" ? "active" : ""}>
            Contact
          </button>
        </Link>
        <Link to="/About">
          <button className={location.pathname === "/About" ? "active" : ""}>
            About
          </button>
        </Link>

        <Link to="/CartCom">
        <button > adto cart</button>
        </Link>
      </nav>
    </div>
  );
}

export default RoutesNav;
