import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./about.css";

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="about-page">
        <div className="container">

          {/* INTRO */}
          <div className="about-card">
            <h2>About LH Ideacraft</h2>

            <p>
              LH Ideacraft is a startup studio, with LH Foundation as its nonprofit arm.
              Together, we design and deploy technology that uplifts people, strengthens
              communities, and creates long-term value.
            </p>

            <p>
              Our approach blends modern engineering with human-centered thinking —
              ensuring that every system we build serves a meaningful purpose.
              We believe in shipping fast, learning openly, and measuring what truly matters:
              <strong> human outcomes.</strong>
            </p>
          </div>

          {/* EXPERIENCE */}
          <div className="about-card">
            <h3>Experience & Expertise</h3>

            <ul>
              <li>25+ years across IT, automation, and systems design</li>
              <li>Hands-on MVP development in AI, IoT, and intelligent systems</li>
              <li>Scalable product architecture with real-world deployment experience</li>
              <li>Nonprofit programs with ethical guardrails and dignity-first design</li>
            </ul>
          </div>

          {/* PHILOSOPHY */}
          <div className="about-card">
            <h3>Our Philosophy</h3>

            <p>
              Technology should not replace human connection — it should enhance it.
              Every initiative we undertake follows a simple principle:
              <strong> Human first, technology second.</strong>
            </p>

            <p>
              We prioritize transparency, accessibility, and long-term sustainability
              over short-term optimization. Our systems are designed not just to work,
              but to create meaningful impact at scale.
            </p>
          </div>

          {/* WHAT WE DO */}
          <div className="about-card">
            <h3>What We Do</h3>

            <ul>
              <li>Build AI-powered platforms for community and enterprise use</li>
              <li>Develop rapid MVPs to validate ideas and accelerate innovation</li>
              <li>Partner with nonprofits and organizations for social impact</li>
              <li>Create ethical, scalable systems designed for long-term adoption</li>
            </ul>
          </div>

          {/* CONTACT + CTA */}
          <div className="about-contact">
            <h3>Connect With Us</h3>

            <p>
              We welcome collaborations, partnerships, and conversations that align
              with our mission and values.
            </p>

            <p className="email">
              Email:{" "}
              <a href="mailto:founder@lhideacraft.com">
                founder@lhideacraft.com
              </a>
            </p>

            <button
              className="primary-btn"
              onClick={() => navigate("/collaborate")}
            >
              Collaborate →
            </button>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}