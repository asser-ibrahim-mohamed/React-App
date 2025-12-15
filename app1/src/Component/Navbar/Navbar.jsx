import React from "react";
import style from "./Navbar.module.css";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>

      <nav className={`navbar navbar-expand-lg ${style.nav}`}>
      
        <div className="container">
          <Link className={`navbar-brand ${style.logo}`} to={"/"}>
            START FRAMEWORK
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
           
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={`nav-link ${style.link}`} to={"/about"}>
                  ABOUT
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={`nav-link ${style.link}`} to={"/portfolio"}>
                  PORTFOLIO
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={`nav-link ${style.link}`} to={"/contact"}>
                  CONTACT
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}