import "./Hero.css";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">

        {/* Tagline */}
        <p className="hero-tagline">
          Human-First • Community Impact • Legacy Thinking
        </p>

        {/* Heading */}
        <h1>
          Technology Should Serve Humanity <br />
          <span>Not Replace It</span>
        </h1>

        {/* Description */}
        <p className="hero-description">
          We build human-centered systems that reduce loneliness, empower creativity,
          and strengthen communities. From rapid MVPs to nonprofit deployments,
          our work combines modern AI with timeless values.
        </p>

        {/* Button */}
        <div className="hero-actions">
          <button
            className="primary-btn"
            onClick={() => navigate("/products")}
          >
            Explore Products →
          </button>
        </div>

        {/* Footer Note */}
        <small className="hero-note">
          Founded in Sugar Land, Texas • Global mindset
        </small>
      </div>
    </section>
  );
}