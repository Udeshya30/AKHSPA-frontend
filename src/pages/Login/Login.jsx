import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import './Login.scss';

const Login = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate login with delay
    setTimeout(() => {
      if (username === 'admin' && password === 'demo123') {
        // Store auth in localStorage
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('adminUsername', username);
        navigate('/admin');
      } else {
        setError('Invalid username or password. Use admin / demo123 for demo access.');
        setPassword('');
      }
      setIsLoading(false);
    }, 800);
  };

  const handleDemoAccess = () => {
    localStorage.setItem('isAdmin', 'true');
    localStorage.setItem('adminUsername', 'admin');
    navigate('/admin');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-box panel">
          <div className="login-header">
            <div className="logo-placeholder">
              <img src="/akhspa-logo.png" alt="AKHSPA Logo" className="login-logo" />
            </div>
            <h2>Administrator Access</h2>
            <p>Manage students, courses, and certificates</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="off"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
              />
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <Button 
              variant="primary"
              type="submit"
              fullWidth
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>
        </div>

        <div className="login-footer">
          <p>
            Authorized users only. This system is for AKHSPA administrators. 
            <br />
            For public certificate verification, <a href="/verify">click here</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
