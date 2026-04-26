import { FaInstagram } from 'react-icons/fa';
import './Pages.css';

const Gallery = () => {
  const images = [
    "/images/gallery_salon_1_1777178831596.png",
    "/images/gallery_nails_1_1777178625471.png",
    "/images/gallery_makeup_1_1777178642696.png",
    "/images/gallery_hair_1_1777178669754.png",
    "/images/gallery_spa_1_1777178852477.png",
    "/images/gallery_nails_2_1777178919235.png"
  ];

  return (
    <div>
      <header className="page-header">
        <div className="container">
          <h1 className="page-title">Gallery</h1>
          <p className="page-subtitle">A glimpse into our luxurious salon and stunning transformations.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {images.map((img, idx) => (
              <div className="gallery-item" key={idx}>
                <img src={img} alt={`Gallery Image ${idx + 1}`} loading="lazy" />
                <div className="gallery-overlay">
                  <a href="https://www.instagram.com/glitz_makeup_brides?igsh=aWIzbjlzNnJndGNu" target="_blank" rel="noopener noreferrer">
                    <FaInstagram size={32} className="icon" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
