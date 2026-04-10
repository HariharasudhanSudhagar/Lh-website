import "./navbar.css";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="container nav-content">

        {/* LOGO */}
        <div className="logo">
          <h2 onClick={() => navigate("/")}>LH Ideacraft</h2>
        </div>

        {/* MENU */}
        <ul className="nav-links">
          <li onClick={() => navigate("/about")}>About Us</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Resources</li>
          <li onClick={() => navigate("/blog")}>Blog</li>
        </ul>

        {/* CTA BUTTON */}
        <div className="nav-actions">
          <button className="demo-btn">Schedule a Demo</button>
        </div>

      </div>
    </nav>
  );
}