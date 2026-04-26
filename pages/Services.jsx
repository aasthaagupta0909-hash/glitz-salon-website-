import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './Pages.css';

const Services = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('nails');

  useEffect(() => {
    if (location.state && location.state.category) {
      setActiveTab(location.state.category);
    }
  }, [location]);

  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">Our Services</h1>
          <p className="page-subtitle">Indulge in our comprehensive range of beauty treatments.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          
          <div className="services-tabs">
            <button className={`tab-btn ${activeTab === 'nails' ? 'active' : ''}`} onClick={() => setActiveTab('nails')}>Nails Studio</button>
            <button className={`tab-btn ${activeTab === 'makeup' ? 'active' : ''}`} onClick={() => setActiveTab('makeup')}>Makeup Artistry</button>
            <button className={`tab-btn ${activeTab === 'salon' ? 'active' : ''}`} onClick={() => setActiveTab('salon')}>Salon Services</button>
          </div>

          {activeTab === 'nails' && (
            <div className="service-category tab-content">
              <h2 style={{ display: 'none' }}>Nails Studio</h2>
              <div className="pricing-list">
                <div className="pricing-item"><h4>Nail Extensions</h4><span className="pricing-price">₹1,200</span></div>
                <div className="pricing-item"><h4>Gel Nails</h4><span className="pricing-price">₹800</span></div>
                <div className="pricing-item"><h4>Nail Art (Per Finger)</h4><span className="pricing-price">₹100</span></div>
                <div className="pricing-item"><h4>Classic Manicure</h4><span className="pricing-price">₹400</span></div>
                <div className="pricing-item"><h4>Classic Pedicure</h4><span className="pricing-price">₹500</span></div>
              </div>
            </div>
          )}

          {activeTab === 'makeup' && (
            <div className="service-category tab-content">
              <h2 style={{ display: 'none' }}>Makeup Artistry</h2>
              <div className="pricing-list">
                <div className="pricing-item"><h4>Bridal Makeup</h4><span className="pricing-price">₹6,000</span></div>
                <div className="pricing-item"><h4>Engagement Makeup</h4><span className="pricing-price">₹3,500</span></div>
                <div className="pricing-item"><h4>Party Makeup</h4><span className="pricing-price">₹1,500</span></div>
                <div className="pricing-item"><h4>HD Makeup Upgrade</h4><span className="pricing-price">+ ₹800</span></div>
              </div>
            </div>
          )}

          {activeTab === 'salon' && (
            <div className="service-category tab-content">
              <h2 style={{ display: 'none' }}>Salon Services</h2>
              <div className="pricing-list">
                <div className="pricing-item"><h4>Haircut</h4><span className="pricing-price">₹350</span></div>
                <div className="pricing-item"><h4>Hair Styling</h4><span className="pricing-price">₹500</span></div>
                <div className="pricing-item"><h4>Hair Spa</h4><span className="pricing-price">₹700</span></div>
                <div className="pricing-item"><h4>Hair Coloring</h4><span className="pricing-price">₹1,500+</span></div>
                <div className="pricing-item"><h4>Glow Facial</h4><span className="pricing-price">₹800</span></div>
                <div className="pricing-item"><h4>Deep Cleanup</h4><span className="pricing-price">₹400</span></div>
                <div className="pricing-item"><h4>Full Body Waxing</h4><span className="pricing-price">₹900</span></div>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Services;
