    import React from 'react';
    import '../styles/LandingPage.css';

    const LandingPage = () => {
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
        {/* Hero Section */}
        <section className="hero-section">
            <div className="content-wrapper">
            <div className="left-column">
                <h1 className="section-title">What You Will Learn</h1>
                <div className="learning-points">
                {learningPoints.map((point, index) => (
                    <div key={index} className="learning-point">
                    <span className="bullet">•</span>
                    <span className="point-text">{point}</span>
                    </div>
                ))}
                </div>
            </div>

            <div className="right-column">
                <div className="image-circle">
                <img 
                    src="/Gemini_Generated_Image_n1ccjtn1ccjtn1cc.jpg"
                    alt="Professional presentation"
                    className="profile-image"
                />
                </div>
            </div>
            </div>
        </section>
        </div>
    );
    };

    export default LandingPage;
