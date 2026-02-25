import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { communityURL } from '../Config/config';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      navigate('/sign-kit/home');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        const response = await axios.get(`${communityURL}/users`);
        const user = response.data.find(u => u.email === formData.email);

        if (user) {
          await axios.patch(`${communityURL}/users/${user._id}/status`, { status: 'online' });
          localStorage.setItem('currentUser', JSON.stringify(user));
          window.dispatchEvent(new Event('userLogin'));
          navigate('/sign-kit/convert');
        } else {
          setError('User not found. Please sign up first.');
        }
      } else {
        const response = await axios.post(`${communityURL}/users`, {
          name: formData.name,
          email: formData.email,
          bio: formData.bio || 'Sign language learner'
        });
        localStorage.setItem('currentUser', JSON.stringify(response.data));
        window.dispatchEvent(new Event('userLogin'));
        navigate('/sign-kit/convert');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <div className="container-fluid d-flex align-items-center justify-content-center"
      style={{ minHeight: '100vh', padding: '15px' }}>
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-5 col-xl-4">
          <div className="card shadow-lg"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(15px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '15px'
            }}>
            <div className="card-body p-3 p-md-4">
              <h2 className="text-center mb-3 mb-md-4"
                style={{ color: 'var(--text-primary)', fontSize: 'clamp(1.5rem, 4vw, 2rem)' }}>
                {isLogin ? 'Login' : 'Sign Up'}
              </h2>

              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <div className="mb-3">
                    <label className="form-label"
                      style={{ color: 'var(--text-primary)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                      Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      style={{ padding: 'clamp(8px, 1.5vw, 12px)', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)' }}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label"
                    style={{ color: 'var(--text-primary)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    style={{ padding: 'clamp(8px, 1.5vw, 12px)', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)' }}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                {!isLogin && (
                  <div className="mb-3">
                    <label className="form-label"
                      style={{ color: 'var(--text-primary)', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                      Bio (Optional)
                    </label>
                    <textarea
                      className="form-control"
                      style={{ padding: 'clamp(8px, 1.5vw, 12px)', fontSize: 'clamp(0.85rem, 1.8vw, 1rem)' }}
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      rows="2"
                    />
                  </div>
                )}

                <button type="submit" className="btn btn-light w-100 mb-3"
                  style={{
                    fontWeight: 'bold',
                    color: '#667eea',
                    padding: 'clamp(10px, 2vw, 12px)',
                    fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'
                  }}>
                  {isLogin ? 'Login' : 'Sign Up'}
                </button>
              </form>

              <div className="text-center mb-3">
                <button
                  className="btn btn-link"
                  onClick={() => setIsLogin(!isLogin)}
                  style={{
                    color: 'var(--text-secondary)',
                    textDecoration: 'underline',
                    fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)'
                  }}
                >
                  {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
                </button>
              </div>

              <div className="text-center">
                <div className="mb-2">
                  <i className="fa fa-sign-language"
                    style={{
                      fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                      color: 'var(--text-primary)',
                      opacity: '0.7'
                    }}></i>
                </div>
                <h6 style={{
                  color: 'var(--text-primary)',
                  opacity: '0.8',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  margin: '0'
                }}>American Sign Language</h6>
                <small style={{
                  color: 'var(--text-secondary)',
                  opacity: '0.6',
                  fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)'
                }}>Connect • Learn • Communicate</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
