import './App.css'
import NavBar from './components/NavBar.jsx'
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import { useEffect } from "react";
import { getCurrentUser } from "./services/authService";

function App() {
  useEffect(() => {
    getCurrentUser()
      .then(user => console.log("Current user:", user))
      .catch(console.error);
  }, []);

  return (


    <div className="main_container">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  )
}

export default App
