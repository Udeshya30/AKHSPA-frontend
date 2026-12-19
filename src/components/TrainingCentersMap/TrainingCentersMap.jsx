import React, { useState } from 'react';
import { FiMapPin, FiPhone, FiMail, FiClock, FiMap, FiPhoneCall, FiEdit2 } from 'react-icons/fi';
import './TrainingCentersMap.scss';

const TrainingCentersMap = () => {
  const [selectedCenter, setSelectedCenter] = useState(0);

  const trainingCenters = [
    {
      id: 1,
      name: 'AKHSPA Headquarters',
      address: '53 SWS, DDU Marg, Kalkaji',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110019',
      phone: '+91-XXXX-XXXX-XX',
      email: 'akhspasociety@gmail.com',
      coordinates: {
        lat: 28.5355,
        lng: 77.0855
      },
      type: 'Main Office',
      description: 'Our primary training and administrative center',
      workingHours: 'Mon-Fri: 9:00 AM - 6:00 PM'
    }
  ];

  const currentCenter = trainingCenters[selectedCenter];

  // Google Maps embed URL with custom marker
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.8471883567497!2d${currentCenter.coordinates.lng}!3d${currentCenter.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2ce5f5f5f5f%3A0x1234567890ab!2s${encodeURIComponent(currentCenter.address + ' ' + currentCenter.city)}!5e0!3m2!1sen!2sin!4v${Math.random().toString(36).substr(2, 9)}`;

  const handleGetDirections = () => {
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(currentCenter.address + ' ' + currentCenter.city)}/`;
    window.open(mapsUrl, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${currentCenter.phone.replace(/[^0-9+]/g, '')}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${currentCenter.email}`;
  };

  return (
    <div className="training-centers-map">
      <div className="map-header">
        <h2>Our Training Centers</h2>
        <p>Visit our facilities to learn more about our Ayurveda programs</p>
      </div>

      <div className="map-container">
        <div className="map-content">
          {/* Map Display */}
          <div className="map-frame">
            <iframe
              title="AKHSPA Training Centers Map"
              width="100%"
              height="450"
              style={{ border: 0 }}
              src={mapEmbedUrl}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Centers List */}
          <div className="centers-info">
            <div className="centers-list">
              <h3>Our Locations</h3>
              <div className="centers-tabs">
                {trainingCenters.map((center, index) => (
                  <div
                    key={center.id}
                    className={`center-tab ${selectedCenter === index ? 'active' : ''}`}
                    onClick={() => setSelectedCenter(index)}
                  >
                    <div className="tab-marker"><FiMapPin /></div>
                    <div className="tab-info">
                      <div className="tab-name">{center.name}</div>
                      <div className="tab-city">{center.city}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Details */}
            <div className="center-details">
              <div className="detail-header">
                <div className="detail-type">{currentCenter.type}</div>
                <h4>{currentCenter.name}</h4>
              </div>

              <div className="detail-description">
                <p>{currentCenter.description}</p>
              </div>

              <div className="detail-info">
                <div className="info-item">
                  <span className="info-label"><FiMapPin /> Address</span>
                  <span className="info-value">
                    {currentCenter.address}, {currentCenter.city}, {currentCenter.state} - {currentCenter.pincode}
                  </span>
                </div>

                <div className="info-item">
                  <span className="info-label"><FiPhone /> Phone</span>
                  <span className="info-value">{currentCenter.phone}</span>
                </div>

                <div className="info-item">
                  <span className="info-label"><FiMail /> Email</span>
                  <span className="info-value">{currentCenter.email}</span>
                </div>

                <div className="info-item">
                  <span className="info-label"><FiClock /> Hours</span>
                  <span className="info-value">{currentCenter.workingHours}</span>
                </div>
              </div>

              <div className="detail-actions">
                <button className="btn-action btn-directions" onClick={handleGetDirections}>
                  <FiMap /> Get Directions
                </button>
                <button className="btn-action btn-call" onClick={handleCall}>
                  <FiPhoneCall /> Call Now
                </button>
                <button className="btn-action btn-email" onClick={handleEmail}>
                  <FiMail /> Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="map-footer">
        <div className="footer-content">
          <h3>Planning Your Visit?</h3>
          <p>Our training centers are equipped with modern facilities and experienced instructors. We welcome inquiries about our programs and facilities. Contact us today to schedule a visit or learn more about our courses.</p>
        </div>
      </div>
    </div>
  );
};

export default TrainingCentersMap;
