
const images = [
  {
    url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000",
    title: "Comfortable Hostel Rooms",
    category: "Rooms"
  },
  {
    url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000",
    title: "Beautiful Room Interior",
    category: "Rooms"
  },
  {
    url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1000",
    title: "Peaceful Living Space",
    category: "Rooms"
  },
  {
    url: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000",
    title: "Modern Room Design",
    category: "Rooms"
  },
  {
    url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000",
    title: "Beautiful Building",
    category: "Hostel"
  },
  {
    url: "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=1000",
    title: "Elegant Interior",
    category: "Hostel"
  },
  {
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
    title: "Relaxing Common Area",
    category: "Common Area"
  },
  {
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    title: "Modern Living Space",
    category: "Common Area"
  },
  {
    url: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000",
    title: "Fresh and Healthy Food",
    category: "Food"
  },
  {
    url: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1000",
    title: "Healthy Dining",
    category: "Food"
  },
  {
    url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000",
    title: "Student Life",
    category: "Lifestyle"
  },
  {
    url: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000",
    title: "Group Activities",
    category: "Lifestyle"
  }
];

function Gallery() {
  return (
    <div className="public-page gallery-page">

      {/* PAGE BANNER */}
      <section className="page-banner">
        <h1>Our Gallery</h1>
        <p>Explore our hostel environment</p>
      </section>

      {/* INTRO SECTION */}
      <section className="gallery-intro section-padding">
        <div className="gallery-intro-content">
          <span className="gallery-subtitle">A GLIMPSE OF OUR HOSTEL</span>

          <h2>
            Experience Comfortable Living
            <span> With a Homely Feeling</span>
          </h2>

          <p>
            Welcome to our gallery! Explore the spaces and surroundings
            that make hostel life comfortable, peaceful and enjoyable.
            From well-designed rooms to shared spaces, every corner
            reflects our aim of creating a welcoming environment for students.
          </p>

          <p>
            Take a look at our gallery and discover the kind of atmosphere
            we aim to provide for students during their stay.
          </p>
        </div>

        <div className="gallery-intro-highlight">
          <div className="gallery-highlight-icon">✦</div>
          <h3>A Place to Feel at Home</h3>
          <p>
            Comfortable spaces, a friendly atmosphere and a supportive
            environment for everyday hostel life.
          </p>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery-main-section section-padding">

        <div className="gallery-section-heading">
          <span className="gallery-subtitle">OUR PHOTO COLLECTION</span>
          <h2>Explore Our Gallery</h2>
          <p>
            Explore different spaces and moments that represent
            hostel living and student life.
          </p>
        </div>

        <div className="gallery-grid">

          {images.map((image, index) => (
            <div className="gallery-item" key={index}>

              <img
                src={image.url}
                alt={image.title}
                loading="lazy"
              />

              <div className="gallery-overlay">
                <span>{image.category}</span>
                <h3>{image.title}</h3>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* HOSTEL LIFESTYLE SECTION */}
      <section className="gallery-lifestyle-section">

        <div className="gallery-lifestyle-content">
          <span className="gallery-subtitle">MORE THAN JUST A ROOM</span>

          <h2>Make Every Day a Better Experience</h2>

          <p>
            Hostel life is about more than accommodation. It is about
            building routines, learning independence, making memories
            and enjoying a comfortable place to stay.
          </p>

          <div className="gallery-lifestyle-points">

            <div className="gallery-lifestyle-point">
              <span>01</span>
              <div>
                <h3>Comfortable Living</h3>
                <p>A welcoming space for everyday living and relaxation.</p>
              </div>
            </div>

            <div className="gallery-lifestyle-point">
              <span>02</span>
              <div>
                <h3>Peaceful Environment</h3>
                <p>A calm atmosphere to focus on studies and personal growth.</p>
              </div>
            </div>

            <div className="gallery-lifestyle-point">
              <span>03</span>
              <div>
                <h3>Memorable Moments</h3>
                <p>Enjoy new experiences and create wonderful memories.</p>
              </div>
            </div>

          </div>
        </div>

        <div className="gallery-lifestyle-image">
          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1000"
            alt="Comfortable shared living space"
            loading="lazy"
          />
        </div>

      </section>

      {/* CTA SECTION */}
      <section className="gallery-cta-section">
        <span className="gallery-subtitle">YOUR NEW BEGINNING</span>
        <h2>Looking for a Comfortable Place to Stay?</h2>
        <p>
          Explore our hostel and take the next step towards a comfortable
          and welcoming student living experience.
        </p>

        <a href="/apply-hostel" className="gallery-cta-button">
          Apply for Hostel <span>→</span>
        </a>
      </section>

    </div>
  );
}

export default Gallery;
