import React from 'react';
import PageIntro from '../../components/PageIntro/PageIntro';
import './NotFound.scss';

const NotFound = () => {
  return (
    <div className="not-found">
      <PageIntro
        title="Page Not Found"
        breadcrumb={['Home', '404']}
      />

      <section className="not-found-content">
        <div className="container">
          <div className="error-box">
            <h1 className="error-code">404</h1>
            <p className="error-message">The page you're looking for doesn't exist or has been moved.</p>
            <a href="/" className="back-btn">← Back to Home</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
