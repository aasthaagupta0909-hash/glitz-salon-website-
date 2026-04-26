import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

const Auth = ({ setIsAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(false); // Default to register for new users
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful registration or login
    setIsAuthenticated(true);
    navigate('/');
  };

  return (
    <div className="auth-page-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: 'var(--color-bg-primary)' }}>
      <header className="page-header" style={{ padding: '2rem 0', backgroundColor: 'transparent' }}>
        <div className="container">
          <h1 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome to GLITZ SALON & ACADEMY</h1>
          <p className="page-subtitle">
            {isLogin ? 'Log in to manage your appointments and preferences.' : 'Register now to explore and book our premium salon experiences.'}
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: '0', paddingBottom: '4rem' }}>
        <div className="container">
          <div className="form-container">
            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" className="form-control" placeholder="Enter your full name" required />
                </div>
              )}
              
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" className="form-control" placeholder="Enter your phone number" required />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" className="form-control" placeholder="Enter your email" required />
                </div>
              )}

              <div className="form-group">
                <label>Password</label>
                <input type="password" className="form-control" placeholder="Enter your password" required />
              </div>

              <button type="submit" className="btn btn-primary form-submit">
                {isLogin ? 'Log In' : 'Register & Enter'}
              </button>

              <div className="auth-switch">
                {isLogin ? (
                  <p>Don't have an account? <span onClick={() => setIsLogin(false)}>Sign Up</span></p>
                ) : (
                  <p>Already have an account? <span onClick={() => setIsLogin(true)}>Log In</span></p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Auth;
