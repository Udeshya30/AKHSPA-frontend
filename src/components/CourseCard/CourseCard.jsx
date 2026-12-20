import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { MdOutlineTimer, MdGroup } from 'react-icons/md';
import './CourseCard.scss';

const CourseCard = ({ image, title, description, category, difficulty, duration, students, onClick }) => {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  useEffect(() => {
    if (!isInquiryOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsInquiryOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isInquiryOpen]);

  const submitInquiry = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Course information request: ${title}`;
    const message = [
      `Course: ${title}`,
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone') || 'Not provided'}`,
      '',
      'Please send me more information about this course.',
    ].join('\n');

    window.location.href = `mailto:akhspasociety@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <div className="course-card" onClick={onClick}>
      {image && <img src={image} alt={title} className="course-image" />}

      <div className="course-body">
        <div className="course-meta">
          <span className={`tag tag-${difficulty?.toLowerCase()}`}>
            {category || 'Course'}
          </span>
        </div>

        <h3 className="course-title">{title}</h3>
        <p className="course-description">{description}</p>

        <div className="course-info">
          {duration && (
            <div className="info-item">
              <MdOutlineTimer className="info-icon" />
              <span>{duration}</span>
            </div>
          )}
          {students && (
            <div className="info-item">
              <MdGroup className="info-icon" />
              <span>{students.toLocaleString()} students</span>
            </div>
          )}
        </div>

        <div className="course-footer">
          <button
            className="course-btn"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setIsInquiryOpen(true);
            }}
          >
            Request Course Info
          </button>
        </div>
      </div>

      {isInquiryOpen && createPortal(
        <div className="course-inquiry-backdrop" onClick={() => setIsInquiryOpen(false)}>
          <section
            className="course-inquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-inquiry-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="course-inquiry-close"
              type="button"
              aria-label="Close course information form"
              onClick={() => setIsInquiryOpen(false)}
            >×</button>
            <span className="course-inquiry-category">{category || 'Course'}</span>
            <h2 id="course-inquiry-title">Get course information</h2>
            <h3>{title}</h3>
            <p className="course-inquiry-description">{description}</p>
            {duration && <p className="course-inquiry-duration">Duration: {duration}</p>}
            <p className="course-inquiry-contact">
              Prefer to contact us directly? <a href="mailto:akhspasociety@gmail.com">akhspasociety@gmail.com</a>
            </p>
            <form className="course-inquiry-form" onSubmit={submitInquiry}>
              <label>
                Your name
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label>
                Email address
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Phone number (optional)
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <button className="course-btn" type="submit">Send inquiry by email</button>
            </form>
          </section>
        </div>,
        document.body
      )}
    </div>
  );
};

export default CourseCard;
