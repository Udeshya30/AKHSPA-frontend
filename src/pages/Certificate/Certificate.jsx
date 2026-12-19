import React, { useState } from 'react';
import { FiPrinter, FiRotateCcw } from 'react-icons/fi';
import { QRCodeSVG } from 'qrcode.react';
import PageIntro from '../../components/PageIntro/PageIntro';
import './Certificate.scss';

const SampleSeal = ({ image, signature = false }) => image ? (
  <img
    className={`sample-seal-image${signature ? ' sample-signature-seal' : ''}`}
    src={image}
    alt="Uploaded certificate seal"
  />
) : (
  <svg
    className={`sample-seal${signature ? ' sample-signature-seal' : ''}`}
    viewBox="0 0 140 140"
    role="img"
    aria-label="AKHSPA registration seal"
  >
    <defs>
      <path id="seal-top-arc" d="M 17,72 A 53,53 0 0,1 123,72" />
      <path id="seal-bottom-arc" d="M 123,75 A 53,53 0 0,1 17,75" />
    </defs>
    <circle cx="70" cy="70" r="64" />
    <circle cx="70" cy="70" r="54" />
    <circle cx="70" cy="70" r="34" />
    <text className="seal-ring-text"><textPath href="#seal-top-arc">AKHSPA HEALTH EDUCATIONAL &amp; SOCIAL WELFARE</textPath></text>
    <text className="seal-ring-text"><textPath href="#seal-bottom-arc">SOCIETY &#8226; REGD. NEW DELHI &#8226;</textPath></text>
    <text className="seal-center-small" x="70" y="60">DARPAN ID</text>
    <text className="seal-center" x="70" y="73">DL/2017/0158659</text>
    <text className="seal-center-small" x="70" y="84">REGD. NO. S-63758/2008</text>
    <path d="M70 31l2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
  </svg>
);

const AuthorityStamp = ({ image }) => image ? (
  <img className="sample-authority-stamp uploaded" src={image} alt="Uploaded society authorization stamp" />
) : (
  <svg className="sample-authority-stamp" viewBox="0 0 250 36" role="img" aria-label="Society authorization stamp">
    <text x="125" y="-20">For Akhspa Health Educational &amp;</text>
    <text x="125" y="-10">Social Welfare Society</text>
    <text className="authority-stamp-subline" x="125" y="10">AKHSPA • NEW DELHI</text>
  </svg>
);

const SampleSignature = ({ variant, image }) => image ? (
  <img className={`sample-signature-art ${variant}`} src={image} alt="Uploaded signature" />
) : (
  <svg className={`sample-signature-art ${variant}`} viewBox="0 0 180 54" aria-hidden="true">
    {variant === 'signature-coordinator' ? (
      <path d="M8 38c13-18 19-20 16-5-2 9 6 11 14-8 3-8 8-7 5 3-3 12 8 14 16-2 4-8 9-7 6 1-3 9 1 14 12 6 6-5 9-12 12-15-2 12-1 17 8 11 8-6 12-15 15-20-3 14 0 18 7 12 7-6 12-9 17-8 7 2 11 7 21 1" />
    ) : (
      <path d="M5 39c11-15 20-24 22-19 1 3-7 15-9 21 7-5 14-15 21-23 4-5 8-3 4 3-7 11-11 23-4 22 6-1 13-13 19-22 4-7 9-7 5 1-6 12-2 19 6 16 9-4 13-15 19-24 3-5 8-4 5 3-5 11-6 20 1 18 11-2 21-18 28-27 5-6 10-4 6 4-5 9-7 18-2 21 5 3 12-4 18-10 7-7 12-10 23-7" />
    )}
    <path className="signature-underline" d="M52 47c28-4 62-5 113-2" />
  </svg>
);

const CertificateField = ({ value }) => {
  const displayValue = value || ' ';

  return (
    <span className="certificate-field-slot">
      <span className="certificate-field-measure" aria-hidden="true">{displayValue}</span>
      <span className="certificate-field-rule" aria-hidden="true" />
      <span className="certificate-field-value">{displayValue}</span>
    </span>
  );
};

