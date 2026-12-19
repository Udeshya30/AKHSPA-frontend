import React from 'react';
import PageIntro from '../../components/PageIntro/PageIntro';
import './About.scss';

const About = () => {
  return (
    <div className="about-page">
      <PageIntro
        title="About AKHSPA"
        subtitle="Bringing authentic Ayurveda education to the world"
        breadcrumb={['Home', 'About']}
      />

      <section className="about-content">
        <div className="container">
          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              AKHSPA is dedicated to providing authentic, evidence-based Ayurveda training and certification.
              We believe in preserving the ancient wisdom of Ayurveda while integrating modern scientific understanding.
            </p>
          </div>

          <div className="about-section">
            <h2>Why Choose AKHSPA?</h2>
            <ul className="benefits-list">
              <li>Certified instructors with decades of experience</li>
              <li>Comprehensive curriculum covering all aspects of Ayurveda</li>
              <li>Flexible learning options - online, in-person, and hybrid</li>
              <li>International recognition of our certifications</li>
              <li>Lifetime access to course materials and updates</li>
              <li>Community of practitioners for continued learning</li>
            </ul>
          </div>

          <div className="about-section">
            <h2>Our Team</h2>
            <p>
              Our faculty consists of respected Ayurvedic practitioners, researchers, and educators
              from around the world, each bringing their unique expertise and perspective.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
