import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Pages.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Nail Extensions',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const whatsappNumber = "919892629888";
    
    // Formatting the message to be sent to WhatsApp
    const text = `Hello Mam, I want to book an appointment for ${formData.date}.
    
Details:
Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Message: ${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    
    // Opens WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">We would love to hear from you. Book an appointment or drop a message.</p>
        </div>
      </header>

      <section className="section">
        <div className="container about-grid">
          
          <div className="contact-info">
            <h2 style={{ marginBottom: '2rem', fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>Get In Touch</h2>
            <ul className="contact-list" style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'var(--color-bg-secondary)', padding: '1rem', borderRadius: '50%', color: 'var(--color-accent)' }}><MapPin size={24} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.2rem' }}>Our Location</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>Andheri, MIDC, Mumbai</p>
                </div>
              </li>
              <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'var(--color-bg-secondary)', padding: '1rem', borderRadius: '50%', color: 'var(--color-accent)' }}><Phone size={24} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.2rem' }}>Call Us</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>+91 98926 29888</p>
                </div>
              </li>
              <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'var(--color-bg-secondary)', padding: '1rem', borderRadius: '50%', color: 'var(--color-accent)' }}><Mail size={24} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.2rem' }}>Email</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>hello@glitzsalon.com</p>
                </div>
              </li>
              <li style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ background: 'var(--color-bg-secondary)', padding: '1rem', borderRadius: '50%', color: 'var(--color-accent)' }}><Clock size={24} /></div>
                <div>
                  <h4 style={{ marginBottom: '0.2rem' }}>Working Hours</h4>
                  <p style={{ color: 'var(--color-text-secondary)' }}>Tue - Sun: 10:00 AM - 8:00 PM (Monday Closed)</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="form-container">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" placeholder="Your Full Name" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-control" placeholder="Your Phone Number" required />
              </div>
              <div className="form-group">
                <label>Service Interested In</label>
                <select name="service" value={formData.service} onChange={handleChange} className="form-control">
                  <option>Nail Extensions</option>
                  <option>Bridal Makeup</option>
                  <option>Hair Styling</option>
                  <option>Other Services</option>
                </select>
              </div>
              <div className="form-group">
                <label>Appointment Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} className="form-control" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} className="form-control" rows="4" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary form-submit">Send Request</button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
