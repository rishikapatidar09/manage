
import { Link } from "react-router-dom";

const reasons = [
  {
    icon: "🏡",
    title: "Homely Environment",
    description:
      "A welcoming and peaceful atmosphere where students can feel comfortable and focus on their studies."
  },
  {
    icon: "🛏️",
    title: "Comfortable Rooms",
    description:
      "Comfortable accommodation designed to provide students with a relaxing place to stay."
  },
  {
    icon: "🍽️",
    title: "Food Facilities",
    description:
      "Food facilities designed to support students with convenient and comfortable daily living."
  },
  {
    icon: "🔒",
    title: "Safety & Care",
    description:
      "A student-friendly environment where comfort, care and safety are important priorities."
  }
];

const facilities = [
  {
    icon: "🛏️",
    title: "Room Accommodation",
    description: "Comfortable living spaces for students."
  },
  {
    icon: "🍽️",
    title: "Food Facility",
    description: "Convenient food arrangements for daily needs."
  },
  {
    icon: "📶",
    title: "Wi-Fi Facility",
    description: "Internet access to support learning and studies."
  },
  {
    icon: "🚿",
    title: "Clean Environment",
    description: "Clean and well-maintained living spaces."
  },
  {
    icon: "🔐",
    title: "Student Security",
    description: "A peaceful and student-friendly atmosphere."
  },
  {
    icon: "💧",
    title: "Drinking Water",
    description: "Drinking water facility for everyday use."
  }
];

function About() {
  return (
    <div className="public-page about-page">

      {/* PAGE BANNER */}

      <section className="page-banner">
        <h1>About Our Hostel</h1>
        <p>Know more about Maa Umiya Dham Hostel</p>
      </section>

      {/* ABOUT INTRODUCTION */}

      <section className="section-padding about-page-content">

        <div className="about-text">

          <span className="section-tag">WHO WE ARE</span>

          <h2>Welcome to Maa Umiya Dham</h2>

          <p>
            Maa Umiya Dham Hostel provides students
            with a comfortable and peaceful environment.
            Our aim is to make students feel at home
            while they focus on their education.
          </p>

          <p>
            We understand that finding a comfortable
            place to stay is an important part of student life.
            That is why we aim to provide a welcoming
            atmosphere where students can live, learn
            and grow with confidence.
          </p>

          <p>
            We provide accommodation, food facilities,
            room management and other essential services
            for students. Our focus is to make everyday
            hostel life comfortable and convenient.
          </p>

          <Link to="/apply-hostel" className="primary-btn">
            Apply for Hostel
          </Link>

        </div>

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000"
            alt="Hostel interior"
          />
        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="about-why-section">

        <div className="about-section-heading">
          <span className="section-tag">WHY CHOOSE US</span>

          <h2>A Better Place for Student Living</h2>

          <p>
            We aim to make hostel life comfortable,
            convenient and memorable for every student.
          </p>
        </div>

        <div className="about-reasons-grid">

          {reasons.map((reason, index) => (
            <div className="about-reason-card" key={index}>

              <span className="about-reason-icon">
                {reason.icon}
              </span>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* OUR FACILITIES */}

      <section className="about-facilities-section">

        <div className="about-section-heading">

          <span className="section-tag">OUR FACILITIES</span>

          <h2>Everything for Comfortable Living</h2>

          <p>
            We focus on providing essential facilities
            to make students' everyday hostel experience
            easier and more comfortable.
          </p>

        </div>

        <div className="about-facilities-grid">

          {facilities.map((facility, index) => (
            <div className="about-facility-card" key={index}>

              <span>{facility.icon}</span>

              <div>
                <h3>{facility.title}</h3>
                <p>{facility.description}</p>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* MISSION AND VISION */}

      <section className="about-mission-section">

        <div className="about-mission-card">

          <span>🎯</span>

          <h2>Our Mission</h2>

          <p>
            To provide a safe, clean, affordable and
            student-friendly accommodation experience.
            We aim to create a comfortable environment
            where students can concentrate on their
            education and personal growth.
          </p>

        </div>

        <div className="about-mission-card">

          <span>🌟</span>

          <h2>Our Vision</h2>

          <p>
            To create a welcoming hostel community
            where every student feels respected,
            comfortable and supported throughout
            their educational journey.
          </p>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="about-cta-section">

        <span>YOUR HOME AWAY FROM HOME</span>

        <h2>Looking for a Comfortable Place to Stay?</h2>

        <p>
          Make your student life more comfortable with
          Maa Umiya Dham Hostel. We welcome you to
          become a part of our hostel community.
        </p>

        <Link to="/apply-hostel" className="primary-btn">
          Apply for Hostel Now
        </Link>

      </section>

    </div>
  );
}

export default About;
