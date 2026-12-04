import './NavBar.css'
import logo from '../assets/logo.svg'
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

function Logo() {
  return (
    <div className="logo_container">

      <span className="logo_text"> Vlog </span>
      <img className="logo_image" src={logo} width="50" height="55" />

    </div>
  );
}

export default function NavBar() {
  const { isAuthenticated, loading, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="navbar_container">
      <Logo />
      <div className="navbar_auth_container">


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

      </div>
    </div>
  );
}
