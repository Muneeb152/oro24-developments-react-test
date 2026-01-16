import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, getServicesByCategory } from '../services/api';
import './Dashboard.css';
import oroLogoDark from '../assets/oro-logo-dark.svg';
import cleaningIcon from '../assets/cleaning.png';
import moversPackersIcon from '../assets/movers-packers.png';
import laundryIcon from '../assets/laundry.png';
import pestControlIcon from '../assets/pest-control.png';
import petsCareIcon from '../assets/pets-care.png';
import repairsIcon from '../assets/repairs.png';
import landscapingIcon from '../assets/landscaping.png';
import deepCleaningImg from '../assets/deep-cleaning.png';
import basicDeepCleaningImg from '../assets/basic-deep-cleaning.png';
import ecoCleaningImg from '../assets/eco-cleaning.png';
import premiumCleaningImg from '../assets/premium-cleaning.png';
import dirhamIcon from '../assets/dirham.png';
import ukFlag from '../assets/uk-flag.png';

const Dashboard = () => {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(2);
  const mockCategories = [
    { id: 1, name: 'Cleaning', icon: cleaningIcon, active: true },
    { id: 2, name: 'Movers & Packers', icon: moversPackersIcon, active: false },
    { id: 3, name: 'Laundry Service', icon: laundryIcon, active: false },
    { id: 4, name: 'Pest Control', icon: pestControlIcon, active: false },
    { id: 5, name: 'Pets Care', icon: petsCareIcon, active: false },
    { id: 6, name: 'Repairs', icon: repairsIcon, active: false },
    { id: 7, name: 'Pest Control', icon: pestControlIcon, active: false },
    { id: 8, name: 'Landscaping', icon: landscapingIcon, active: false },
  ];

  const mockServices = [
    {
      id: 1,
      name: 'Deep Cleaning',
      description: 'Deep clean with single disc machine & upholstery dry vacuuming.',
      image: deepCleaningImg,
      price: '329.99',
      duration: '5–6 hours',
      cleaners: '3 Cleaners',
      propertyType: 'Studio',
      isPremium: true,
      isSelected: true,
    },
    {
      id: 2,
      name: 'Basic Deep Cleaning',
      description: 'Deep clean with single disc machine & upholstery dry vacuuming.',
      image: basicDeepCleaningImg,
      price: '329.99',
      duration: '5–6 hours',
      cleaners: '3 Cleaners',
      propertyType: '1 BR',
      isPremium: true,
      isSelected: false,
    },
    {
      id: 3,
      name: 'Eco-Friendly Deep Cleaning',
      description: 'Deep clean with single disc machine & upholstery dry vacuuming.',
      image: ecoCleaningImg,
      price: '329.99',
      duration: '5–6 hours',
      cleaners: '3 Cleaners',
      propertyType: 'Studio',
      isPremium: false,
      isSelected: false,
    },
  ];

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      const data = response.data || response;

      if (data && Array.isArray(data) && data.length > 0) {
        const categoriesData = data.map((cat, index) => ({
          id: cat.ServiceMasterID || cat.serviceMasterID || cat.id || index + 1,
          name: cat.ServiceMasterName || cat.Name || cat.name || `Category ${index + 1}`,
          icon: mockCategories[index % mockCategories.length]?.icon || cleaningIcon,
          active: index === 0
        }));

        setCategories(categoriesData);
        if (categoriesData.length > 0) {
          const firstCategoryId = categoriesData[0].id;
          fetchServices(firstCategoryId);
        }
      } else {
        setCategories(mockCategories);
        setServices(mockServices);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories(mockCategories);
      setServices(mockServices);
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async (categoryId) => {
    try {
      const response = await getServicesByCategory(categoryId, 1, 10);
      const data = response.data || response;

      let servicesList = [];

      if (Array.isArray(data)) {
        servicesList = data;
      } else if (data.services || data.Services) {
        servicesList = data.services || data.Services;
      }
      if (servicesList.length > 0) {
        const mappedServices = servicesList.map((service, index) => ({
          id: service.ServiceID || service.id || index + 1,
          name: service.ServiceName || service.Name || service.name || `Service ${index + 1}`,
          description: service.Description || service.description || 'Deep clean with single disc machine & upholstery dry vacuuming.',
          image: service.ImageURL || service.image || mockServices[index % mockServices.length]?.image || deepCleaningImg,
          price: service.Price || service.price || '329.99',
          duration: service.Duration || service.duration || '5–6 hours',
          cleaners: service.Cleaners || service.cleaners || '3 Cleaners',
          propertyType: service.PropertyType || service.propertyType || 'Studio',
          isPremium: service.IsPremium || service.isPremium || index === 0,
          isSelected: index === 0
        }));
        setServices(mappedServices);
      } else {
        setServices(mockServices);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
      setServices(mockServices);
    }
  };

  const handleCategoryClick = (categoryId) => {
    fetchServices(categoryId);
  };

  const handleServiceClick = (serviceId) => {
    navigate(`/service/${serviceId}`);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 400;
      const currentScroll = carouselRef.current.scrollLeft;
      const targetScroll = direction === 'left'
        ? currentScroll - scrollAmount
        : currentScroll + scrollAmount;

      carouselRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <header className="dash-header">
        <div className="dash-header-bg"></div>
        <div className="dash-header-content">
          <div className="dash-logo">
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
              <img src={ukFlag} alt="UAE" className="dash-flag" />
              <span>En</span>
            </div>
            {/* <div className="dash-lang">
              <img src={ukFlag} alt="UK" className="dash-flag" />
              <span>En</span>
            </div> */}
            <div className="dash-cart">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M6 16C4.9 16 4 16.9 4 18C4 19.1 4.9 20 6 20C7.1 20 8 19.1 8 18C8 16.9 7.1 16 6 16ZM0 0V2H2L5.6 9.6L4.2 12.1C4.1 12.4 4 12.7 4 13C4 14.1 4.9 15 6 15H18V13H6.4C6.3 13 6.2 12.9 6.2 12.8L6.3 12.5L7.1 11H14.5C15.3 11 16 10.6 16.4 9.9L20 3.5C20.1 3.3 20.1 3.2 20.1 3C20.1 2.4 19.6 2 19.1 2H4.2L3.3 0H0ZM16 16C14.9 16 14 16.9 14 18C14 19.1 14.9 20 16 20C17.1 20 18 19.1 18 18C18 16.9 17.1 16 16 16Z" fill="white" />
              </svg>
              <span className="dash-cart-badge">2</span>
            </div>
            {/* <div className="dash-notification">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 20C11.1 20 12 19.1 12 18H8C8 19.1 8.9 20 10 20ZM16 14V9C16 5.9 14.4 3.4 11.5 2.7V2C11.5 1.2 10.8 0.5 10 0.5C9.2 0.5 8.5 1.2 8.5 2V2.7C5.6 3.4 4 5.9 4 9V14L2 16V17H18V16L16 14Z" fill="white"/>
              </svg>
            </div> */}
            <div className="dash-user" onClick={handleLogout} style={{ cursor: 'pointer' }}>
              <span>Login</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 9C11.5 9 13.5 7 13.5 4.5C13.5 2 11.5 0 9 0C6.5 0 4.5 2 4.5 4.5C4.5 7 6.5 9 9 9ZM9 11.3C6 11.3 0 12.8 0 15.8V18H18V15.8C18 12.8 12 11.3 9 11.3Z" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <section className="dash-hero">
        <div className="dash-hero-content">
          <h1>Tailored <span className="hero-highlight">Services</span> —</h1>
          <p className="hero-subtitle">Seamless, Sustainable, and Cost-Effective</p>
        </div>
      </section>

      <section className="dash-services-header">
        <h2>Our Services</h2>
        <div className="dash-nav-arrows">
          <button className="dash-arrow-btn" onClick={() => scrollCarousel('left')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#323132" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="dash-arrow-btn" onClick={() => scrollCarousel('right')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="#323132" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>

      <section className="dash-services-carousel" ref={carouselRef}>
        {categories.map((category) => (
          <div
            key={category.id}
            className={`dash-service-card ${category.active ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.id)}
          >
            <img src={category.icon} alt={category.name} className="dash-service-icon" />
            <span className="dash-service-name">{category.name}</span>
          </div>
        ))}
      </section>
      <div className="dash-main-content">
        <div className="dash-service-types">
          <h3>Service Type</h3>
          <div className="dash-types-list">
            {services.map((service) => (
              <div
                key={service.id}
                className={`dash-type-card ${service.isSelected ? 'selected' : ''}`}
                onClick={() => handleServiceClick(service.id)}
              >
                <div className="dash-type-image">
                  <img src={service.image} alt={service.name} />
                </div>
                <div className="dash-type-info">
                  {service.isPremium && (
                    <span className="dash-premium-badge">Premium</span>
                  )}
                  <h4>{service.name}</h4>
                  <p>{service.description}</p>
                </div>
                <div className="dash-type-meta">
                  <div className="dash-meta-tag">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="8" cy="8" r="7" stroke="#1F1F1F" strokeWidth="1.2" />
                      <path d="M8 4V8L11 10" stroke="#1F1F1F" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <span>Duration: {service.duration}</span>
                  </div>
                  <div className="dash-meta-tag">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="8" cy="5" r="3" stroke="#1F1F1F" strokeWidth="1.2" />
                      <path d="M2 15C2 12 5 10 8 10C11 10 14 12 14 15" stroke="#1F1F1F" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <span>{service.cleaners}</span>
                  </div>
                  <div className="dash-meta-tag">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 6L8 2L14 6V14H2V6Z" stroke="#1F1F1F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M6 14V9H10V14" stroke="#1F1F1F" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <span>{service.propertyType}</span>
                  </div>
                </div>
                <div className="dash-type-footer">
                  <div className="dash-type-price">
                    <span className="dash-price-label">From only*</span>
                    <div className="dash-price-value">
                      <img src={dirhamIcon} alt="AED" className="dash-currency-icon" />
                      <span>{service.price}</span>
                    </div>
                  </div>
                  <button className="dash-add-btn">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="7" cy="7" r="6.5" stroke="#1F1F1F" strokeWidth="1" />
                      <path d="M7 4V10M4 7H10" stroke="#1F1F1F" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    ADD
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="dash-detail-panel">
          <h3>Service Detail</h3>
          <div className="dash-detail-content">
            <div className="dash-detail-header">
              <h4>Premium Deep Cleaning</h4>
              <div className="dash-detail-price-top">
                <img src={dirhamIcon} alt="AED" className="dash-currency-icon" />
                <span>329.99</span>
              </div>
            </div>

            <div className="dash-detail-image">
              <img src={premiumCleaningImg} alt="Premium Deep Cleaning" />
            </div>

            <div className="dash-detail-description">
              <p><strong>Service Description:</strong></p>
              <p>Our Premium Deep Cleaning service is a top-to-bottom intensive cleaning solution designed to restore the freshness, hygiene, and appearance of your home or office.</p>
              <p>It goes far beyond regular cleaning and is ideal for move-ins/outs, seasonal cleaning, post-renovation, or deep sanitation.</p>
              <p><strong>Service Timing & Duration:</strong></p>
            </div>

            <div className="dash-detail-table">
              <div className="dash-table-header">
                <span>Property Type</span>
                <span>Estimated Duration</span>
                <span>Team Size</span>
              </div>
              <div className="dash-table-row">
                <span>1 BR</span>
                <span>3–4 hours</span>
                <span>2–3 Cleaners</span>
              </div>
            </div>

            <div className="dash-whats-included">
              <p><strong>What's Included:</strong></p>
              <p>Bedrooms & Living Areas<br />Kitchen<br />Bathrooms<br />Extras (upon request or additional charge)</p>
            </div>

            <button className="dash-detail-add-btn">
              <svg width="17" height="15" viewBox="0 0 17 15" fill="none">
                <path d="M8.5 0V15M0 7.5H17" stroke="#1F1F1F" strokeWidth="2" />
              </svg>
              ADD
            </button>
          </div>
        </div>
      </div>

      <div className="dash-pagination">
        <button className="dash-page-btn prev">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 5L8 10L13 15" stroke="#1C1C1C" strokeWidth="2" />
          </svg>
        </button>
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`dash-page-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
        <button className="dash-page-btn next">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 5L12 10L7 15" stroke="#1C1C1C" strokeWidth="2" />
          </svg>
        </button>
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

export default Dashboard;
