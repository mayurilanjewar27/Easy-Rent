import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Dream Rental Home</h1>
          <p>
            Explore apartments, villas, and houses at affordable prices.
          </p>

          <div className="search-box">
            <input type="text" placeholder="Search City..." />
            <button>Search</button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="feature-card">
          <h3>1000+ Properties</h3>
          <p>Find the perfect home from a huge collection.</p>
        </div>

        <div className="feature-card">
          <h3> Affordable Rent</h3>
          <p>Budget-friendly properties for everyone.</p>
        </div>
      
        <div className="feature-card">
          <h3> Prime Locations</h3>
          <p>Properties available in top cities.</p>
        </div>
      </section>

      {/* Property Highlights */}
      <section className="highlight">
        <h2>Featured Properties</h2>

        <div className="property-grid">

          <div className="property-card">
            <img
              src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
              alt="House"
            />
            <h3>Luxury Villa</h3>
            <p>Nagpur</p>
            <span>₹25,000/month</span>
          </div>

          <div className="property-card">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
              alt="Apartment"
            />
            <h3>Modern Apartment</h3>
            <p>Pune</p>
            <span>₹15,000/month</span>
          </div>

          <div className="property-card">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
              alt="Villa"
            />
            <h3>Family House</h3>
            <p>Mumbai</p>
            <span>₹20,000/month</span>
          </div>
         
         
        </div>
      </section>

    </div>
  );
}

export default Home;