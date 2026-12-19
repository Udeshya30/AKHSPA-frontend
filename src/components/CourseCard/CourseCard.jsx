import React from 'react';
import { MdOutlineTimer, MdGroup } from 'react-icons/md';
import './CourseCard.scss';

const CourseCard = ({ image, title, description, category, difficulty, price, duration, students, onClick }) => {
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
          <span className="course-price">{price ? `$${price}` : 'Free'}</span>
          <button className="course-btn">Enroll Now</button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
