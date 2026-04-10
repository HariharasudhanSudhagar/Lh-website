
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./products.css";

export default function Products() {
  

  return (
    <>
      <Navbar />

      <section className="products-page">
        <div className="container">

          {/* HEADER */}
          <div className="products-header">
            <h1>Our Products</h1>
            <p>
              Explore our platforms designed to empower creativity,
              productivity, and community-driven innovation.
            </p>
          </div>

          {/* PRODUCTS GRID */}
          <div className="products-grid">

            {/* BLINKCHART */}
            <div className="product-card">
              <h2>BlinkChart</h2>
              <p>
                A modern data visualization platform that transforms raw data
                into insightful, shareable charts and dashboards in seconds.
              </p>

              <ul>
                <li>Upload CSV & Excel files</li>
                <li>Generate charts instantly</li>
                <li>Export dashboards as images</li>
                <li>Simple & fast interface</li>
              </ul>

              <button className="secondary-btn">
                Explore BlinkChart →
              </button>
            </div>

            {/* PROMPTTOGO */}
            <div className="product-card">
              <h2>PromptToGo</h2>
              <p>
                A powerful prompt management and AI workflow platform designed
                to help users create, organize, and scale AI-driven solutions.
              </p>

              <ul>
                <li>Smart prompt organization</li>
                <li>AI workflow automation</li>
                <li>Team collaboration tools</li>
                <li>Built for creators & developers</li>
              </ul>

              <button className="secondary-btn">
                Explore PromptToGo →
              </button>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}