const DEFAULT_CERTIFICATE = {
  holder: 'Rajesh Kumar Singh',
  parent: 'K. Singh',
  enrollment: '00595',
  course: 'Massage Therapist',
  startDate: '01/01/2024',
  endDate: '30/09/2024',
  issuedDate: '30/09/2024',
  designation: 'Massage & Panchakarma Therapist',
};

const DEFAULT_ASSETS = {
  photo: '/certificate-passport-photo.png',
  coordinator: null,
  president: null,
  portraitStamp: null,
  authorityStamp: null,
};

const Certificate = ({ embedded = false }) => {
  const [certificate, setCertificate] = useState(DEFAULT_CERTIFICATE);
  const [assets, setAssets] = useState(DEFAULT_ASSETS);

  const updateField = (event) => {
    const { name, value } = event.target;
    setCertificate((current) => ({ ...current, [name]: value }));
  };

  const updateImage = (event) => {
    const { name, files } = event.target;
    const file = files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setAssets((current) => ({ ...current, [name]: reader.result }));
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const resetPreview = () => {
    setCertificate(DEFAULT_CERTIFICATE);
    setAssets(DEFAULT_ASSETS);
  };

  const fields = [
    { name: 'holder', label: 'Certificate holder' },
    { name: 'parent', label: 'Parent / guardian' },
    { name: 'enrollment', label: 'Enrollment number' },
    { name: 'course', label: 'Course' },
    { name: 'startDate', label: 'Training start date' },
    { name: 'endDate', label: 'Training end date' },
    { name: 'issuedDate', label: 'Issue date' },
    { name: 'designation', label: 'Designation' },
  ];

  const imageFields = [
    { name: 'photo', label: 'Holder photo' },
    { name: 'coordinator', label: 'Coordinator signature' },
    { name: 'president', label: 'President signature' },
    { name: 'portraitStamp', label: 'Registration seal' },
    { name: 'authorityStamp', label: 'Society authorization mark' },
  ];

  return (
    <div className={`certificate-sample-page${embedded ? ' is-embedded' : ''}`}>
      {!embedded && <PageIntro title="Certificate Preview" subtitle="Edit the details and images to preview the certificate." />}

      <main className="certificate-sample-content">
        {!embedded && <section className="certificate-editor panel" aria-labelledby="certificate-editor-title">
          <div className="certificate-editor-heading">
            <div>
              <h2 id="certificate-editor-title">Certificate details</h2>
              <p>Change any field or image to update the preview.</p>
            </div>
            <button type="button" className="certificate-reset-button" onClick={resetPreview}>
              <FiRotateCcw aria-hidden="true" /> Reset defaults
            </button>
          </div>

          <div className="certificate-editor-grid">
            {fields.map(({ name, label }) => (
              <label className="certificate-editor-field" key={name}>
                <span>{label}</span>
                <input name={name} value={certificate[name]} onChange={updateField} />
              </label>
            ))}
          </div>

          <div className="certificate-image-fields">
            {imageFields.map(({ name, label }) => (
              <label className="certificate-image-field" key={name}>
                <span>{label}</span>
                <input name={name} type="file" accept="image/*" onChange={updateImage} />
                {assets[name] ? (
                  <img src={assets[name]} alt={`${label} preview`} />
                ) : (
                  <span className="certificate-default-image">Default artwork</span>
                )}
              </label>
            ))}
          </div>
        </section>}

        {!embedded && <div className="certificate-sample-toolbar">
          <strong>Live preview</strong>
          <button type="button" className="certificate-print-button" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" />
            Print certificate
          </button>
        </div>}

        <div className="sample-certificate-stack">
          <article className="sample-certificate sample-certificate-front" aria-label="Certificate front">
            <div className="certificate-inner-border">
              <header className="sample-front-header">
                <div className="sample-ids sample-ids-left">
                  <p><strong>Darpan ID:</strong><br />DL/2017/0158659</p>
                  <p><strong>Enrollment No.:</strong> <CertificateField value={certificate.enrollment} /></p>
                  <div className="sample-certificate-qr" aria-label="QR code linking to the certificate page">
                    <QRCodeSVG value="https://akhspa-frontend.vercel.app/certificate" size={140} level="H" />
                  </div>
                </div>

                <div className="sample-brand">
                  <p className="sample-registration">Registration No. S-63758/2008</p>
                  <img className="sample-brand-logo" src="/akhspa-logo.png" alt="AKHSPA logo" />
                  <svg className="sample-wordmark" viewBox="0 0 600 170" role="img" aria-label="AKHSPA">
                    <defs>
                      <path id="akhspa-wordmark-arch" d="M 24 140 Q 300 45 576 140" />
                    </defs>
                    <text>
                      <textPath href="#akhspa-wordmark-arch" startOffset="50%" textAnchor="middle">AKHSPA</textPath>
                    </text>
                  </svg>
                  <p className="sample-centre-name">AYURVEDA RESEARCH TREATMENT AND TRAINING CENTRE</p>
                  <p className="sample-legal-line">Registered under the Provision of Society Registration Act, 1860 by Govt. of NCT of Delhi</p>
                  <p className="sample-address-line">Regd. Office: 53, Bal Mukand Khand, Kalkaji, New Delhi-110019</p>
                  <p className="sample-address-line">E-mail: akhspasociety@gmail.com</p>
                </div>

                <div className="sample-photo-column">
                  <div className="sample-date-line"><strong>Dated:</strong> <CertificateField value={certificate.issuedDate} /></div>
                  <div className="sample-photo-wrap">
                    <img src={assets.photo} alt="Certificate holder" />
                    <SampleSeal image={assets.portraitStamp} />
                  </div>
                </div>
              </header>

              <section className="sample-certificate-body">
                <h2>Certificate</h2>
                <p className="certificate-body-copy">
                  This is to certify that Mr./Ms. <CertificateField value={certificate.holder} />
                  {' '}S/o / D/o / W/o <CertificateField value={certificate.parent} />
                  {' '}has successfully completed <CertificateField value={certificate.course} /> course
                  {' '}from <CertificateField value={certificate.startDate} /> to{' '}
                  <CertificateField value={certificate.endDate} />
                  {' '}He/She is considered to be a capable <CertificateField value={certificate.designation} />.
                  {' '}In testimony, this certificate is awarded under the seal of the educational society.
                </p>
              </section>

              <footer className="sample-front-footer">
                <div className="sample-place"><strong>New Delhi</strong><span>Place:</span></div>
                <div className="sample-signature"><SampleSignature variant="signature-coordinator" image={assets.coordinator} /><i />Co-ordinator</div>
                <div className="sample-signature sample-president-signature">
                  <AuthorityStamp image={assets.authorityStamp} />
                  <SampleSignature variant="signature-president" image={assets.president} />
                  <i />President / Signatory
                </div>
              </footer>
            </div>
          </article>

          <article className="sample-certificate sample-certificate-back" aria-label="Certificate reverse">
            <header className="sample-back-header">
              <strong>S.K. Nathan</strong>
              <span>Regd. No. S-63758/2008<br />Darpan ID: DL/2017/0158659</span>
            </header>
            <div className="sample-back-logo"><img src="/akhspa-logo.png" alt="AKHSPA logo" /></div>
            <div className="sample-back-copy">
              <h2>AKHSPA HEALTH EDUCATIONAL &amp; SOCIAL WELFARE SOCIETY <small>(Regd.)</small></h2>
              <h3>Ayurveda Research Treatment And Training Centre</h3>
              <p>Registered under the Provision of</p>
              <p>Society Registration Act, 1860 by Govt. of NCT of Delhi</p>
            </div>
            <address className="sample-back-contact">
              <p>Regd. Off.: 53, Bal Mukand Khand, Giri Nagar, Kalkaji, New Delhi-19</p>
              <p>Mobile: +91 9958115480 <span>E-mail: akhspasociety@gmail.com</span></p>
            </address>
          </article>
        </div>
      </main>
    </div>
  );
};

export default Certificate;
