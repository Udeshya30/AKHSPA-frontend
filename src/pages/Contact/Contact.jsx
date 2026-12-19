import React from 'react';
import PageIntro from '../../components/PageIntro/PageIntro';
import TrainingCentersMap from '../../components/TrainingCentersMap/TrainingCentersMap';
import './Contact.scss';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="contact-page">
      <PageIntro
        title="Contact Us"
        subtitle="Have questions? We'd love to hear from you."
        breadcrumb={['Home', 'Contact']}
      />

      {/* Training Centers Map Section */}
      <TrainingCentersMap />

      <section className="contact-content">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-form-section">
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Name *</label>
                  <input type="text" required placeholder="Your full name" />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" required placeholder="your@email.com" />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" placeholder="(555) 123-4567" />
                </div>

                <div className="form-group">
                  <label>Subject *</label>
                  <input type="text" required placeholder="What is this about?" />
                </div>

                <div className="form-group full-width">
                  <label>Message *</label>
                  <textarea required placeholder="Tell us more..." rows="5"></textarea>
                </div>

                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>

            <div className="contact-info-section">
              <h2>Get in Touch</h2>

              <div className="info-block">
                <h3>Email</h3>
                <p>
                  <a href="mailto:info@akhspa.com">info@akhspa.com</a>
                </p>
              </div>

              <div className="info-block">
                <h3>Phone</h3>
                <p>
                  <a href="tel:+15551234567">+1 (555) 123-4567</a>
                </p>
              </div>

              <div className="info-block">
                <h3>Address</h3>
                <p>
                  123 Wellness Avenue<br />
                  Health City, HC 12345<br />
                  United States
                </p>
              </div>

              <div className="info-block">
                <h3>Hours</h3>
                <p>
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
