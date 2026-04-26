import { Star } from 'lucide-react';
import './Pages.css';

const Testimonials = () => {
  const reviews = [
    {
      name: "Priya Sharma",
      review: "Absolutely in love with my bridal makeup! The team at GLITZ made me feel like a queen on my special day. The ambiance is so luxurious.",
      service: "Bridal Makeup"
    },
    {
      name: "Neha Desai",
      review: "Got my nail extensions done here and they are flawless. The attention to detail is unmatched. Highly recommend!",
      service: "Nail Extensions"
    },
    {
      name: "Anjali Kapoor",
      review: "Best hair spa I've ever experienced in Mumbai. The stylist was very professional and the results are amazing.",
      service: "Hair Spa"
    },
    {
      name: "Riya Singh",
      review: "A truly premium experience. The staff is polite, the hygiene is top-notch, and the services are worth every penny.",
      service: "Glow Facial"
    }
  ];

  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">Client Love</h1>
          <p className="page-subtitle">Read what our beautiful clients have to say about their experience.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {reviews.map((r, idx) => (
              <div className="service-card" key={idx} style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '1.5rem' }}>"{r.review}"</p>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>{r.name}</h4>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{r.service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
