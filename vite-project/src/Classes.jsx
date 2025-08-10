import React from 'react';
import { FaLeaf, FaFire, FaWater, FaWind } from 'react-icons/fa';

const Classes = () => {
  const classes = [
    {
      id: 1,
      title: 'Hatha Yoga',
      description: 'A traditional form of yoga that focuses on physical postures and breathing techniques.',
      icon: <FaLeaf />,
      time: 'Mon & Wed, 9:00 AM'
    },
    {
      id: 2,
      title: 'Vinyasa Flow',
      description: 'A dynamic style of yoga that links movement with breath in a flowing sequence.',
      icon: <FaWater />,
      time: 'Tue & Thu, 6:00 PM'
    },
    {
      id: 3,
      title: 'Hot Yoga',
      description: 'Practice yoga in a heated room to enhance flexibility and detoxification.',
      icon: <FaFire />,
      time: 'Fri, 5:30 PM'
    },
    {
      id: 4,
      title: 'Yin Yoga',
      description: 'A slow-paced style with poses held for longer periods to target deep connective tissues.',
      icon: <FaWind />,
      time: 'Sat, 10:00 AM'
    }
  ];

  return (
    <section id="classes" className="section">
      <h2 className="section-title">Our Classes</h2>
      <div className="classes-container">
        {classes.map((cls, index) => (
          <div 
            key={cls.id} 
            className={`class-card slide-in-${index % 2 === 0 ? 'left' : 'right'}`}
          >
            <div className="class-icon">
              {cls.icon}
            </div>
            <h3>{cls.title}</h3>
            <p>{cls.description}</p>
            <div className="class-time">
              <span>{cls.time}</span>
            </div>
            <button className="btn btn-primary">Learn More</button>
          </div>
        ))}
      </div>
      
      <style jsx="true">{`
        .classes-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }
        
        .class-card {
          background-color: white;
          border-radius: 10px;
          padding: 30px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          text-align: center;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .class-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
        }
        
        .class-icon {
          font-size: 2.5rem;
          color: var(--accent-color);
          margin-bottom: 20px;
        }
        
        .class-card h3 {
          color: var(--primary-color);
          margin-bottom: 15px;
          font-size: 1.5rem;
        }
        
        .class-card p {
          color: var(--text-color);
          margin-bottom: 20px;
          line-height: 1.6;
        }
        
        .class-time {
          margin: 20px 0;
          padding: 10px 0;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
        }
        
        .class-time span {
          color: var(--accent-color);
          font-weight: 600;
        }
        
        @media (max-width: 768px) {
          .class-card {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default Classes;