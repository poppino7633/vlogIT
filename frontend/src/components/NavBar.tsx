import './NavBar.css'
import logo from '../assets/logo.svg'
import { Link } from "react-router-dom";

function Logo() {
  return (
    <div className="logo_container">

      <span className="logo_text"> Vlog </span>
      <img className="logo_image" src={logo} width="50" height="55" />

    </div>
  );
}

export default function NavBar() {
  return (
    <div className="navbar_container">
      <Logo />
      <div className="navbar_auth_container">
        <Link to="/login" className="login_button">
          Login
        </Link>
        <Link to="/register" className="register_button">
          Register
        </Link>
      </div>
    </div>
  );
}
