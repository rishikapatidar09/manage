
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            Welcome to Maa Umiya Dham
          </span>

          <h1>
            Your Home Away <br />
            From <span>Home</span>
          </h1>

          <p>
            A safe, comfortable and peaceful hostel
            for students. Focus on your studies while
            we take care of your stay.
          </p>

          <div className="hero-buttons">
            <Link to="/apply-hostel" className="primary-btn">
              Apply for Hostel
            </Link>

            <Link to="/rooms" className="secondary-btn">
              Explore Rooms
            </Link>
          </div>
        </div>
      </section>

      <section className="home-about section-padding">
        <div>
          <span className="section-tag">ABOUT OUR HOSTEL</span>
          <h2>A Better Place to Live and Learn</h2>
          <p>
            Maa Umiya Dham provides students with a
            comfortable living environment, essential
            facilities and a friendly atmosphere.
          </p>
          <Link to="/about" className="primary-btn">
            Read More
          </Link>
        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900"
            alt="Hostel room"
          />
        </div>
      </section>

      <section className="features-section section-padding">
        <span className="section-tag">OUR FACILITIES</span>
        <h2>Everything You Need</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <span>🛏️</span>
            <h3>Comfortable Rooms</h3>
            <p>Clean and comfortable student rooms.</p>
          </div>

          <div className="feature-card">
            <span>🍽️</span>
            <h3>Food Facility</h3>
            <p>Healthy and hygienic meals.</p>
          </div>

          <div className="feature-card">
            <span>📶</span>
            <h3>Wi-Fi</h3>
            <p>Internet access for study and learning.</p>
          </div>

          <div className="feature-card">
            <span>🔒</span>
            <h3>Security</h3>
            <p>A safe and secure hostel environment.</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <h2>Looking for a Comfortable Hostel?</h2>
        <p>Take the first step towards your new home.</p>
        <Link to="/apply-hostel" className="primary-btn">
          Apply Now
        </Link>
      </section>
    </>
  );
}

export default Home;
