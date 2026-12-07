import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import logo from "../assets/logo.svg";
import { useAuth } from "../context/AuthContext";

import "./NavBar.css";

function Logo() {
  return (
    <Link to="/" className="logo_container">
      <span className="logo_text">Vlog</span>

      <img
        className="logo_image"
        src={logo}
        alt="IT"
      />
    </Link>
  );
}

export default function NavBar() {
  const { isAuthenticated, loading, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  async function handleLogout() {
    try {
      await logout();
      setMenuOpen(false);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <header className="navbar_container">
      <Logo />

      <button
        type="button"
        className={`navbar_toggle ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(open => !open)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="navbar_navigation"
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="navbar_navigation"
        className={`navbar_auth_container ${
          menuOpen ? "navbar_menu_open" : ""
        }`}
      >
        <Link to="/search" className="search_button">
          Search
        </Link>

        {!loading && (
          isAuthenticated ? (
            <>
              <Link to="/profile" className="profile_button">
                Profile
              </Link>

              <button
                type="button"
                className="logout_button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login_button">
                Login
              </Link>

              <Link to="/register" className="register_button">
                Register
              </Link>
            </>
          )
        )}
      </nav>
    </header>
  );
}
