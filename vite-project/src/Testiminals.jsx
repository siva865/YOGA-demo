import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Yoga Practitioner',
      content: 'DR.Yoga has transformed my life. The instructors are knowledgeable and supportive, and the community is welcoming. I\'ve never felt better!',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Beginner Yogi',
      content: 'As someone new to yoga, I was nervous at first. But the beginner classes at DR.Yoga made me feel comfortable and confident in my practice.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Advanced Practitioner',
      content: 'The variety of classes keeps me challenged and engaged. The hot yoga sessions are my favorite - such an amazing detox for body and mind.',
      rating: 4
    }
  ];

  return (
    <section id="testimonials" className="section">
      <h2 className="section-title">What Our Students Say</h2>
      <div className="testimonials-container">
        {testimonials.map((testimonial, index) => (
          <div 
            key={testimonial.id} 
            className={`testimonial-card fade-in`}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <div className="quote-icon">
              <FaQuoteLeft />
            </div>
            <p>{testimonial.content}</p>
            <div className="rating">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
            <div className="author">
              <h4>{testimonial.name}</h4>
              <span>{testimonial.role}</span>
            </div>
          </div>
        ))}
      </div>
      
      <style jsx="true">{`
        .testimonials-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        
        .testimonial-card {
          background-color: white;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
          position: relative;
        }
        
        .quote-icon {
          color: var(--accent-color);
          font-size: 2rem;
          opacity: 0.3;
          position: absolute;
          top: 20px;
          left: 20px;
        }
        
        .testimonial-card p {
          margin: 20px 0 30px;
          line-height: 1.8;
          font-style: italic;
          position: relative;
          z-index: 1;
        }
        
        .rating {
          color: var(--accent-color);
          margin-bottom: 15px;
          font-size: 1.2rem;
        }
        
        .author h4 {
          color: var(--primary-color);
          margin-bottom: 5px;
        }
        
        .author span {
          color: #777;
          font-size: 0.9rem;
        }
        
        @media (max-width: 768px) {
          .testimonials-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;