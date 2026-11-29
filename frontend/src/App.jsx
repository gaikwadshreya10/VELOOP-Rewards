import './App.css'
function App() {
  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <h2 className="logo">VELOOP</h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#giveaways">Giveaways</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="login-btn"
          onClick={() => alert("Login feature coming soon!")}
        >
          Login
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <h1>Welcome to VELOOP Rewards</h1>

        <p>
          Earn rewards, join exciting giveaways
          and win amazing prizes.
        </p>

        <a href="#giveaways" className="explore-btn">
          Explore Giveaways
        </a>
      </section>

      {/* Giveaways Section */}
      <section className="giveaways-section" id="giveaways">
        <h2>Available Giveaways</h2>

        <p className="section-description">
          Explore exciting prizes and get a chance to win!
        </p>

        <div className="giveaway-container">

          <div className="giveaway-card">
            <h3>iPhone</h3>
            <p>Win an amazing iPhone!</p>
            <p className="cost">Entry Cost: 250 VEs</p>
            <button onClick={() => alert("Giveaway details coming soon!")}>
              View Details
            </button>
          </div>

          <div className="giveaway-card">
            <h3>Apple Watch</h3>
            <p>Win an Apple Watch!</p>
            <p className="cost">Entry Cost: 200 VEs</p>
            <button onClick={() => alert("Giveaway details coming soon!")}>
              View Details
            </button>
          </div>

          <div className="giveaway-card">
            <h3>AirPods</h3>
            <p>Win Apple AirPods!</p>
            <p className="cost">Entry Cost: 500 SVEs</p>
            <button onClick={() => alert("Giveaway details coming soon!")}>
              View Details
            </button>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About VELOOP</h2>
        <p>
          VELOOP Rewards is a platform where users can
          explore exciting giveaways and win amazing rewards.
        </p>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <h2>Contact Us</h2>
        <p>Have questions? Stay connected with VELOOP Rewards.</p>
        <a href="mailto:support@veloopconsultancy.com">
          Email Us
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 VELOOP Rewards. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;