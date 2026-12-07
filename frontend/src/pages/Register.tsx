import emailIcon from "../assets/mail.svg";
import passwordIcon from "../assets/lock.svg";
import userIcon from "../assets/person.svg";
import phoneIcon from "../assets/phone.svg";

import "./Auth.css";

export default function Register() {
  return (
    <main className="auth_page">
      <div className="auth_container register_container">
        <h1 className="auth_title register_title">
          Pregătit să devii influencer IT?
        </h1>

        <form className="auth_form register_form">
          <div className="auth_input">
            <img src={userIcon} alt="" />
            <input type="text" placeholder="Full name" required />
          </div>

          <div className="auth_input">
            <img src={phoneIcon} alt="" />
            <input type="tel" placeholder="Telephone" required />
          </div>

          <div className="auth_input">
            <img src={emailIcon} alt="" />
            <input type="email" placeholder="E-mail" required />
          </div>

          <div className="auth_input">
            <img src={passwordIcon} alt="" />
            <input type="password" placeholder="Password" required />
          </div>

          <div className="auth_input">
            <img src={passwordIcon} alt="" />
            <input type="password" placeholder="Confirm Password" required />
          </div>

          <button type="submit" className="auth_submit">
            Sign up
          </button>
        </form>
      </div>
    </main>
  );
}
