import { useNavigate } from "react-router-dom";
import "./footer.css";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* PREMIUM CARD */}
        <div className="footer-card">

          {/* BRAND */}
          <div className="footer-brand">
            <h2 onClick={() => navigate("/")}>LH Ideacraft</h2>

            <p>
              Building AI-driven startups and scalable digital products
              designed for real-world impact.
            </p>

            {/* SOCIAL ICONS */}
            <div className="footer-socials">
              <div className="icon"><FaLinkedinIn /></div>
              <div className="icon"><FaInstagram /></div>
              <div className="icon"><FaFacebookF /></div>
            </div>
          </div>

          {/* LINKS */}
          <div className="footer-links">

            <div className="footer-col">
              <h4>Pages</h4>
              <p onClick={() => navigate("/blog")}>Blog</p>
              <p>Case Studies</p>
              <p>FAQ</p>
              <p>Pricing</p>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <p onClick={() => navigate("/founder")}>Founder</p>
              <p onClick={() => navigate("/advisor")}>Advisors</p>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <p>Sales: <span className="highlight">929-955-1323</span></p>
              <p>Support: <span className="highlight">845-581-2650</span></p>
            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          © {new Date().getFullYear()} LH Ideacraft. All rights reserved.
        </div>

      </div>
    </footer>
  );
}