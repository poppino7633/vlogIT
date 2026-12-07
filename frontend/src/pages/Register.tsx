import { useState } from "react";
import type { SubmitEventHandler } from "react";
import { useNavigate } from "react-router-dom";

import { API_URL } from "../services/api";

import emailIcon from "../assets/mail.svg";
import passwordIcon from "../assets/lock.svg";
import userIcon from "../assets/person.svg";
import phoneIcon from "../assets/phone.svg";

import "./Auth.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          username: username.trim(),
          phone: phone.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Registration failed"
        );
      }

      navigate("/login");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth_page">
      <div className="auth_container register_container">
        <h1 className="auth_title register_title">
          Pregătit să devii influencer IT?
        </h1>

        <form
          className="auth_form register_form"
          onSubmit={handleSubmit}
        >
          <div className="auth_input">
            <img src={userIcon} alt="" />
            <input
              type="text"
              placeholder="Username"
              autoComplete="username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="auth_input">
            <img src={phoneIcon} alt="" />
            <input
              type="tel"
              placeholder="Telephone"
              autoComplete="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="auth_input">
            <img src={emailIcon} alt="" />
            <input
              type="email"
              placeholder="E-mail"
              autoComplete="email"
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
              autoComplete="new-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="auth_input">
            <img src={passwordIcon} alt="" />
            <input
              type="password"
              placeholder="Confirm Password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="auth_error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth_submit"
            disabled={submitting}
          >
            {submitting ? "Signing up..." : "Sign up"}
          </button>
        </form>
      </div>
    </main>
  );
}
