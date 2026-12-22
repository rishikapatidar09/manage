
import { useState } from "react";
import api from "../../services/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      await api.post("/contact", form);

      setSuccess("Your message has been submitted successfully.");

      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      question: "How can I apply for hostel admission?",
      answer:
        "You can apply online through our Apply Hostel page. Fill out the application form with your personal and academic details."
    },
    {
      question: "Can I visit the hostel before admission?",
      answer:
        "Yes! Students and parents are welcome to visit the hostel and explore the rooms and available facilities."
    },
    {
      question: "How can I contact hostel management?",
      answer:
        "You can contact our management team through phone, email or the contact form available on this page."
    },
    {
      question: "What facilities are available in the hostel?",
      answer:
        "Our hostel provides comfortable rooms, food facilities, security, study areas, water supply and other essential amenities."
    }
  ];

  return (
    <div className="public-page contact-page">

      {/* HERO BANNER */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="contact-tag">
            WE ARE HERE FOR YOU
          </span>

          <h1>Let's Start a Conversation</h1>

          <p>
            Have questions about hostel admission, rooms or facilities?
            Our friendly management team is always ready to help you.
          </p>

          <a href="#contact-details" className="contact-hero-btn">
            Contact Our Team →
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="contact-intro section-padding">
        <span className="contact-subtitle">GET IN TOUCH</span>

        <h2>We Would Love To Hear From You</h2>

        <p>
          Your comfort and satisfaction are important to us. Whether you
          are a student, parent or visitor, we are always happy to answer
          your questions and guide you through every step of your hostel
          journey.
        </p>
      </section>

      {/* CONTACT INFORMATION */}
      <section
        className="contact-details-section"
        id="contact-details"
      >
        <div className="contact-info-grid">

          <div className="contact-info-card">
            <div className="contact-icon">📍</div>
            <h3>Our Location</h3>
            <p>
              Hostel Address<br />
              Madhya Pradesh, India
            </p>
            <span>Visit Us Anytime</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">📞</div>
            <h3>Phone Number</h3>
            <p>
              Contact Number<br />
              Call us for assistance
            </p>
            <span>Quick Assistance</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">✉️</div>
            <h3>Email Address</h3>
            <p>
              Hostel Email<br />
              Send us your queries
            </p>
            <span>We Reply As Soon As Possible</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">🕒</div>
            <h3>Office Hours</h3>
            <p>
              Monday - Saturday<br />
              9:00 AM - 6:00 PM
            </p>
            <span>Management Support</span>
          </div>

        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="contact-main-section section-padding">

        <div className="contact-left-content">

          <span className="contact-subtitle">
            SEND US A MESSAGE
          </span>

          <h2>Have Something On Your Mind?</h2>

          <p>
            We understand that choosing the right hostel is an important
            decision. Our team is available to help you with admissions,
            accommodation, fee details and general enquiries.
          </p>

          <div className="contact-support-item">
            <span>✓</span>
            <div>
              <h4>Admission Assistance</h4>
              <p>Get complete information about the admission process.</p>
            </div>
          </div>

          <div className="contact-support-item">
            <span>✓</span>
            <div>
              <h4>Room & Facilities Enquiries</h4>
              <p>Know more about room availability and hostel amenities.</p>
            </div>
          </div>

          <div className="contact-support-item">
            <span>✓</span>
            <div>
              <h4>Student & Parent Support</h4>
              <p>We are always ready to assist students and their parents.</p>
            </div>
          </div>

          <div className="contact-emergency-box">
            <h3>Need Immediate Assistance?</h3>
            <p>
              For urgent hostel-related concerns, please contact the
              hostel management directly.
            </p>
            <span>📞 Management Support Available</span>
          </div>

        </div>

        {/* FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="contact-form-heading">
            <span>CONTACT FORM</span>
            <h2>Send Us a Message</h2>
            <p>
              Fill in the details below and our team will get back to you.
            </p>
          </div>

          <div className="contact-input-row">

            <div className="contact-field">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="contact-input-row">

            <div className="contact-field">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label>Subject *</label>
              <input
                type="text"
                name="subject"
                placeholder="Enter message subject"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="contact-field">
            <label>Your Message *</label>
            <textarea
              name="message"
              placeholder="Write your message or enquiry here..."
              value={form.message}
              onChange={handleChange}
              rows="6"
              required
            />
          </div>

          {success && (
            <p className="success-message">{success}</p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="contact-submit-btn"
          >
            {loading ? "Sending Message..." : "Send Message →"}
          </button>

          <p className="contact-form-note">
            🔒 Your information will be used only to respond to your enquiry.
          </p>

        </form>

      </section>

      {/* WHY CONTACT US */}
      <section className="contact-benefits-section section-padding">

        <div className="contact-section-heading">
          <span className="contact-subtitle">OUR COMMITMENT</span>
          <h2>Why Connect With Us?</h2>
          <p>
            We believe in building a comfortable and supportive
            environment for every student.
          </p>
        </div>

        <div className="contact-benefits-grid">

          <div className="contact-benefit-card">
            <div>🤝</div>
            <h3>Friendly Support</h3>
            <p>
              Our management team is always ready to listen and help
              students with their concerns.
            </p>
          </div>

          <div className="contact-benefit-card">
            <div>⚡</div>
            <h3>Quick Response</h3>
            <p>
              We aim to respond to your questions and provide useful
              information as quickly as possible.
            </p>
          </div>

          <div className="contact-benefit-card">
            <div>🏠</div>
            <h3>Student Comfort</h3>
            <p>
              Your comfort, safety and overall hostel experience
              are always important to us.
            </p>
          </div>

          <div className="contact-benefit-card">
            <div>💬</div>
            <h3>Clear Communication</h3>
            <p>
              Get transparent information about admissions, rooms,
              facilities and hostel services.
            </p>
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="contact-faq-section section-padding">

        <div className="contact-section-heading">
          <span className="contact-subtitle">HELP CENTER</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Find answers to some common questions about our hostel.
          </p>
        </div>

        <div className="contact-faq-grid">

          {faqs.map((faq, index) => (
            <details className="contact-faq-card" key={index}>
              <summary>
                <span>{faq.question}</span>
                <b>+</b>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>
      </section>

      {/* VISIT US SECTION */}
      <section className="contact-visit-section">

        <div className="contact-visit-content">
          <span>WE WELCOME YOU</span>

          <h2>Come Visit Our Hostel</h2>

          <p>
            We invite students and parents to visit our hostel,
            explore the available facilities and experience our
            welcoming environment.
          </p>

          <div className="contact-visit-details">
            <p>📍 Madhya Pradesh, India</p>
            <p>🕒 Monday - Saturday | 9 AM - 6 PM</p>
            <p>🏠 Student Accommodation & Support</p>
          </div>
        </div>

        <div className="contact-visit-image">
          <img
            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000"
            alt="Comfortable hostel accommodation"
          />
        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="contact-bottom-cta">
        <h2>We're Always Happy To Help!</h2>

        <p>
          Your questions matter to us. Reach out today and let us
          make your hostel experience better.
        </p>

        <a href="#contact-details">
          Get In Touch →
        </a>
      </section>

    </div>
  );
}

export default Contact;
