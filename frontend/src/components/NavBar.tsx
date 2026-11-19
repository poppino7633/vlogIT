import './NavBar.css'
import logo from '../assets/logo.svg'

function Logo() {
  return (
    <div className="logo_container">
    
      <span className = "logo_text"> Vlog </span>
      <img className = "logo_image" src={logo} width = "50" height = "55"/>

    </div>
  );
}

export default function NavBar() {
  return (
    <div className="navbar_container">
      <Logo/>
    </div>
  );
}
