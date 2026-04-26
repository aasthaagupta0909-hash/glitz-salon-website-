import { Link } from 'react-router-dom';
import './Pages.css';

const About = () => {
  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">About GLITZ</h1>
          <p className="page-subtitle">Discover the story behind Mumbai's premier beauty destination.</p>
        </div>
      </header>

      <section className="section">
        <div className="container about-grid">
          <div className="about-image">
            <img src="/images/gallery_salon_1_1777178831596.png" alt="Salon Interior" />
          </div>
          <div className="about-text">
            <h2>Our Story & Expertise</h2>
            <p>
              Founded in the heart of Mumbai, <strong>GLITZ SALON & ACADEMY</strong> was created with a singular vision: to provide a luxurious sanctuary where beauty, wellness, and artistry seamlessly blend together. 
            </p>
            <p>
              Our academy-trained professionals bring world-class expertise to every service, whether it's an intricate nail art design, a transformative hair styling session, or breathtaking bridal makeup. We pride ourselves on using only premium products and innovative techniques.
            </p>
            <p>
              Step into our elegantly designed space, featuring warm beige and brown tones, and experience a relaxing, Instagram-worthy atmosphere tailored just for you. Get your glam on with GLITZ!
            </p>
            <Link to="/contact" className="btn btn-primary" style={{marginTop: '1rem'}}>Book an Appointment</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
