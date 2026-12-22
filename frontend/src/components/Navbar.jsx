
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <span>🏠</span>
        <div>
          <h2>Maa Umiya Dham</h2>
          <small>Hostel Management</small>
        </div>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/rooms" onClick={closeMenu}>Rooms</NavLink>
        <NavLink to="/facilities" onClick={closeMenu}>Facilities</NavLink>
        <NavLink to="/gallery" onClick={closeMenu}>Gallery</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

        <Link
          to="/apply-hostel"
          className="nav-apply-btn"
          onClick={closeMenu}
        >
          Apply Now
        </Link>

        <Link to="/login" className="nav-login" onClick={closeMenu}>
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
