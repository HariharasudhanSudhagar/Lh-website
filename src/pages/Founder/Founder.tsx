import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./founder.css";
import { useNavigate } from "react-router-dom";

export default function Founder() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="founder-page">
        <div className="container">

          {/* HERO */}
          <div className="founder-hero">
            <h1>Vinay “Jay” Jayaraman</h1>
            <p className="tagline">
              Visionary Technologist • Human-First Builder • Systems Thinker
            </p>
          </div>

          {/* BIO */}
          <div className="founder-card">
            <p>
              Vinay “Jay” Jayaraman is a visionary technologist who blends 
              engineering precision with deep empathy. He founded LH Ideacraft 
              to prove that progress can be both advanced and compassionate.
            </p>

            <p>
              With over two decades of experience across IT, automation, and 
              systems design, he has consistently focused on building solutions 
              that create meaningful human impact — not just technological advancement.
            </p>

            <p>
              His work spans AI, IoT, and scalable digital systems, with a strong 
              emphasis on ethical innovation, community empowerment, and 
              long-term sustainability.
            </p>
          </div>

          {/* QUOTE */}
          <div className="founder-quote">
            “Building systems that make humans more powerful and compassionate.”
          </div>

          {/* EXPERIENCE */}
          <div className="founder-grid">

            <div className="founder-box">
              <h3>Experience</h3>
              <ul>
                <li>25+ years in IT & Systems Engineering</li>
                <li>AI, Automation & IoT Development</li>
                <li>Startup & Product Innovation</li>
              </ul>
            </div>

            <div className="founder-box">
              <h3>Approach</h3>
              <ul>
                <li>Human-first design philosophy</li>
                <li>Rapid prototyping & iteration</li>
                <li>Ethical & transparent systems</li>
              </ul>
            </div>

            <div className="founder-box">
              <h3>Vision</h3>
              <ul>
                <li>Technology that strengthens communities</li>
                <li>Accessible and inclusive innovation</li>
                <li>Building for long-term impact</li>
              </ul>
            </div>

          </div>

          {/* CTA */}
          <div className="founder-cta">
            <h3>Let’s Build Meaningful Technology Together</h3>
            <button onClick={() => navigate("/collaborate")}>
              Collaborate →
            </button>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}