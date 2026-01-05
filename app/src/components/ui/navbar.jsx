import React from "react";
import { Link } from "react-router-dom";
import style from "./navbar.module.css";

function NavBar() {
  return (
    <nav className={style.navbar}>
      <div className={style.titleName}>Good Food</div>
      <ul className={style.navLinks}>
        
        <li key="home">
          <Link to="/">
            <b>Home</b>
          </Link>
        </li>
        <li key="meals">
          <Link to="/all-meals">
            <b>Menu</b>
          </Link>
        </li>
        <li>
          Reservation
        </li>
        <li>91775367</li>
      </ul>
      
    <Link to="/all-meals" className={style.orderNowBtn}>
  Order Now
</Link>
    </nav>
  );
}

export default NavBar;
