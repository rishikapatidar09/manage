
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      {/* NEWSLETTER SECTION */}
      <div className="footer-newsletter">
        <div className="footer-newsletter-content">
          <span>STAY CONNECTED WITH US</span>
          <h2>Your Home Away From Home</h2>
          <p>
            Stay connected with Maa Umiya Dham Hostel for
            admission updates, announcements and important information.
          </p>
        </div>

        <Link to="/contact" className="footer-newsletter-btn">
          Contact Our Team →
        </Link>
      </div>

      {/* MAIN FOOTER */}
      <div className="footer-container">

        {/* ABOUT */}
        <div className="footer-section footer-about">

          <h2>
            <span className="footer-home-icon">🏠</span>
            Maa Umiya Dham
          </h2>

          <span className="footer-brand-tag">
            HOSTEL MANAGEMENT SYSTEM
          </span>

          <p>
            Welcome to Maa Umiya Dham Hostel, a comfortable,
            peaceful and secure living environment designed
            especially for students.
          </p>

          <p>
            Our aim is to provide students with a supportive
            atmosphere where they can focus on education,
            build friendships and achieve their dreams.
          </p>

          <div className="footer-social-links">
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">▶</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          </div>

        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">

          <h3>Quick Links</h3>
          <div className="footer-line"></div>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/rooms">Our Rooms</Link>
          <Link to="/facilities">Facilities</Link>
          <Link to="/gallery">Photo Gallery</Link>
          <Link to="/contact">Contact Us</Link>

        </div>

        {/* STUDENT SERVICES */}
        <div className="footer-section">

          <h3>Student Services</h3>
          <div className="footer-line"></div>

          <Link to="/login">Student Login</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/apply-hostel">Apply For Hostel</Link>
          <Link to="/forgot-password">Forgot Password</Link>

          <a href="#top">Admission Information</a>
          <Link to="/contact">Student Support</Link>

        </div>

        {/* HOSTEL FACILITIES */}
        <div className="footer-section">

          <h3>Our Facilities</h3>
          <div className="footer-line"></div>

          <Link to="/facilities">Comfortable Rooms</Link>
          <Link to="/facilities">Healthy Food</Link>
          <Link to="/facilities">24/7 Security</Link>
          <Link to="/facilities">Study Environment</Link>
          <Link to="/facilities">Clean Drinking Water</Link>
          <Link to="/facilities">Student Support</Link>

        </div>

        {/* CONTACT DETAILS */}
        <div className="footer-section footer-contact">

          <h3>Get In Touch</h3>
          <div className="footer-line"></div>

          <div className="footer-contact-item">
            <span>📍</span>
            <div>
              <h4>Our Address</h4>
              <p>Hostel Address, Madhya Pradesh, India</p>
            </div>
          </div>

          <div className="footer-contact-item">
            <span>📞</span>
            <div>
              <h4>Phone Number</h4>
              <p>Contact Number</p>
            </div>
          </div>

          <div className="footer-contact-item">
            <span>✉️</span>
            <div>
              <h4>Email Address</h4>
              <p>Hostel Email Address</p>
            </div>
          </div>

          <div className="footer-contact-item">
            <span>🕒</span>
            <div>
              <h4>Office Hours</h4>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>
          </div>

        </div>

      </div>

      {/* FOOTER INFORMATION STRIP */}
      <div className="footer-features">

        <div className="footer-feature">
          <span>🛡️</span>
          <div>
            <h4>Safe Environment</h4>
            <p>Student Safety Matters</p>
          </div>
        </div>

        <div className="footer-feature">
          <span>🏠</span>
          <div>
            <h4>Comfortable Living</h4>
            <p>Feel At Home</p>
          </div>
        </div>

        <div className="footer-feature">
          <span>🤝</span>
          <div>
            <h4>Friendly Support</h4>
            <p>Always Here To Help</p>
          </div>
        </div>

        <div className="footer-feature">
          <span>📚</span>
          <div>
            <h4>Study Environment</h4>
            <p>Focus On Your Future</p>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © {new Date().getFullYear()} Maa Umiya Dham Hostel.
            All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <p className="footer-made">
            Made with ❤️ for Students
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
