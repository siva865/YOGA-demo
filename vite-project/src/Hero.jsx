import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content fade-in">
        <h1>Find Your Balance with DR.Yoga</h1>
        <p>Transform your body and mind through our expert-led yoga classes in a peaceful environment.</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Explore Classes</button>
          <button className="btn btn-secondary">Join Now</button>
        </div>
      </div>
      
      <style jsx="true">{`
        .hero {
          height: 100vh;
          background: linear-gradient(rgba(36, 45, 76, 0.7), rgba(36, 45, 76, 0.7)), 
                      url('https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80') no-repeat center center/cover;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: var(--secondary-color);
          padding: 0 20px;
        }
        
        .hero-content {
          max-width: 800px;
        }
        
        .hero h1 {
          font-size: 3.5rem;
          margin-bottom: 20px;
          line-height: 1.2;
        }
        
        .hero p {
          font-size: 1.2rem;
          margin-bottom: 30px;
          opacity: 0.9;
        }
        
        .hero-buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
        }
        
        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.5rem;
          }
          
          .hero p {
            font-size: 1rem;
          }
          
          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }
        }
        
        @media (max-width: 480px) {
          .hero h1 {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;