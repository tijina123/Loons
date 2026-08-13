import React, { useState } from 'react';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const learningPoints = [
    'Exposes data risk',
    'Blueprint for AI governance',
    'Governance for enterprise AI systems',
    'Model risk management & oversight',
    'Board-level security',
    'Managing security risks',
  ];

  return (
    <div className="landing-container">
      {/* Header/Navigation */}
      <header className="header">
        <div className="logo">AI Governance</div>
        <nav className="nav-links">
          <a href="#learn" className="nav-link">Learn</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="content-wrapper">
          <div className="left-column">
            <h1 className="section-title">
              <span className="title-line">What You Will</span>
              <span className="title-line highlight">Learn</span>
            </h1>
            <p className="section-subtitle">Master enterprise AI governance and security in comprehensive detail</p>
            
            <div className="learning-points">
              {learningPoints.map((point, index) => (
                <div 
                  key={index} 
                  className="learning-point"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onMouseEnter={() => setHoveredPoint(index)}
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  <span className={`bullet ${hoveredPoint === index ? 'pulse' : ''}`}>•</span>
                  <span className="point-text">{point}</span>
                </div>
              ))}
            </div>

            <button className="cta-button">Start Learning Today</button>
          </div>

          <div className="right-column">
            <div className="image-circle">
              <img 
                src="/Gemini_Generated_Image_n1ccjtn1ccjtn1cc.jpg"
                alt="Professional presentation"
                className="profile-image"
              />
              <div className="circle-blur"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="float float-1"></div>
        <div className="float float-2"></div>
        <div className="float float-3"></div>
      </div>
        </div>
    );
    };

    export default LandingPage;
