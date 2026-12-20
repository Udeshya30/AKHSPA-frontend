import React, { useRef, useState } from 'react';
import { FaUsers, FaStar, FaGraduationCap, FaGlobe, FaArrowUp, FaCheck, FaAward } from 'react-icons/fa';
import { MdSchool } from 'react-icons/md';
import Hero from '../../components/Hero/Hero';
import CourseCard from '../../components/CourseCard/CourseCard';
import './Home.scss';

const Home = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const homeRef = useRef(null);

  const courses = [
    {
      id: 1,
      title: 'Ayurveda Fundamentals',
      description: 'Learn the core principles and philosophy of Ayurveda',
      category: 'Foundation',
      difficulty: 'Beginner',
      price: 299,
      duration: '4 weeks',
      students: 2340,
      image: '/courses/fundamentals.jpg',
    },
    {
      id: 2,
      title: 'Herbal Medicine & Therapeutics',
      description: 'Deep dive into medicinal herbs and their applications',
      category: 'Advanced',
      difficulty: 'Intermediate',
      price: 499,
      duration: '8 weeks',
      students: 1850,
      image: '/courses/herbal.jpg',
    },
    {
      id: 3,
      title: 'Personalized Wellness Plans',
      description: 'Create customized health protocols for clients',
      category: 'Professional',
      difficulty: 'Advanced',
      price: 599,
      duration: '12 weeks',
      students: 1420,
      image: '/courses/wellness.jpg',
    },
  ];

  const facts = [
    { label: 'Students Trained', value: '10,000+', icon: FaUsers },
    { label: 'Expert Instructors', value: '50+', icon: MdSchool },
    { label: 'Courses Offered', value: '25+', icon: FaGraduationCap },
    { label: 'Global Reach', value: '45 Countries', icon: FaGlobe },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      role: 'Ayurvedic Practitioner',
      content: 'The AKHSPA certification transformed my practice. The curriculum is comprehensive and the instructors are truly experts in their field.',
      rating: 5,
      image: '/testimonials/priya.jpg',
    },
    {
      id: 2,
      name: 'James Wilson',
      role: 'Wellness Coach',
      content: 'Outstanding training program! The holistic approach and practical knowledge I gained have been invaluable for my clients.',
      rating: 5,
      image: '/testimonials/james.jpg',
    },
    {
      id: 3,
      name: 'Anjali Verma',
      role: 'Certified Practitioner',
      content: 'The certification is internationally recognized and has opened many doors for my career. Highly recommended!',
      rating: 5,
      image: '/testimonials/anjali.jpg',
    },
  ];

  const certifications = [
    {
      id: 1,
      name: 'Ayurveda Foundation Certificate',
      issuer: 'AKHSPA',
      description: 'Recognized certification for basic Ayurveda knowledge',
      credibility: 'International',
    },
    {
      id: 2,
      name: 'Certified Ayurveda Practitioner',
      issuer: 'AKHSPA',
      description: 'Professional certification for Ayurvedic practitioners',
      credibility: 'International',
    },
    {
      id: 3,
      name: 'Master Ayurveda Specialist',
      issuer: 'AKHSPA',
      description: 'Advanced professional certification with specialization',
      credibility: 'International',
    },
  ];

  const benefits = [
    {
      title: 'Professional Recognition',
      description: 'Your certification is recognized by practitioners and clients worldwide'
    },
    {
      title: 'Career Growth',
      description: 'Open doors to new opportunities and professional advancement'
    },
    {
      title: 'Continuing Education',
      description: 'Access to exclusive resources and advanced training materials'
    },
    {
      title: 'Community Access',
      description: 'Join a network of certified practitioners for collaboration'
    },
  ];

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const homeElement = homeRef.current;
    if (!homeElement || !('IntersectionObserver' in window)) return undefined;

    const revealElements = homeElement.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    homeElement.classList.add('motion-ready');
    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      homeElement.classList.remove('motion-ready');
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home" ref={homeRef}>
      <Hero
        title="Learn Ancient Ayurveda with Modern Excellence"
        subtitle="Master the science of life through our comprehensive training programs. Get certified and transform your wellness practice."
        imageUrl="/hero-ayurveda.jpg"
        ctaButtons={[
          { label: 'Explore Programs', to: '/programs', variant: '' },
          { label: 'Verify Certificate', to: '/verify', variant: 'out' },
        ]}
      />

      <section className="facts-section">
        <div className="facts-container" data-reveal>
          {facts.map((fact, idx) => {
            const IconComponent = fact.icon;
            return (
              <div key={idx} className="fact-item" data-reveal style={{ '--reveal-delay': `${idx * 70}ms` }}>
                <div className="fact-icon">
                  <IconComponent />
                </div>
                <div className="fact-value">{fact.value}</div>
                <div className="fact-label">{fact.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="courses-preview">
        <div className="container">
          <div className="section-header" data-reveal>
            <h2>Featured Programs</h2>
            <a href="/programs" className="view-all">View All Programs →</a>
          </div>

          <div className="courses-grid" data-reveal>
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="section-header" data-reveal>
            <h2>What Our Students Say</h2>
            <p>Join thousands of satisfied practitioners who have transformed their careers</p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card" data-reveal style={{ '--reveal-delay': `${(testimonial.id - 1) * 90}ms` }}>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="star" />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.name.charAt(0)}</div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="certifications-section">
        <div className="container">
          <div className="section-header" data-reveal>
            <h2>Our Certifications</h2>
            <p>Recognized credentials that elevate your professional practice</p>
          </div>

          <div className="certifications-grid">
            {certifications.map((cert) => (
              <div key={cert.id} className="certification-card" data-reveal style={{ '--reveal-delay': `${(cert.id - 1) * 90}ms` }}>
                <div className="cert-icon">
                  <FaAward />
                </div>
                <h3>{cert.name}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-description">{cert.description}</p>
                <span className="credibility-badge">{cert.credibility}</span>
              </div>
            ))}
          </div>

          <div className="benefits-section" data-reveal>
            <h3>Why Get Certified?</h3>
            <div className="benefits-grid">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="benefit-item">
                  <div className="benefit-icon">
                    <FaCheck />
                  </div>
                  <h4>{benefit.title}</h4>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content" data-reveal>
          <h2>Ready to Begin Your Journey?</h2>
          <p>Join thousands of practitioners who have transformed their practice through AKHSPA certification.</p>
          <button className="cta-button">Start Your Certification Today</button>
        </div>
      </section>

      {showScrollTop && (
        <button className="scroll-to-top" onClick={scrollToTop} title="Scroll to top">
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default Home;
