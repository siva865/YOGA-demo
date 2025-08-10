import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="logo">
          <a href="#home">DR.<span>Yoga</span></a>
        </div>
        
        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#classes" onClick={() => setIsOpen(false)}>Classes</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#testimonials" onClick={() => setIsOpen(false)}>Testimonials</a>
          <div className="social-icons-mobile">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>
        
        <div className="nav-buttons">
          <button className="btn btn-secondary">Book a Class</button>
        </div>
        
        <div className="mobile-menu-btn" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
      
      <style jsx="true">{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 20px 0;
          background-color: transparent;
          transition: all 0.3s ease;
          z-index: 1000;
        }
        
        .navbar.scrolled {
          background-color: var(--primary-color);
          padding: 15px 0;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .logo a {
          color: var(--primary-color);
          font-size: 1.8rem;
          font-weight: 700;
          text-decoration: none;
        }
        
        .logo span {
          color: var(--accent-color);
        }
        
        .navbar.scrolled .logo a {
          color: var(--secondary-color);
        }
        
        .navbar.scrolled .logo span {
          color: var(--accent-color);
        }
        
        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }
        
        .nav-links a {
          color: var(--primary-color);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          position: relative;
        }
        
        .nav-links a:hover {
          color: var(--accent-color);
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--accent-color);
          transition: width 0.3s ease;
        }
        
        .nav-links a:hover::after {
          width: 100%;
        }
        
        .navbar.scrolled .nav-links a {
          color: var(--secondary-color);
        }
        
        .social-icons-mobile {
          display: none;
        }
        
        .mobile-menu-btn {
          display: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--primary-color);
        }
        
        .navbar.scrolled .mobile-menu-btn {
          color: var(--secondary-color);
        }
        
        @media (max-width: 992px) {
          .nav-links {
            position: fixed;
            top: 0;
            left: -100%;
            width: 80%;
            height: 100vh;
            background-color: var(--primary-color);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 30px;
            transition: all 0.5s ease;
            z-index: 1001;
          }
          
          .nav-links.open {
            left: 0;
          }
          
          .nav-links a {
            color: var(--secondary-color);
            font-size: 1.2rem;
          }
          
          .social-icons-mobile {
            display: flex;
            gap: 20px;
            margin-top: 30px;
          }
          
          .social-icons-mobile a {
            color: var(--secondary-color);
            font-size: 1.5rem;
          }
          
          .mobile-menu-btn {
            display: block;
            z-index: 1002;
          }
          
          .nav-buttons {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;