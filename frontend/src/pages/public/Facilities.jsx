
import { Link } from "react-router-dom";

const facilities = [
  {
    icon: "🛏️",
    title: "Comfortable Rooms",
    description:
      "Clean, spacious and comfortable accommodation designed to provide students with a peaceful place to relax and enjoy their daily routine."
  },
  {
    icon: "🍽️",
    title: "Food Facility",
    description:
      "Convenient food arrangements with attention to healthy, hygienic and satisfying meals for students."
  },
  {
    icon: "📶",
    title: "Wi-Fi Facility",
    description:
      "Internet access to help students attend online classes, complete assignments and stay connected with their studies."
  },
  {
    icon: "🚿",
    title: "Clean Washrooms",
    description:
      "Clean and maintained washroom facilities to support everyday hygiene and comfortable living."
  },
  {
    icon: "🔒",
    title: "Security",
    description:
      "A peaceful and secure hostel environment with student comfort and safety as important priorities."
  },
  {
    icon: "💧",
    title: "Drinking Water",
    description:
      "Drinking water facility to support students' daily needs and maintain a comfortable living routine."
  },
  {
    icon: "📚",
    title: "Study Environment",
    description:
      "A student-friendly atmosphere where residents can concentrate on their education, studies and personal development."
  },
  {
    icon: "🧹",
    title: "Clean Environment",
    description:
      "Emphasis on cleanliness and organized living spaces for a pleasant and comfortable hostel experience."
  },
  {
    icon: "🤝",
    title: "Student Support",
    description:
      "A welcoming environment where students can feel comfortable and get assistance with their everyday hostel needs."
  }
];

function Facilities() {
  return (
    <div className="public-page facilities-page">

      {/* PAGE BANNER */}

      <section className="page-banner">
        <h1>Our Facilities</h1>
        <p>Facilities designed for comfortable living</p>
      </section>

      {/* INTRODUCTION */}

      <section className="facilities-intro">

        <span className="section-tag">
          COMFORT & CONVENIENCE
        </span>

        <h2>Everything You Need for a Better Hostel Life</h2>

        <p>
          At Maa Umiya Dham Hostel, we understand that
          a comfortable living environment is an important
          part of student life. Our aim is to provide
          essential facilities that make everyday living
          easier, peaceful and convenient.
        </p>

        <p>
          From comfortable accommodation and food facilities
          to internet access, cleanliness and a student-friendly
          atmosphere, we focus on creating a welcoming place
          where students can concentrate on their education.
        </p>

      </section>

      {/* ALL FACILITIES */}

      <section className="facilities-main-section">

        <div className="facilities-section-heading">

          <span className="section-tag">
            WHAT WE PROVIDE
          </span>

          <h2>Explore Our Hostel Facilities</h2>

          <p>
            Discover the essential facilities that support
            comfortable and convenient student living.
          </p>

        </div>

        <div className="feature-grid">

          {facilities.map((facility, index) => (
            <div className="feature-card" key={index}>

              <span>{facility.icon}</span>

              <h3>{facility.title}</h3>

              <p>{facility.description}</p>

              <div className="facility-card-number">
                FACILITY 0{index + 1}
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* FOOD FACILITY */}

      <section className="facility-detail-section">

        <div className="facility-detail-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
            alt="Healthy food and dining"
            loading="lazy"
          />
        </div>

        <div className="facility-detail-content">

          <span className="section-tag">
            FOOD & DINING
          </span>

          <h2>Healthy Food for Everyday Living</h2>

          <p>
            Food is an important part of a student's daily
            routine. We understand the importance of convenient
            food arrangements and a hygienic dining experience
            during hostel life.
          </p>

          <p>
            Our food facility is intended to make everyday
            living more convenient so students can focus
            on their studies and daily activities.
          </p>

          <ul>
            <li>Convenient food arrangements</li>
            <li>Focus on food hygiene</li>
            <li>Comfortable dining experience</li>
            <li>Student-friendly food facilities</li>
          </ul>

        </div>

      </section>

      {/* CLEANLINESS AND SAFETY */}

      <section className="facility-detail-section facility-detail-reverse">

        <div className="facility-detail-image">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000"
            alt="Clean and organized living space"
            loading="lazy"
          />
        </div>

        <div className="facility-detail-content">

          <span className="section-tag">
            CLEANLINESS & COMFORT
          </span>

          <h2>A Clean and Peaceful Environment</h2>

          <p>
            A clean and organized environment helps students
            feel comfortable and maintain a healthy daily
            routine. We understand the importance of clean
            accommodation and maintained washroom facilities.
          </p>

          <p>
            Our aim is to create a welcoming and peaceful
            environment where students can relax, study
            and enjoy their hostel experience.
          </p>

          <ul>
            <li>Clean accommodation spaces</li>
            <li>Maintained washroom facilities</li>
            <li>Peaceful living environment</li>
            <li>Student comfort and security priorities</li>
          </ul>

        </div>

      </section>

      {/* STUDENT COMFORT */}

      <section className="facilities-comfort-section">

        <div className="facilities-section-heading">

          <span className="section-tag">
            STUDENT LIFESTYLE
          </span>

          <h2>More Than Just Accommodation</h2>

          <p>
            A good hostel is not only a place to stay.
            It is an environment where students can build
            confidence, develop good habits and focus on
            their future goals.
          </p>

        </div>

        <div className="comfort-grid">

          <div className="comfort-card">
            <span>📖</span>
            <h3>Focus on Education</h3>
            <p>
              A student-friendly atmosphere that supports
              learning, reading and academic activities.
            </p>
          </div>

          <div className="comfort-card">
            <span>🌿</span>
            <h3>Peaceful Living</h3>
            <p>
              A comfortable atmosphere where students
              can relax after their daily routine.
            </p>
          </div>

          <div className="comfort-card">
            <span>❤️</span>
            <h3>Homely Experience</h3>
            <p>
              A welcoming place designed to make
              students feel comfortable away from home.
            </p>
          </div>

        </div>

      </section>

      {/* FINAL APPLY SECTION */}

      <section className="facilities-cta-section">

        <span>MAA UMIYA DHAM HOSTEL</span>

        <h2>Make Your Student Life More Comfortable</h2>

        <p>
          Looking for a comfortable place to stay during
          your educational journey? Explore our hostel
          facilities and take the first step towards
          your new stay.
        </p>

        <Link to="/apply-hostel" className="primary-btn">
          Apply for Hostel
        </Link>

      </section>

    </div>
  );
}

export default Facilities;
