import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "./N.css";

function Navbar({ user }) {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    // Code to handle logout (clear session, etc.)
    // For now, let's just reload the page
    window.location.reload();
  };

  return (
    <div className='nav'>
      <header className={isSticky ? "sticky" : ""}>
        <a href="#" className="logo">
          <h1>Shama Lux</h1>
        </a>
        <ul className={`navmenu ${isMenuOpen ? "open" : ""}`}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/femme">Femme</Link>
          </li>
          <li>
            <Link to="/homme">Homme</Link>
          </li>
          <li>
            <Link to="/accessoire">Accessoire</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
        <div className="nav-icon">
          {user ? (
            <div>
              <span>{user.username}</span>
              <Link to="#">
                <i className="bx bx-user"></i>
              </Link>
            <a  className="b"onClick={handleLogout}>Déconnexion</a>
              
            </div>
          ) : (
            <Link to="/inscription">
              <i className="bx bx-user"></i>
            </Link>
          )}
          <Link to="/cart">
            <i className="bx bx-cart"></i>
            {cartItems.length > 0 && <span className="badge">{cartItems.length}</span>}
          </Link>
          <i className={`bx bx-menu ${isMenuOpen ? "bx-x" : ""}`} id="menu-icon" onClick={toggleMenu}></i>
          
        </div>
      </header>
    </div>
  );
}

export default Navbar;
