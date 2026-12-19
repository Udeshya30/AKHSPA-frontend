import React from 'react';
import './PageIntro.scss';

const PageIntro = ({ title, subtitle, breadcrumb }) => {
  return (
    <section className="page-intro">
      <div className="page-intro-container">
        {breadcrumb && (
          <nav className="breadcrumb" aria-label="breadcrumb">
            {breadcrumb.map((item, idx) => (
              <span key={idx}>
                {item}
                {idx < breadcrumb.length - 1 && ' / '}
              </span>
            ))}
          </nav>
        )}

        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageIntro;
