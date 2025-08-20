import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar(){
  const { pathname } = useLocation();

  return (
    <header className="navbar" role="navigation" aria-label="main navigation">
      <div className="nav-left">
        <Link to="/" className="logo">Movie<span style={{color:'var(--accent)'}}>App</span></Link>
      </div>

      <nav className="nav-center" aria-hidden={false}>
        <Link to="/" className={`nav-link ${pathname === "/" ? "active": ""}`}>Home</Link>
        <Link to="/Favorites" className={`nav-link ${pathname === "/Favorites" ? "active": ""}`}>Favorites</Link>
      </nav>

      <div className="nav-right">
        {/* reserved for future items (profile, theme, etc.) */}
      </div>
    </header>
  );
}

export default Navbar;
