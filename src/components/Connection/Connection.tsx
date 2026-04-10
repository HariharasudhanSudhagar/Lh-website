import "./connection.css";
import { useNavigate } from "react-router-dom";


export default function ContactSection() {
  const navigate = useNavigate();

  return (
    <section className="contact section">
      <div className="container contact-container">

        <h2>Get in Touch</h2>
        <p className="contact-subtitle">
          Reach out to us for collaborations, partnerships, or general inquiries.
        </p>

        {/* EMAIL */}
        <div className="contact-info">
          <p>
            Email:{" "}
            <a href="mailto:founder@lhideacraft.com">
              founder@lhideacraft.com
            </a>
          </p>
        </div>

        {/* BUTTON */}
        <div className="contact-actions">
          <button
            className="primary-btn"
            onClick={() => navigate("/collaborate")}
          >
            Collaborate →
          </button>
        </div>

        {/* ATTRIBUTION */}
        <div className="contact-footer">
          <p className="attribution">
            Select quotes on this page are reflections from an AI collaborator
            describing Vinay’s approach to human-first innovation. These are
            shared as perspectives, not endorsements.
          </p>

          <p className="copyright">
            © 2026 LH Ideacraft × LH Foundation. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
}