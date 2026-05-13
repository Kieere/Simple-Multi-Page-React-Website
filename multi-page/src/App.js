import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <nav className="navbar">

          <div className="logo">
            <img src="/header.png" alt="logo" />

            <h1>
              <span>Red</span>PANDAR
            </h1>
          </div>

          <div className="nav-links">
            <Link to="/">HOME</Link>
            <Link to="/about">ABOUT</Link>

            <Link to="/contact" className="contact-btn">
              CONTACT
            </Link>
          </div>

        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}