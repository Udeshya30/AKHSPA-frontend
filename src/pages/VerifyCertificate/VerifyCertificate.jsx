import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { FiCamera, FiArrowLeft, FiPrinter, FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import PageIntro from '../../components/PageIntro/PageIntro';
import CertificateDisplay from '../../components/CertificateDisplay/CertificateDisplay';
import Certificate from '../Certificate/Certificate';
import Button from '../../components/Button/Button';
import './VerifyCertificate.scss';

const VerifyCertificate = () => {
  const [searchId, setSearchId] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [showSampleCertificate, setShowSampleCertificate] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [showQrScanner, setShowQrScanner] = useState(false);
  const [scannerReady, setScannerReady] = useState(false);
  const [searchParams] = useSearchParams();
  const qrScannerRef = useRef(null);
  const scannerInstanceRef = useRef(null);

  // Mock certificate database
  const certificateDatabase = {
    'AKHSPA-2026-0001': {
      name: 'Rajesh Kumar Singh',
      course: 'Ayurvedic Wellness & Health Consultation',
      status: 'Valid',
      holder: 'Rajesh Kumar Singh',
      enrollment: 'AKHSPA-ENR-2026-001',
      trainingStart: '15 January 2024',
      trainingEnd: '15 March 2024',
      issuedDate: '20 March 2024',
      certificateId: 'AKHSPA-2026-0001',
      enrollmentNo: 'AKHSPA-ENR-2026-001',
      darpanId: 'DL/2017/0158659',
      registrationNo: 'S-63758/2008',
      designation: 'Ayurvedic Health Consultant',
      trainingCenter: 'AKHSPA',
      state: 'New Delhi'
    },
    'AKHSPA-2026-0002': {
      name: 'Priya Sharma',
      course: 'Herbal Medicine Preparation & Application',
      status: 'Valid',
      holder: 'Priya Sharma',
      enrollment: 'AKHSPA-ENR-2026-002',
      trainingStart: '10 February 2024',
      trainingEnd: '10 April 2024',
      issuedDate: '15 April 2024',
      certificateId: 'AKHSPA-2026-0002',
      enrollmentNo: 'AKHSPA-ENR-2026-002',
      darpanId: 'DL/2017/0158659',
      registrationNo: 'S-63758/2008',
      designation: 'Herbalist Specialist',
      trainingCenter: 'AKHSPA',
      state: 'New Delhi'
    },
    'AKHSPA-ENR-2026-001': {
      name: 'Rajesh Kumar Singh',
      course: 'Ayurvedic Wellness & Health Consultation',
      status: 'Valid',
      holder: 'Rajesh Kumar Singh',
      enrollment: 'AKHSPA-ENR-2026-001',
      trainingStart: '15 January 2024',
      trainingEnd: '15 March 2024',
      issuedDate: '20 March 2024',
      certificateId: 'AKHSPA-2026-0001',
      enrollmentNo: 'AKHSPA-ENR-2026-001',
      darpanId: 'DL/2017/0158659',
      registrationNo: 'S-63758/2008',
      designation: 'Ayurvedic Health Consultant',
      trainingCenter: 'AKHSPA',
      state: 'New Delhi'
    }
  };

  // Check for QR code redirect on page load
  useEffect(() => {
    const qrId = searchParams.get('id');
    if (qrId) {
      setSearchId(qrId);
      performSearch(qrId);
    }
  }, [searchParams]);

  // Initialize QR Scanner
  useEffect(() => {
    if (!showQrScanner) {
      // Clean up scanner when closing
      if (scannerInstanceRef.current) {
        scannerInstanceRef.current.clear().catch(err => {
          // Scanner already cleared
          console.log('Scanner cleanup:', err);
        });
        scannerInstanceRef.current = null;
      }
      setScannerReady(false);
      return;
    }

    // Initialize scanner when opening
    if (qrScannerRef.current && !scannerInstanceRef.current) {
      try {
        const scanner = new Html5QrcodeScanner(
          'qr-scanner-container',
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
            supportedScanTypes: ['IMAGE', 'CAMERA'],
            formatsToSupport: ['QR_CODE'],
          },
          false
        );

        scanner.render(
          (decodedText) => {
            // On successful scan
            const certId = decodedText.trim().toUpperCase();
            setSearchId(certId);
            setShowQrScanner(false);
            performSearch(certId);
            scanner.clear();
            scannerInstanceRef.current = null;
          },
          (error) => {
            // Log errors but don't break the scanner
            if (!error.includes('QR code parse error')) {
              console.log('QR Scanner:', error);
            }
          }
        );

        scannerInstanceRef.current = scanner;
        setScannerReady(true);
      } catch (error) {
        console.error('Failed to initialize QR scanner:', error);
        setScannerReady(false);
      }
    }

    // Cleanup on unmount
    return () => {
      if (scannerInstanceRef.current && showQrScanner) {
        scannerInstanceRef.current.clear().catch(err => {
          console.log('Cleanup:', err);
        });
        scannerInstanceRef.current = null;
      }
    };
  }, [showQrScanner]);

  const performSearch = (certificateId) => {
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      const normalizedSearch = certificateId.trim().toUpperCase();
      const result = certificateDatabase[normalizedSearch];
      
      if (result) {
        setVerificationResult(result);
      } else {
        setVerificationResult({ notFound: true });
      }
      setIsSearching(false);
    }, 500);
  };

  const useSampleSearch = () => {
    setShowSampleCertificate(true);
    setVerificationResult(null);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    performSearch(searchId);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="verify-page">
      <PageIntro 
        title="Verify Certificate"
        subtitle="Check the validity of an AKHSPA-issued certificate or enrollment record"
      />
      
      <section className="wrap verify-section">
        <div className="verify-container">
          <div className="verify-panel panel">
            {!showQrScanner ? (
              <>
                <form onSubmit={handleSearch}>
                  <div className="form-group">
                    <label htmlFor="cert-id">Certificate ID or Enrollment Number</label>
                    <input
                      id="cert-id"
                      type="text"
                      placeholder="e.g., AKHSPA-2026-0001 or AKHSPA-ENR-2026-001"
                      value={searchId}
                      onChange={(e) => setSearchId(e.target.value)}
                      required
                      className="search-input"
                    />
                  </div>

                  <div className="form-actions">
                    <Button 
                      variant="primary" 
                      type="submit"
                      disabled={isSearching}
                    >
                      {isSearching ? 'Verifying...' : 'Verify Certificate'}
                    </Button>
                    <Button 
                      variant="secondary" 
                      type="button"
                      onClick={() => setShowQrScanner(true)}
                    >
                      <FiCamera /> Scan QR Code
                    </Button>
                    <Button 
                      variant="secondary" 
                      type="button"
                      onClick={useSampleSearch}
                    >
                      Try Sample Certificate
                    </Button>
                  </div>
                </form>

                <div className="verify-notice notice">
                  <strong>Verification Methods:</strong>
                  <ul>
                    <li>Enter your <strong>Certificate ID</strong> (e.g., AKHSPA-2026-0001)</li>
                    <li>Or use your <strong>Enrollment Number</strong> (e.g., AKHSPA-ENR-2026-001)</li>
                    <li>Or <strong>scan the QR code</strong> from your certificate using a mobile device</li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                <div className="qr-scanner-wrapper">
                  <div className="scanner-header">
                    <h3>Scan Certificate QR Code</h3>
                    <p>Point your mobile camera at the QR code on your certificate</p>
                  </div>
                  <div 
                    id="qr-scanner-container" 
                    ref={qrScannerRef}
                    className="qr-scanner-container"
                  ></div>
                  <div className="scanner-footer">
                    <Button 
                      variant="secondary" 
                      onClick={() => {
                        setShowQrScanner(false);
                        if (scannerInstanceRef.current) {
                          scannerInstanceRef.current.clear();
                          scannerInstanceRef.current = null;
                        }
                      }}
                    >
                      <FiArrowLeft /> Back to Manual Entry
                    </Button>
                  </div>
                </div>
              </>
            )}


            {verificationResult && (
              <div className="verify-result">
                {verificationResult.notFound ? (
                  <div className="result-box result-invalid">
                    <div className="result-icon">!</div>
                    <h3>Certificate Not Found</h3>
                    <p>No matching certificate found. Please check the ID and try again.</p>
                  </div>
                ) : (
                  <div className="result-box result-valid">
                    <div className="result-header">
                      <div>
                        <div className="result-icon">✓</div>
                        <h3>Certificate Verified</h3>
                        <p className="result-status">Status: {verificationResult.status}</p>
                      </div>
                      <button className="print-btn" onClick={handlePrint} title="Print Certificate">
                        <FiPrinter /> Print
                      </button>
                    </div>
                    
                    <CertificateDisplay 
                      certificate={verificationResult}
                      photoUrl="/placeholder-photo.jpg"
                    />

                    <div className="certificate-details">
                      <h4>Certificate Information</h4>
                      <div className="detail-row">
                        <span className="detail-label">Certificate Holder</span>
                        <span className="detail-value">{verificationResult.name}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Training Programme</span>
                        <span className="detail-value">{verificationResult.course}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Designation</span>
                        <span className="detail-value">{verificationResult.designation}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Training Period</span>
                        <span className="detail-value">
                          {verificationResult.trainingStart} – {verificationResult.trainingEnd}
                        </span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Certificate ID</span>
                        <span className="detail-value">{verificationResult.certificateId}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Enrollment Number</span>
                        <span className="detail-value">{verificationResult.enrollmentNo}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Darpan ID</span>
                        <span className="detail-value">{verificationResult.darpanId}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Registration No</span>
                        <span className="detail-value">{verificationResult.registrationNo}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Issued Date</span>
                        <span className="detail-value">{verificationResult.issuedDate}</span>
                      </div>
                      <div className="detail-row">
                        <span className="detail-label">Status</span>
                        <span className="detail-value status-badge">{verificationResult.status}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="verify-info panel">
            <h3>How to Verify</h3>
            <ol className="verify-steps">
              <li>
                <strong>Find Your ID</strong>
                <p>Locate your certificate ID (e.g., AKHSPA-2026-0001) or enrollment number from your certificate or records.</p>
              </li>
              <li>
                <strong>Enter Details</strong>
                <p>Paste the certificate ID or enrollment number in the search box above.</p>
              </li>
              <li>
                <strong>View Results</strong>
                <p>The system will verify and display the certificate details if the record is found.</p>
              </li>
              <li>
                <strong>Check Status</strong>
                <p>Confirm that the status shows "Valid" and all details match your records.</p>
              </li>
            </ol>

            <div className="faq-section">
              <h4>Frequently Asked Questions</h4>
              <div className="faq-item">
                <strong>What if I can't find my certificate ID?</strong>
                <p>Check your physical certificate or contact AKHSPA at the contact details provided on our website.</p>
              </div>
              <div className="faq-item">
                <strong>Why is my certificate marked as invalid?</strong>
                <p>Certificates may be marked invalid if they have been revoked or if there's a data entry error. Contact AKHSPA for clarification.</p>
              </div>
              <div className="faq-item">
                <strong>Is this verification secure?</strong>
                <p>This is a demo system for educational purposes. Live deployments include additional security measures and permanent verification URLs.</p>
              </div>
            </div>
          </div>
        </div>

        {showSampleCertificate && (
          <div className="sample-certificate-result">
            <Certificate embedded />
          </div>
        )}
      </section>
    </div>
  );
};

export default VerifyCertificate;
