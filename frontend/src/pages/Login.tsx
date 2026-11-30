import { Link } from "react-router-dom";
import "./Login.css";
import "./Auth.css";
import emailIcon from "../assets/mail.svg";
import passwordIcon from "../assets/lock.svg";

export default function Login() {
  return (
    <div className="auth_container login_container">
      <h1 className="auth_title login_title">
        Bine ai revenit<br />
        influencer IT!
      </h1>

      <form className="auth_form login_form">
        <div className="auth_input">
          <img src={emailIcon} alt="" />
          <input type="email" placeholder="E-mail" required />
        </div>

        <div className="auth_input">
          <img src={passwordIcon} alt="" />
          <input type="password" placeholder="Password" required />
        </div>

        <button type="submit" className="auth_submit">
          Log in
        </button>
      </form>
      <Link to="/forgot-password" className="forgot_password">
        Forgot password
      </Link>

      <p className="signup_text">
        No account? Press here to <Link to="/register">sign up</Link>.
      </p>
    </div>
  );
}
