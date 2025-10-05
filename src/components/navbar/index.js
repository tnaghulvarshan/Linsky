import React from "react";
import "./index.css"; // custom CSS
import { Link } from "react-router-dom";
 
function NavbarComponent() {
  return (
    <div>
      {/* Top Blue Bar */}
      <div className="top-bar d-flex justify-content-between align-items-center px-3">
        <span className="brand-text">Linksy</span>
        <div className="d-flex align-items-center">
     
        <Link to="/login"> <a href="#login" className="login-text me-2">Account Login</a></Link> 
         
          <span className="profile-circle">NV</span>
        </div>
      </div>

      {/* White Nav Menu */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container-fluid">
          {/* Logo */}
          <a className="navbar-brand logo-text" href="#">LINKSY</a>

          {/* Toggle (mobile) */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <Link to="/home" className="nav-item">
                <a className="nav-link" href="#about">Home</a>
              </Link>
              <li className="nav-item">
                <a className="nav-link" href="#feed">Feed</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#join">Join Team</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#faq">Faqs</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavbarComponent;
