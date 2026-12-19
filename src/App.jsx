import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import Footer from './components/Footer/Footer';

// Pages
import Home from './pages/Home/Home';
import Programs from './pages/Programs/Programs';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import VerifyCertificate from './pages/VerifyCertificate/VerifyCertificate';
import Certificate from './pages/Certificate/Certificate';
import Login from './pages/Login/Login';
import Admin from './pages/Admin/Admin';
import NotFound from './pages/NotFound/NotFound';

// Styles
import './styles/index.scss';

function AppContent() {
  const location = useLocation();
  const hideNavbar = ['/login', '/admin'].includes(location.pathname);

  return (
    <div className="app-container">
      {!hideNavbar && <Navigation />}

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/verify" element={<VerifyCertificate />} />
          <Route path="/certificate" element={<Certificate />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/app" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!hideNavbar && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
