import React from 'react';
import './Hero.scss';

const Hero = ({ title, subtitle, imageUrl, ctaButtons = [] }) => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1>
            <em>{title.split('em')[0]}</em>
            {title.split('em')[1]}
          </h1>
          <p>{subtitle}</p>
          <div className="hero-actions">
            {ctaButtons.map((btn, idx) => (
              <button key={idx} className={btn.variant || ''}>
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-image">
          <img src={imageUrl || '/hero-image.jpg'} alt="Hero Section" />
          <div className="image-caption">
            Premier Ayurveda Training & Certification Programs
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
