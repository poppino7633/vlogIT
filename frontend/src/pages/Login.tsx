import { Link } from "react-router-dom";
import "./Auth.css";
import emailIcon from "../assets/mail.svg";
import passwordIcon from "../assets/lock.svg";

import { useState } from "react";
import type { SubmitEventHandler } from "react";

import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError("Login failed");
    }
  }

  return (

    <main className="auth_page">
      <div className="auth_container login_container">
        <h1 className="auth_title login_title">
          Bine ai revenit<br />
          influencer IT!
        </h1>

        <form
          className="auth_form login_form"
          onSubmit={handleSubmit}
        >
          <div className="auth_input">
            <img src={emailIcon} alt="" />
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth_input">
            <img src={passwordIcon} alt="" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p>{error}</p>}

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
    </main>
  );
}
