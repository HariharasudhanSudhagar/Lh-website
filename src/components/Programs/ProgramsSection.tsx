import "./programssection.css";

export default function ProgramsSection() {
  return (
    <section className="programs section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Flagship Programs</h2>
          <p className="section-subtitle">
            Our initiatives combine ethical technology, community participation,
            and long-term value creation to address real-world challenges.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="programs-grid">

          {/* LightBoard */}
          <div className="program-card">
            <h3>LightBoard Network</h3>
            <p>
              A nonprofit initiative focused on creating dignity-based income
              opportunities through human-worn LED displays. The system is
              designed with strong ethical principles, ensuring safety,
              informed consent, and full transparency for all participants.
            </p>

            <ul>
              <li>Wearable, weather-safe LED display systems</li>
              <li>Opt-in participation with flexible scheduling</li>
              <li>Partnerships with local communities and shelters</li>
              <li>Transparent and trackable revenue distribution</li>
            </ul>
          </div>

          {/* CoOwner AI */}
          <div className="program-card">
            <h3>CoOwner AI</h3>
            <p>
              A collaborative AI platform that enables communities to co-create
              knowledge, digital assets, and shared ownership models. It empowers
              individuals and groups to build, manage, and sustain collective
              value with fairness and accountability.
            </p>

            <ul>
              <li>AI-assisted content creation and governance tools</li>
              <li>Education-focused and privacy-respecting architecture</li>
              <li>Designed for equitable access and long-term sustainability</li>
              <li>Supports community-led innovation and ownership</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}