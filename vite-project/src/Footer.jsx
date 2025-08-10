import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer" style={{ backgroundColor: 'var(--primary-color)', color: 'var(--secondary-color)' }}>
      <div className="footer-container">
        <div className="footer-about">
          <h3>DR.<span>Yoga</span></h3>
          <p>Helping you find balance and peace through the ancient practice of yoga in a modern setting.</p>
          <div className="social-icons">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#classes">Classes</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#testimonials">Testimonials</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>123 Yoga Street, Serenity City</span>
          </div>
          <div className="contact-item">
            <FaPhone />
            <span>(123) 456-7890</span>
          </div>
          <div className="contact-item">
            <FaEnvelope />
            <span>info@dryoga.com</span>
          </div>
          <div className="contact-item">
            <FaClock />
            <span>Mon-Fri: 6AM - 9PM, Sat-Sun: 8AM - 6PM</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} DR.Yoga Studio. All rights reserved.</p>
      </div>
      
      <style jsx="true">{`
        .footer {
          padding: 60px 0 0;
        }
        
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
        }
        
        .footer-about h3 {
          font-size: 1.8rem;
          margin-bottom: 20px;
        }
        
        .footer-about span {
          color: var(--accent-color);
        }
        
        .footer-about p {
          margin-bottom: 20px;
          line-height: 1.6;
          opacity: 0.8;
        }
        
        .social-icons {
          display: flex;
          gap: 15px;
        }
        
        .social-icons a {
          color: var(--secondary-color);
          font-size: 1.2rem;
          transition: color 0.3s ease;
        }
        
        .social-icons a:hover {
          color: var(--accent-color);
        }
        
        .footer-links h4, .footer-contact h4 {
          font-size: 1.3rem;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 10px;
        }
        
        .footer-links h4::after, .footer-contact h4::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 2px;
          background-color: var(--accent-color);
        }
        
        .footer-links ul {
          list-style: none;
        }
        
        .footer-links li {
          margin-bottom: 10px;
        }
        
        .footer-links a {
          color: var(--secondary-color);
          text-decoration: none;
          opacity: 0.8;
          transition: all 0.3s ease;
        }
        
        .footer-links a:hover {
          opacity: 1;
          padding-left: 5px;
          color: var(--accent-color);
        }
        
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 15px;
          opacity: 0.8;
        }
        
        .contact-item svg {
          margin-top: 3px;
          color: var(--accent-color);
        }
        
        .footer-bottom {
          text-align: center;
          padding: 20px 0;
          margin-top: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          opacity: 0.7;
          font-size: 0.9rem;
        }
        
        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;