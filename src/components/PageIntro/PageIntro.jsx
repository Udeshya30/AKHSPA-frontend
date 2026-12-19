import React from 'react';
import './PageIntro.scss';

const PageIntro = ({ title, subtitle }) => {
  return (
    <section className="page-intro">
      <div className="page-intro-container">
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageIntro;
