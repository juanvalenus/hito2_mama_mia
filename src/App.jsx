import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Register from "./components/Register";
import Login from "./components/Login";

function App() {
  const [view, setView] = useState("home"); // "home", "register" o "login"

  return (
    <div>
      <Navbar />
      <nav>
        <button onClick={() => setView("home")}>Inicio</button>
        <button onClick={() => setView("register")}>Registro</button>
        <button onClick={() => setView("login")}>Login</button>
      </nav>
      
      {view === "home" && <Home />}
      {view === "register" && <Register />}
      {view === "login" && <Login />}

      <Footer />
    </div>
  );
}

export default App;

