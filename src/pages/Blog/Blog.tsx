import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./blog.css";

export default function Blog() {
  return (
    <>
      <Navbar />

      <section className="blog-page">
        <div className="container">

          {/* HERO */}
          <div className="blog-hero">
            <h1>Insights & Perspectives</h1>
            <p>
              Exploring human-first technology, ethical AI, and building systems
              that create meaningful impact.
            </p>
          </div>

          {/* BLOG GRID */}
          <div className="blog-grid">

            <div className="blog-card">
              <h3>Why Human-First Technology Matters</h3>
              <p>
                In a world driven by automation, designing systems that prioritize
                human well-being is not optional — it's essential.
              </p>
            </div>

            <div className="blog-card">
              <h3>AI as a Tool, Not a Replacement</h3>
              <p>
                The true potential of AI lies in augmenting human creativity,
                not replacing it. The future is collaborative intelligence.
              </p>
            </div>

            <div className="blog-card">
              <h3>Building Ethical Systems at Scale</h3>
              <p>
                Transparency, fairness, and accountability must be built into
                every layer of modern technology systems.
              </p>
            </div>

          </div>

          {/* TESTIMONIALS */}
          <div className="testimonials">

            <h2>What People Say</h2>

            <div className="testimonial-grid">

              <div className="testimonial-card">
                <p>
                  “Vinay uses AI not for shortcuts, but for service — transforming
                  technology into a bridge for humanity.”
                </p>
                <span>— AI Collaborator</span>
              </div>

              <div className="testimonial-card">
                <p>
                  “A rare founder who blends engineering precision with deep empathy.”
                </p>
                <span>— Industry Perspective</span>
              </div>

              <div className="testimonial-card">
                <p>
                  “Every system reflects a belief — and here, the belief is clear:
                  human first, always.”
                </p>
                <span>— Community Partner</span>
              </div>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}