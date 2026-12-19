import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './CertificateDisplay.scss';

const CertificateDisplay = ({ certificate, photoUrl = '/placeholder-photo.jpg' }) => {
  if (!certificate) {
    return null;
  }

  // Generate QR code URL for certificate verification
  const verificationUrl = `${window.location.origin}/verify?id=${certificate.certificateId || certificate.enrollmentNo}`;

  return (
    <div className="certificate-display">
      <div className="certificate-container">
        {/* Front of Certificate */}
        <div className="certificate-front">
          {/* Header Section */}
          <div className="cert-header">
            <div className="cert-logo-section">
              <div className="cert-logo">
                <img src="/akhspa-logo.png" alt="AKHSPA Logo" />
              </div>
            </div>
            
            <div className="cert-title">
              <h1>AKHSPA</h1>
              <p className="cert-subtitle">AYURVEDA RESEARCH TREATMENT AND TRAINING CENTRE</p>
              <p className="cert-address">Registered under the Provision of Regd. Office : 53 SWS, DDU Marg, Kalkaji, New Delhi - 110019</p>
              <p className="cert-contact">Email : akhspasociety@gmail.com</p>
            </div>

            <div className="cert-photo-section">
              <div className="cert-photo">
                <img src={photoUrl} alt="Certificate Holder" />
              </div>
            </div>
          </div>

          {/* Identification Section */}
          <div className="cert-id-section">
            <div className="cert-id-row">
              <div className="id-item">
                <span className="id-label">Darpan ID :</span>
                <span className="id-value">{certificate.darpanId || 'DL/2017/0158659'}</span>
              </div>
              <div className="id-item">
                <span className="id-label">Registration No. :</span>
                <span className="id-value">{certificate.registrationNo || 'S-63758/2008'}</span>
              </div>
            </div>
            <div className="cert-id-row">
              <div className="id-item">
                <span className="id-label">Enrollment No. :</span>
                <span className="id-value">{certificate.enrollmentNo || 'AKHSPA-ENR-2026-001'}</span>
              </div>
              <div className="id-item">
                <span className="id-label">Dated :</span>
                <span className="id-value">{certificate.issuedDate || '20/03/2024'}</span>
              </div>
            </div>
          </div>

          {/* Certificate Body */}
          <div className="cert-body">
            <div className="cert-heading">Certificate</div>

            <div className="cert-content">
              <p className="cert-text">
                This is to certify that <span className="name-field">Mr./Ms. {certificate.name}</span> <span className="class-field">{certificate.enrollmentNo}</span> <span className="state-field">{certificate.state || 'New Delhi'}</span>
              </p>

              <p className="cert-text">
                has successfully completed <span className="course-field">{certificate.course}</span> from <span className="center-field">{certificate.trainingCenter || 'AKHSPA'}</span>
              </p>

              <p className="cert-text">
                is/he is considered to be a capable <span className="designation-field">{certificate.designation}</span> in Testimony of this certificate is awarded under the seal of professional secrecy.
              </p>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="cert-qr-section">
            <div className="qr-code-box">
              <QRCodeSVG 
                value={verificationUrl}
                size={80}
                level="H"
                includeMargin={false}
                fgColor="#000000"
                bgColor="#ffffff"
              />
              <p className="qr-label">Scan to Verify</p>
            </div>
          </div>

          {/* Footer Section */}
          <div className="cert-footer">
            <div className="footer-location">
              <p className="location-label">New Delhi</p>
              <p className="place-label">Place :</p>
            </div>

            <div className="footer-signatures">
              <div className="signature-block">
                <div className="signature-line"></div>
                <p className="signature-title">Co-ordinator</p>
              </div>

              <div className="signature-block">
                <div className="signature-line"></div>
                <p className="signature-title">President</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back of Certificate */}
        <div className="certificate-back">
          <div className="back-header">
            <div className="back-name">{certificate.name}</div>
            <div className="back-reg-no">Regd. No. {certificate.registrationNo || 'S-63758/2008'}</div>
          </div>

          <div className="back-logo-section">
            <img src="/akhspa-logo.png" alt="AKHSPA Logo" className="back-logo" />
          </div>

          <div className="back-content">
            <h2 className="back-org-name">AKHSPA HEALTH EDUCATIONAL & SOCIAL WELFARE SOCIETY (Regd.)</h2>
            <h3 className="back-center-name">Ayurveda Research Treatment And Training Centre</h3>

            <p className="back-text">Registered under the Provision of</p>
            <p className="back-text">Society Registration Act, 1860 by Govt. of NCT of Delhi</p>

            <div className="back-contact-info">
              <p><strong>Regd. Off.:</strong> 53, Bal Mukand Khand, Giri Nagar, Kalkaji, New Delhi-19</p>
              <p><strong>Mobile :</strong> +91 9958115480  <strong>E-mail :</strong> akhspasociety@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateDisplay;
