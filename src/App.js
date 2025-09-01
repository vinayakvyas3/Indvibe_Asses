

import React, { useState, useEffect } from 'react';

// The main application component
const App = () => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [view, setView] = useState('login'); // 'login', 'register', 'forgot'
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Use a user token for local authentication to check if a user is logged in on refresh.
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Simulates a mock API call to send a password reset link
  const mockSendPasswordReset = async (userEmail) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.find(u => u.email === userEmail);
        if (userExists) {
          // success
          resolve({ success: true, message: "Password reset link sent successfully." });
        } else {
          // failure if user does not exist
          reject(new Error("No user found with that email address."));
        }
      }, 1500); // network delay
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    
    setLoading(true);
    setMessage('');
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find(u => u.email === email);

    if (userExists) {
      setMessage("User with this email already exists.");
      setLoading(false);
      return;
    }

    const newUser = { email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setMessage("Registration successful!");
    setLoading(false);
    setView('login');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      setMessage("Login successful!");
    } else {
      setMessage("Invalid email or password.");
    }

    setLoading(false);
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      await mockSendPasswordReset(email);
      setMessage("Password reset link has been sent to your email.");
      setShowModal(true);
    } catch (error) {
      setMessage(`Failed to send reset email: ${error.message}`);
      setShowModal(true);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    setLoading(true);
    setUser(null);
    localStorage.removeItem('currentUser');
    setMessage("Logged out successfully.");
    setLoading(false);
  };

  const renderForm = () => {
    switch (view) {
      case 'register':
        return (
          <form onSubmit={handleRegister} className="form">
            <h2 className="form-title">Register</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-input"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="form-input"
            />
            <button
              type="submit"
              disabled={loading}
              className="form-button primary-button"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
            <p className="form-link-text">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setView('login');
                  setMessage('');
                }}
                className="form-link"
              >
                Log In
              </button>
            </p>
          </form>
        );
      case 'forgot':
        return (
          <form onSubmit={handleForgotPassword} className="form">
            <h2 className="form-title">Forgot Password</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
            />
            <button
              type="submit"
              disabled={loading}
              className="form-button primary-button"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            <p className="form-link-text">
              <button
                type="button"
                onClick={() => {
                  setView('login');
                  setMessage('');
                }}
                className="form-link"
              >
                Back to Login
              </button>
            </p>
          </form>
        );
      default: // 'login'
        return (
          <form onSubmit={handleLogin} className="form">
            <h2 className="form-title">Log In</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-input"
            />
            <button
              type="submit"
              disabled={loading}
              className="form-button primary-button"
            >
              {loading ? 'Logging In...' : 'Log In'}
            </button>
            <p className="form-link-text">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setView('register');
                  setMessage('');
                }}
                className="form-link"
              >
                Register here
              </button>
            </p>
            <p className="form-link-text">
              <button
                type="button"
                onClick={() => {
                  setView('forgot');
                  setMessage('');
                }}
                className="form-link"
              >
                Forgot Password?
              </button>
            </p>
          </form>
        );
    }
  };

  return (
    <div className="app-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
          margin: 0;
          padding: 0;
        }

        .app-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(to bottom right, #e0f2fe, #bfdbfe);
          padding: 2rem;
        }

        .auth-card {
          background-color: white;
          padding: 2.5rem;
          border-radius: 2rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 28rem;
          border-top: 5px solid #3b82f6;
          border-bottom: 5px solid #3b82f6;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .logo-icon {
          width: 5rem;
          height: 5rem;
          color: #2563eb;
          margin-bottom: 1.5rem;
        }

        .welcome-message {
          text-align: center;
        }

        .welcome-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: #1f2937;
          margin-bottom: 0.5rem;
        }

        .welcome-subtitle {
          color: #4b5563;
          font-size: 1.125rem;
        }
        
        .user-email {
          color: #2563eb;
          font-weight: 600;
          word-break: break-all;
          margin-bottom: 1.5rem;
        }

        .logout-button {
          width: 100%;
          background-color: #ef4444;
          color: white;
          padding: 0.75rem;
          border-radius: 0.75rem;
          font-weight: 600;
          transition: background-color 0.2s ease-in-out;
          border: none;
          cursor: pointer;
        }
        
        .logout-button:hover {
          background-color: #dc2626;
        }

        .logout-button:disabled {
          background-color: #fca5a5;
          cursor: not-allowed;
        }

        .form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-title {
          font-size: 2.25rem;
          font-weight: 700;
          color: #1f2937;
          text-align: center;
        }

        .form-input {
          width: 100%;
          padding: 0.75rem 1.25rem;
          border: 1px solid #d1d5db;
          border-radius: 0.75rem;
          font-size: 1rem;
          transition: all 0.3s ease-in-out;
        }

        .form-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
        }

        .form-button {
          width: 100%;
          padding: 0.75rem;
          border-radius: 0.75rem;
          font-weight: 600;
          transition: background-color 0.2s ease-in-out;
          border: none;
          cursor: pointer;
        }

        .primary-button {
          background-color: #2563eb;
          color: white;
        }

        .primary-button:hover {
          background-color: #1d4ed8;
        }
        
        .primary-button:disabled {
          background-color: #60a5fa;
          cursor: not-allowed;
        }

        .form-link-text {
          text-align: center;
          font-size: 0.875rem;
          color: #4b5563;
        }

        .form-link {
          color: #2563eb;
          font-weight: 600;
          text-decoration: none;
          transition: text-decoration-color 0.2s ease-in-out;
          border: none;
          background: none;
          cursor: pointer;
          padding: 0;
        }
        
        .form-link:hover {
          text-decoration: underline;
        }

        .form-message {
          margin-top: 1.5rem;
          padding: 1rem;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          background-color: #e5e7eb;
          color: #374151;
          text-align: center;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal {
          background-color: white;
          padding: 2rem;
          border-radius: 1.5rem;
          text-align: center;
          max-width: 90%;
          width: 400px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }
      `}</style>
      <div className="auth-card">
        <svg className="logo-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9 9c0-3.31 2.69-6 6-6h6c3.31 0 6 2.69 6 6v2H3v-2z"></path>
        </svg>
        {user ? (
          <div className="welcome-message">
            <h1 className="welcome-title">Welcome!</h1>
            <p className="welcome-subtitle">You are logged in as:</p>
            <p className="user-email">{user.email}</p>
            <button
              onClick={handleLogout}
              className="logout-button"
              disabled={loading}
            >
              {loading ? 'Logging Out...' : 'Log Out'}
            </button>
          </div>
        ) : (
          <>
            {renderForm()}
            {message && !showModal && (
              <div className="form-message">
                {message}
              </div>
            )}
          </>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>{message}</p>
            <p style={{ fontSize: '1rem', color: '#4b5563', marginBottom: '1.5rem' }}>Please check your inbox for further instructions.</p>
            <button
              onClick={() => {
                setShowModal(false);
                setMessage('');
                setView('login');
              }}
              className="form-button primary-button"
              style={{ padding: '0.75rem 1.5rem' }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
