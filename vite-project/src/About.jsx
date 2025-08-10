import React from 'react';

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--secondary-color)' }}>
      <div className="about-container">
        <div className="about-image fade-in">
          <img 
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Yoga instructor" 
          />
        </div>
        <div className="about-content slide-in-right">
          <h2 className="section-title">About DR.Yoga</h2>
          <p>
            Founded in 2010, DR.Yoga is a premier yoga studio dedicated to helping individuals achieve 
            physical, mental, and spiritual well-being through the practice of yoga.
          </p>
          <p>
            Our experienced instructors bring a wealth of knowledge from various yoga traditions, 
            offering a diverse range of classes suitable for all levels.
          </p>
          <p>
            At DR.Yoga, we believe in creating a welcoming and inclusive environment where 
            everyone can explore the transformative power of yoga.
          </p>
          <button className="btn btn-primary">Meet Our Team</button>
        </div>
      </div>
      
      <style jsx="true">{`
        .about-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }
        
        .about-image img {
          width: 100%;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .about-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .about-content p {
          line-height: 1.8;
        }
        
        .section-title {
          text-align: left;
        }
        
        .section-title::after {
          left: 0;
          transform: translateX(0);
        }
        
        @media (max-width: 992px) {
          .about-container {
            grid-template-columns: 1fr;
          }
          
          .section-title {
            text-align: center;
          }
          
          .section-title::after {
            left: 50%;
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
};

export default About;