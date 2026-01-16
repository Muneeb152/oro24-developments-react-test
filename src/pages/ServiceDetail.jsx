import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceDetails } from '../services/api';
import './ServiceDetail.css';
import oroLogoDark from '../assets/oro-logo-dark.svg';
import dirhamIcon from '../assets/dirham.png';
import ukFlag from '../assets/uk-flag.png';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchServiceDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serviceId]);

  const fetchServiceDetail = async () => {
    try {
      setLoading(true);
      const response = await getServiceDetails(parseInt(serviceId));
      setService(response.data || response);
    } catch (err) {
      console.error('Error fetching service details:', err);
      setError('Failed to load service details');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleAddToCart = () => {
    alert('Service added to cart!');
  };

  if (loading) {
    return (
      <div className="service-detail-loading">
        <div className="spinner"></div>
        <p>Loading service details...</p>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="service-detail-error">
        <h2>Error</h2>
        <p>{error || 'Service not found'}</p>
        <button onClick={() => navigate('/dashboard')} className="back-btn">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <header className="dash-header">
        <div className="dash-header-bg"></div>
        <div className="dash-header-content">
          <div className="dash-logo" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
            <img src={oroLogoDark} alt="ORO24" />
          </div>
          <nav className="dash-nav">
            <span className="dash-nav-item active">Home</span>
            <span className="dash-nav-item">Packages</span>
            <span className="dash-nav-item">Our Services</span>
            <span className="dash-nav-item">Contact Us</span>
          </nav>
          <div className="dash-header-actions">
            <button className="dash-express-btn">Express</button>
            <div className="dash-lang">
              <img src={ukFlag} alt="UK" className="dash-flag" />
              <span>En</span>
            </div>
            <div className="dash-cart">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M6 16C4.9 16 4 16.9 4 18C4 19.1 4.9 20 6 20C7.1 20 8 19.1 8 18C8 16.9 7.1 16 6 16ZM0 0V2H2L5.6 9.6L4.2 12.1C4.1 12.4 4 12.7 4 13C4 14.1 4.9 15 6 15H18V13H6.4C6.3 13 6.2 12.9 6.2 12.8L6.3 12.5L7.1 11H14.5C15.3 11 16 10.6 16.4 9.9L20 3.5C20.1 3.3 20.1 3.2 20.1 3C20.1 2.4 19.6 2 19.1 2H4.2L3.3 0H0ZM16 16C14.9 16 14 16.9 14 18C14 19.1 14.9 20 16 20C17.1 20 18 19.1 18 18C18 16.9 17.1 16 16 16Z" fill="white" />
              </svg>
              <span className="dash-cart-badge">2</span>
            </div>
            <div className="dash-user" onClick={handleLogout} style={{ cursor: 'pointer' }}>
              <span>Logout</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 9C11.5 9 13.5 7 13.5 4.5C13.5 2 11.5 0 9 0C6.5 0 4.5 2 4.5 4.5C4.5 7 6.5 9 9 9ZM9 11.3C6 11.3 0 12.8 0 15.8V18H18V15.8C18 12.8 12 11.3 9 11.3Z" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <div className="service-detail-container">
        <button className="back-to-dashboard" onClick={() => navigate('/dashboard')}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M15 10H5M5 10L10 15M5 10L10 5" stroke="#323132" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Dashboard
        </button>

        <div className="service-detail-content">
          <div className="service-detail-main">
            <div className="service-detail-header">
              <h1>{service.ServiceName || service.name || 'Service Details'}</h1>
              <div className="service-price-badge">
                <img src={dirhamIcon} alt="AED" />
                <span>{service.Price || service.price || '0.00'}</span>
              </div>
            </div>

            <div className="service-detail-image-section">
              <img
                src={service.ImageURL || service.image || '/placeholder.jpg'}
                alt={service.ServiceName || service.name}
                onError={(e) => {
                  e.target.src = '/placeholder.jpg';
                }}
              />
            </div>

            <div className="service-detail-info">
              <h2>Service Description</h2>
              <p>{service.Description || service.description || 'No description available.'}</p>

              {service.Duration && (
                <div className="service-info-row">
                  <strong>Duration:</strong> {service.Duration}
                </div>
              )}

              {service.ServiceType && (
                <div className="service-info-row">
                  <strong>Service Type:</strong> {service.ServiceType}
                </div>
              )}

              {service.IncludedServices && (
                <>
                  <h3>What's Included:</h3>
                  <div className="included-services">
                    {Array.isArray(service.IncludedServices) ? (
                      <ul>
                        {service.IncludedServices.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{service.IncludedServices}</p>
                    )}
                  </div>
                </>
              )}
            </div>

            <button className="service-add-to-cart" onClick={handleAddToCart}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 5V15M5 10H15" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <footer className="dash-footer">
        <div className="dash-footer-content">
          <span className="dash-copyright">© 2026 ORO24 Facilities Management, All Rights Reserved.</span>
          <div className="dash-footer-links">
            <span>Terms & Conditions</span>
            <span>Privacy Policy</span>
            <span>Cookies Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServiceDetail;
