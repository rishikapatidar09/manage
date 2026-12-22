
import { Link } from "react-router-dom";

const rooms = [
  {
    name: "Single Sharing Room",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",
    description: "Private room with comfortable facilities and a peaceful environment."
  },
  {
    name: "Double Sharing Room",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1000",
    description: "Spacious and comfortable room with accommodation for two students."
  },
  {
    name: "Triple Sharing Room",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000",
    description: "Affordable and comfortable accommodation for three students."
  },
  {
    name: "Premium Comfort Room",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000",
    description: "Beautiful living space designed for comfort and relaxation."
  },
  {
    name: "Modern Living Room",
    image: "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=1000",
    description: "Well-designed interiors with a clean and welcoming atmosphere."
  },
  {
    name: "Luxury Stay Room",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000",
    description: "Enjoy a peaceful stay with a comfortable and homely environment."
  }
];

function Rooms() {
  return (
    <div className="public-page">

      {/* Page Banner */}
      <section className="page-banner">
        <h1>Our Rooms</h1>
        <p>Find a comfortable room for your stay</p>
      </section>

      {/* Rooms Section */}
      <section className="section-padding rooms-section">

        <div className="rooms-intro">
          <span className="section-tag">OUR ACCOMMODATION</span>

          <h2>Choose Your Perfect Room</h2>

          <p>
            At Maa Umiya Dham Hostel, we provide comfortable,
            clean and peaceful accommodation for students.
            Explore our room options and find the perfect
            place to make yourself at home.
          </p>
        </div>

        <div className="room-grid">

          {rooms.map((room, index) => (
            <div className="room-card" key={index}>

              <div className="room-image">
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                />
              </div>

              <div className="room-card-content">

                <span className="room-number">
                  ROOM 0{index + 1}
                </span>

                <h3>{room.name}</h3>

                <p>{room.description}</p>

                <Link
                  to="/apply-hostel"
                  className="primary-btn"
                >
                  Apply Now
                </Link>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Why Choose Our Rooms */}
      <section className="rooms-benefits">

        <div className="rooms-benefits-content">

          <span className="section-tag">COMFORT & CARE</span>

          <h2>A Place That Feels Like Home</h2>

          <p>
            We believe that a comfortable living environment
            helps students focus on their education and
            achieve their goals. Maa Umiya Dham Hostel
            provides a welcoming atmosphere for every student.
          </p>

          <div className="rooms-benefits-grid">

            <div className="rooms-benefit-item">
              <span>🛏️</span>
              <h3>Comfortable Stay</h3>
              <p>Well-maintained and comfortable rooms.</p>
            </div>

            <div className="rooms-benefit-item">
              <span>✨</span>
              <h3>Clean Environment</h3>
              <p>Clean and organized living spaces.</p>
            </div>

            <div className="rooms-benefit-item">
              <span>🔒</span>
              <h3>Safe Living</h3>
              <p>A peaceful and secure hostel environment.</p>
            </div>

          </div>

          <Link to="/apply-hostel" className="primary-btn">
            Apply For Hostel
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Rooms;
