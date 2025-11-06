import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Footer from "./components/Footer";
import "./assets/css/style.css";

function App() {
  const [view, setView] = useState("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView("home");
  };

  return (
    <div className="App">
      <Navbar
        isAuthenticated={isAuthenticated}
        setView={setView}
        handleLogout={handleLogout}
      />

      {/* 🔹 Renderiza solo la vista seleccionada */}
      <main className="container my-4">
        {view === "home" && <Home />}
        {view === "login" && <Login />}
        {view === "register" && <Register />}
      </main>

      <Footer />
    </div>
  );
}

export default App;


