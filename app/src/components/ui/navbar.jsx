import React from "react";
import { Link } from "react-router-dom";
import style from "./navbar.module.css";

function NavBar() {
  return (
    <nav className={style.navbar}>
      {/* Clickable Logo */}
      <Link to="/" className={style.logoLink}>
        <div className={style.titleName}>Good Food</div>
      </Link>

      <ul className={style.navLinks}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/all-meals">Menu</Link>
        </li>
        <li>
          {/* Even if you don't have a page yet, use a Link for hover consistency */}
          <Link to="/reservations">Reservation</Link>
        </li>
        <li>
          {/* tel: link makes it clickable on smartphones */}
          <a href="tel:+4591775367" className={style.phoneLink}>91 77 53 67</a>
        </li>
      </ul>

      <Link to="/all-meals" className={style.orderNowBtn}>
        Order Now
      </Link>
    </nav>
  );
}

export default NavBar;