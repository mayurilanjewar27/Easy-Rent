import "./About.css";

function About() {
  return (
    <div className="about">
      <div className="about-banner">
        <h1>About EasyRent</h1>
        <p>Your trusted partner in finding rental properties.</p>
      </div>

      <div className="about-content">
        <div className="card">
          <h2>🎯 Our Mission</h2>
          <p>
            To make renting homes simple, transparent, and affordable for everyone.
          </p>
        </div>

        <div className="card">
          <h2>🚀 Our Vision</h2>
          <p>
            To become India's most trusted online rental property platform.
          </p>
        </div>

        <div className="card">
          <h2>⭐ Why Choose Us?</h2>
          <p>
            Verified listings, affordable pricing, and easy booking process.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;