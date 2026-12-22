
import { Link } from "react-router-dom";

function ApplyHostel() {
  return (
    <div className="public-page">

      <section className="page-banner">
        <h1>Apply for Hostel</h1>
        <p>Start your admission application today</p>
      </section>

      <section className="section-padding apply-section">

        <div className="apply-card">

          <h2>Hostel Admission</h2>

          <p>
            Interested in staying at Maa Umiya Dham?
            Start your student admission application.
          </p>

          <ul>
            <li>Fill in your student details.</li>
            <li>Submit your admission application.</li>
            <li>Wait for admin approval.</li>
            <li>Check your application status after login.</li>
          </ul>

          <Link to="/register" className="primary-btn">
            Start Registration
          </Link>

          <p className="apply-login-text">
            Already registered?
            <Link to="/login"> Login Here</Link>
          </p>

        </div>

      </section>

    </div>
  );
}

export default ApplyHostel;
