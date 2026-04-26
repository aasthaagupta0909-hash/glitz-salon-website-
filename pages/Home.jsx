import { Link } from 'react-router-dom';
import './Pages.css';

const Home = () => {
  return (
    <div>
      <section className="hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600')" }}>
        <div className="container hero-content">
          <h1 className="hero-title">Glow, Glam & Gorgeous</h1>
          <p className="hero-subtitle">Your Beauty, Our Passion ✨</p>
          <Link to="/contact" className="btn btn-primary">Book Your Appointment</Link>
        </div>
      </section>

      <section className="section featured-services">
        <div className="container">
          <h2 className="section-title">Our Premium Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" alt="Nail Art" className="service-img" />
              <div className="service-info">
                <h3>Luxury Nails</h3>
                <p>Extensions, Gel Nails, and intricate Nail Art.</p>
                <Link to="/services" state={{ category: 'nails' }} className="btn btn-outline">Explore Nails</Link>
              </div>
            </div>
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800" alt="Bridal Makeup" className="service-img" />
              <div className="service-info">
                <h3>Signature Makeup</h3>
                <p>Bridal, Party, and HD Makeup for your special day.</p>
                <Link to="/services" state={{ category: 'makeup' }} className="btn btn-outline">Explore Makeup</Link>
              </div>
            </div>
            <div className="service-card">
              <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" alt="Hair Styling" className="service-img" />
              <div className="service-info">
                <h3>Salon Services</h3>
                <p>Haircuts, Coloring, Spas, and revitalizing Facials.</p>
                <Link to="/services" state={{ category: 'salon' }} className="btn btn-outline">Explore Salon</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
