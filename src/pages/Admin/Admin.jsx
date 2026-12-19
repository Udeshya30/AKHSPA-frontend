import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUsers, FiBook, FiClock, FiCheck, FiX, FiArrowUpRight, FiLogOut, FiExternalLink } from 'react-icons/fi';
import Button from '../../components/Button/Button';
import './Admin.scss';

const Admin = () => {
  const [currentTab, setCurrentTab] = useState('Dashboard');
  const [studentPage, setStudentPage] = useState(1);
  const [coursePage, setCoursePage] = useState(1);
  const [certPage, setCertPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null); // 'edit', 'view'
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemType, setItemType] = useState(null); // 'student', 'course', 'certificate'
  
  const ITEMS_PER_PAGE = 5;

  const adminData = useState({
    students: [
      { id: 1, name: 'Rajesh Kumar Singh', enrollment: 'AKHSPA-ENR-2026-001', course: 1, status: 'Completed', startDate: '15-01-2024', endDate: '15-03-2024' },
      { id: 2, name: 'Priya Sharma', enrollment: 'AKHSPA-ENR-2026-002', course: 2, status: 'Enrolled', startDate: '10-02-2024', endDate: '10-04-2024' },
      { id: 3, name: 'Amit Patel', enrollment: 'AKHSPA-ENR-2026-003', course: 1, status: 'Pending', startDate: '05-03-2024', endDate: '05-05-2024' },
      { id: 4, name: 'Deepa Verma', enrollment: 'AKHSPA-ENR-2026-004', course: 2, status: 'Completed', startDate: '20-01-2024', endDate: '20-03-2024' },
      { id: 5, name: 'Rohit Desai', enrollment: 'AKHSPA-ENR-2026-005', course: 3, status: 'Enrolled', startDate: '15-02-2024', endDate: '15-04-2024' },
      { id: 6, name: 'Neha Gupta', enrollment: 'AKHSPA-ENR-2026-006', course: 1, status: 'Enrolled', startDate: '25-02-2024', endDate: '25-04-2024' },
    ],
    courses: [
      { id: 1, name: 'Ayurvedic Wellness & Health Consultation', duration: '10 Weeks', designation: 'Health Consultant', status: 'Active' },
      { id: 2, name: 'Herbal Medicine Preparation & Application', duration: '8 Weeks', designation: 'Herbalist Specialist', status: 'Active' },
      { id: 3, name: 'Yoga & Wellness Integration', duration: '6 Weeks', designation: 'Wellness Instructor', status: 'Paused' },
      { id: 4, name: 'Digestive System Ayurveda', duration: '12 Weeks', designation: 'Specialist', status: 'Active' },
    ],
    certificates: [
      { id: 'AKHSPA-2026-0001', name: 'Rajesh Kumar Singh', course: 'Ayurvedic Wellness', issuedDate: '20-03-2024', status: 'Valid' },
      { id: 'AKHSPA-2026-0002', name: 'Priya Sharma', course: 'Herbal Medicine', issuedDate: '25-03-2024', status: 'Valid' },
      { id: 'AKHSPA-2026-0003', name: 'Deepa Verma', course: 'Ayurvedic Wellness', issuedDate: '22-03-2024', status: 'Valid' },
      { id: 'AKHSPA-2026-0004', name: 'Amit Patel', course: 'Herbal Medicine', issuedDate: '28-03-2024', status: 'Valid' },
      { id: 'AKHSPA-2026-0005', name: 'Rohit Desai', course: 'Yoga & Wellness', issuedDate: '15-03-2024', status: 'Valid' },
    ]
  })[0];

  const openModal = (type, item, itemTypeParam) => {
    setModalType(type);
    setSelectedItem(item);
    setItemType(itemTypeParam);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedItem(null);
    setModalType(null);
    setItemType(null);
  };

  const getPaginatedData = (data, page) => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    return data.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  };

  const getTotalPages = (data) => Math.ceil(data.length / ITEMS_PER_PAGE);

  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('adminUsername');
    navigate('/');
  };

  const handleTabChange = (tab) => {
    setCurrentTab(tab);
    setStudentPage(1);
    setCoursePage(1);
    setCertPage(1);
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon"><FiUsers /></div>
          <div className="metric-info">
            <div className="metric-label">Total Students</div>
            <div className="metric-value">{adminData.students.length}</div>
            <div className="metric-trend">+2 this month</div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><FiBook /></div>
          <div className="metric-info">
            <div className="metric-label">Active Courses</div>
            <div className="metric-value">{adminData.courses.filter(c => c.status === 'Active').length}</div>
            <div className="metric-trend">All running smoothly</div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><FiClock /></div>
          <div className="metric-info">
            <div className="metric-label">Pending Approvals</div>
            <div className="metric-value">{adminData.students.filter(s => s.status === 'Pending').length}</div>
            <div className="metric-trend">Review needed</div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><FiCheck /></div>
          <div className="metric-info">
            <div className="metric-label">Valid Certificates</div>
            <div className="metric-value">{adminData.certificates.filter(c => c.status === 'Valid').length}</div>
            <div className="metric-trend">Issued & verified</div>
          </div>
        </div>
      </div>

      <div className="dashboard-split">
        <div className="recent-students panel">
          <div className="section-header">
            <div>
              <h3>Recent Students</h3>
              <p>Latest enrollments and updates</p>
            </div>
            <Button size="small" variant="secondary">View All</Button>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {adminData.students.slice(-3).reverse().map(student => (
                <tr key={student.id}>
                  <td><strong>{student.name}</strong></td>
                  <td>{adminData.courses.find(c => c.id === student.course)?.name}</td>
                  <td><span className={`status-tag ${student.status.toLowerCase()}`}>{student.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="quick-actions panel">
          <div>
            <h3>Quick Actions</h3>
            <p>Common tasks</p>
          </div>
          <div className="action-buttons">
            <Button fullWidth variant="primary" onClick={() => handleTabChange('Students')}>Register Student</Button>
            <Button fullWidth variant="secondary">Add Course</Button>
            <Button fullWidth variant="secondary" onClick={() => handleTabChange('Certificates')}>Issue Certificate</Button>
            <Button fullWidth variant="secondary" onClick={() => handleTabChange('Courses')}>Manage Courses</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudents = () => {
    const paginatedStudents = getPaginatedData(adminData.students, studentPage);
    const totalPages = getTotalPages(adminData.students);

    return (
      <div className="admin-content">
        <div className="table-wrapper panel">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Enrollment</th>
                <th>Programme</th>
                <th>Training Dates</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedStudents.map(student => (
                <tr key={student.id}>
                  <td><strong>{student.name}</strong></td>
                  <td><code className="enrollment-id">{student.enrollment}</code></td>
                  <td>{adminData.courses.find(c => c.id === student.course)?.name}</td>
                  <td>{student.startDate} – {student.endDate}</td>
                  <td><span className={`status-tag ${student.status.toLowerCase()}`}>{student.status}</span></td>
                  <td>
                    <div className="action-cell">
                      <Button size="small" variant="secondary" onClick={() => openModal('edit', student, 'student')}>Edit</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-pagination">
            <div className="pagination-info">
              Showing {((studentPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(studentPage * ITEMS_PER_PAGE, adminData.students.length)} of {adminData.students.length}
            </div>
            <div className="pagination-controls">
              <Button 
                size="small" 
                variant="secondary" 
                disabled={studentPage === 1}
                onClick={() => setStudentPage(studentPage - 1)}
              >
                ← Previous
              </Button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`page-btn ${studentPage === page ? 'active' : ''}`}
                    onClick={() => setStudentPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button 
                size="small" 
                variant="secondary" 
                disabled={studentPage === totalPages}
                onClick={() => setStudentPage(studentPage + 1)}
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCourses = () => {
    const paginatedCourses = getPaginatedData(adminData.courses, coursePage);
    const totalPages = getTotalPages(adminData.courses);

    return (
      <div className="admin-content">
        <div className="table-wrapper panel">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Programme Name</th>
                <th>Duration</th>
                <th>Designation</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCourses.map(course => (
                <tr key={course.id}>
                  <td><strong>{course.name}</strong></td>
                  <td>{course.duration}</td>
                  <td>{course.designation}</td>
                  <td><span className={`status-tag ${course.status.toLowerCase()}`}>{course.status}</span></td>
                  <td>
                    <div className="action-cell">
                      <Button size="small" variant="secondary" onClick={() => openModal('edit', course, 'course')}>Edit</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-pagination">
            <div className="pagination-info">
              Showing {((coursePage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(coursePage * ITEMS_PER_PAGE, adminData.courses.length)} of {adminData.courses.length}
            </div>
            <div className="pagination-controls">
              <Button 
                size="small" 
                variant="secondary" 
                disabled={coursePage === 1}
                onClick={() => setCoursePage(coursePage - 1)}
              >
                ← Previous
              </Button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`page-btn ${coursePage === page ? 'active' : ''}`}
                    onClick={() => setCoursePage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button 
                size="small" 
                variant="secondary" 
                disabled={coursePage === totalPages}
                onClick={() => setCoursePage(coursePage + 1)}
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderApprovals = () => (
    <div className="admin-content">
      <div className="table-wrapper panel">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Enrollment</th>
              <th>Course</th>
              <th>Training End</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {adminData.students.filter(s => s.status === 'Pending').map(student => (
              <tr key={student.id}>
                <td><strong>{student.name}</strong></td>
                <td><code className="enrollment-id">{student.enrollment}</code></td>
                <td>{adminData.courses.find(c => c.id === student.course)?.name}</td>
                <td>{student.endDate}</td>
                <td>
                  <div className="action-cell">
                    <Button size="small" variant="primary">Approve</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCertificates = () => {
    const paginatedCerts = getPaginatedData(adminData.certificates, certPage);
    const totalPages = getTotalPages(adminData.certificates);

    return (
      <div className="admin-content">
        <div className="table-wrapper panel">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Certificate ID</th>
                <th>Student Name</th>
                <th>Course</th>
                <th>Issued Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCerts.map(cert => (
                <tr key={cert.id}>
                  <td><code className="cert-id">{cert.id}</code></td>
                  <td><strong>{cert.name}</strong></td>
                  <td>{cert.course}</td>
                  <td>{cert.issuedDate}</td>
                  <td><span className={`status-tag ${cert.status.toLowerCase()}`}>{cert.status}</span></td>
                  <td>
                    <div className="action-cell">
                      <Button size="small" variant="secondary" onClick={() => openModal('view', cert, 'certificate')}>View</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="table-pagination">
            <div className="pagination-info">
              Showing {((certPage - 1) * ITEMS_PER_PAGE) + 1} to {Math.min(certPage * ITEMS_PER_PAGE, adminData.certificates.length)} of {adminData.certificates.length}
            </div>
            <div className="pagination-controls">
              <Button 
                size="small" 
                variant="secondary" 
                disabled={certPage === 1}
                onClick={() => setCertPage(certPage - 1)}
              >
                ← Previous
              </Button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    className={`page-btn ${certPage === page ? 'active' : ''}`}
                    onClick={() => setCertPage(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <Button 
                size="small" 
                variant="secondary" 
                disabled={certPage === totalPages}
                onClick={() => setCertPage(certPage + 1)}
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSettings = () => (
    <div className="admin-content">
      <div className="settings-panel panel">
        <form>
          <div className="form-grid">
            <div className="form-group">
              <label>Organization Phone</label>
              <input type="tel" value="+91 95XX-XXXX-50" />
            </div>
            <div className="form-group">
              <label>Organization Email</label>
              <input type="email" value="contact@akhspa.org" />
            </div>
            <div className="form-group form-full">
              <label>Certificate Issue Location</label>
              <input type="text" value="New Delhi" />
            </div>
          </div>
          <Button type="submit" variant="primary">Save Settings</Button>
        </form>
        <div className="settings-info notice">
          <strong>Note:</strong> Logo and signatures are part of the certificate template and can be updated through the backend system.
        </div>
      </div>
    </div>
  );

  const renderModal = () => {
    if (!modalOpen || !selectedItem) return null;

    return (
      <div className="modal-overlay" onClick={closeModal}>
        <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{modalType === 'edit' ? 'Edit' : 'View'} {itemType}</h2>
            <button className="modal-close" onClick={closeModal}><FiX /></button>
          </div>

          <div className="modal-body">
            {itemType === 'student' && (
              <form className="modal-form">
                <div className="form-group">
                  <label>Student Name</label>
                  <input type="text" defaultValue={selectedItem.name} />
                </div>
                <div className="form-group">
                  <label>Enrollment ID</label>
                  <input type="text" defaultValue={selectedItem.enrollment} disabled />
                </div>
                <div className="form-group">
                  <label>Programme</label>
                  <select defaultValue={selectedItem.course}>
                    {adminData.courses.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select defaultValue={selectedItem.status}>
                    <option>Pending</option>
                    <option>Enrolled</option>
                    <option>Completed</option>
                  </select>
                </div>
              </form>
            )}

            {itemType === 'course' && (
              <form className="modal-form">
                <div className="form-group">
                  <label>Programme Name</label>
                  <input type="text" defaultValue={selectedItem.name} />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input type="text" defaultValue={selectedItem.duration} />
                </div>
                <div className="form-group">
                  <label>Designation</label>
                  <input type="text" defaultValue={selectedItem.designation} />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select defaultValue={selectedItem.status}>
                    <option>Active</option>
                    <option>Paused</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </form>
            )}

            {itemType === 'certificate' && (
              <div className="certificate-view">
                <div className="cert-info-row">
                  <label>Certificate ID:</label>
                  <code>{selectedItem.id}</code>
                </div>
                <div className="cert-info-row">
                  <label>Student Name:</label>
                  <strong>{selectedItem.name}</strong>
                </div>
                <div className="cert-info-row">
                  <label>Course:</label>
                  <span>{selectedItem.course}</span>
                </div>
                <div className="cert-info-row">
                  <label>Issued Date:</label>
                  <span>{selectedItem.issuedDate}</span>
                </div>
                <div className="cert-info-row">
                  <label>Status:</label>
                  <span className={`status-tag ${selectedItem.status.toLowerCase()}`}>{selectedItem.status}</span>
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            {modalType === 'edit' && (
              <>
                <Button variant="secondary" onClick={closeModal}>Cancel</Button>
                <Button variant="primary" onClick={closeModal}>Save Changes</Button>
              </>
            )}
            {modalType === 'view' && (
              <>
                <Button variant="primary" onClick={closeModal}>Close</Button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="admin-page">
      {renderModal()}
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="sidebar-header">
            <div className="sidebar-logo">AKHSPA</div>
            <div className="sidebar-subtitle">Administration</div>
          </div>

          <nav className="admin-tabs">
            {['Dashboard', 'Students', 'Courses', 'Approvals', 'Certificates', 'Settings'].map(tab => (
              <button
                key={tab}
                className={`tab-button ${currentTab === tab ? 'active' : ''}`}
                onClick={() => handleTabChange(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>

          <button className="logout-button" onClick={handleLogout}>
            <FiLogOut /> Sign Out
          </button>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          <div className="admin-header">
            <div>
              <h1>{currentTab}</h1>
              <p className="dashboard-subtitle">
                {currentTab === 'Dashboard' && 'Monitor your academy operations at a glance'}
                {currentTab === 'Students' && 'Manage and track student enrollment'}
                {currentTab === 'Courses' && 'Manage available courses and programs'}
                {currentTab === 'Approvals' && 'Review completed training awaiting certification'}
                {currentTab === 'Certificates' && 'View and manage all issued certificates'}
                {currentTab === 'Settings' && 'Manage organization information'}
              </p>
            </div>
            {currentTab !== 'Dashboard' && (
              <Button variant="secondary" onClick={() => navigate('/')}>
                <FiExternalLink /> View Public Website
              </Button>
            )}
          </div>

          <div className="admin-wrapper">
            {currentTab === 'Dashboard' && renderDashboard()}
            {currentTab === 'Students' && renderStudents()}
            {currentTab === 'Courses' && renderCourses()}
            {currentTab === 'Approvals' && renderApprovals()}
            {currentTab === 'Certificates' && renderCertificates()}
            {currentTab === 'Settings' && renderSettings()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
