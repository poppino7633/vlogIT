import { useAuth } from "../context/AuthContext";

import turtle from "../assets/home/turtle.svg";
import logo from "../assets/home/logo.svg";
import selfieStick from "../assets/home/selfie-stick.svg";
import characters from "../assets/home/characters.svg";

import "./Home.css";

export default function Home() {
  const { isAuthenticated, loading } = useAuth();

  return (
    <main className="home_container">
      <section className="home_hero">
        <div className="home_hero_frame" />

        <img
          className="home_hero_turtle"
          src={turtle}
          alt=""
        />

        <div className="home_brand">
          <img
            className="home_brand_logo"
            src={logo}
            alt="IT"
          />
          <h1>VLOGS</h1>
        </div>

        <img
          className="home_hero_selfie"
          src={selfieStick}
          alt=""
        />

        <img
          className="home_hero_characters"
          src={characters}
          alt=""
        />
      </section>

      <section className="home_welcome">
        <p>
          {loading
            ? "\u00A0"
            : isAuthenticated
              ? "Ai intrat în cont! Hai cu vlog"
              : "Bine ai venit la platforma de vloguri a departamentului de IT!"}
        </p>
      </section>

      <section className="home_bottom">
        <img
          className="home_bottom_selfie"
          src={selfieStick}
          alt=""
        />

        <img
          className="home_bottom_turtle"
          src={turtle}
          alt=""
        />

        <img
          className="home_bottom_characters"
          src={characters}
          alt=""
        />

        <footer className="home_socials">
          {/* Social media links go here */}
        </footer>
      </section>
    </main>
  );
}
