import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { communityURL } from '../Config/config';
import { useNavigate } from 'react-router-dom';
import AnimatedBackground from '../Components/AnimatedBackground';
import './Profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', bio: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      navigate('/sign-kit/login');
      return;
    }
    fetchUserData(currentUser._id);
  }, [navigate]);

  const fetchUserData = async (userId) => {
    try {
      const response = await axios.get(`${communityURL}/users`);
      const userData = response.data.find(u => u._id === userId);
      setUser(userData);
      setFormData({ name: userData.name, email: userData.email, bio: userData.bio || '' });
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({ name: user.name, email: user.email, bio: user.bio || '' });
  };

  const handleSave = async () => {
    try {
      await axios.patch(`${communityURL}/users/${user._id}`, formData);
      const updatedUser = { ...user, ...formData };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="profile-container" style={{ marginTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
      <AnimatedBackground />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card profile-card" style={{
              backgroundColor: 'var(--bg-secondary)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--border-color)',
              borderRadius: '15px'
            }}>
              <div className="card-body p-4">
                <div className="text-center mb-4">
                  <div className="profile-avatar mx-auto mb-3" style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                    color: 'white',
                    fontWeight: 'bold',
                    border: '3px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="d-flex align-items-center justify-content-center">
                    <i className={`fa fa-circle me-2 ${user.status === 'online' ? 'text-success' : 'text-secondary'}`}
                      style={{ fontSize: '10px' }}></i>
                    <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
                      {user.status}
                    </span>
                  </div>
                </div>

                <div className="profile-details">
                  {!isEditing ? (
                    <>
                      <div className="detail-item mb-3">
                        <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Name</label>
                        <h5 style={{ color: 'var(--text-primary)' }}>{user.name}</h5>
                      </div>

                      <div className="detail-item mb-3">
                        <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email</label>
                        <h5 style={{ color: 'var(--text-primary)' }}>{user.email}</h5>
                      </div>

                      <div className="detail-item mb-3">
                        <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Bio</label>
                        <p style={{ color: 'var(--text-primary)' }}>{user.bio || 'No bio added yet'}</p>
                      </div>

                      <div className="row mt-4">
                        <div className="col-6">
                          <div className="stat-card p-3 text-center" style={{
                            backgroundColor: 'var(--bg-primary)',
                            borderRadius: '10px',
                            border: '1px solid var(--border-color)'
                          }}>
                            <h3 style={{ color: 'var(--text-primary)' }}>{user.friends?.length || 0}</h3>
                            <small style={{ color: 'var(--text-secondary)' }}>Friends</small>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="stat-card p-3 text-center" style={{
                            backgroundColor: 'var(--bg-primary)',
                            borderRadius: '10px',
                            border: '1px solid var(--border-color)'
                          }}>
                            <h3 style={{ color: 'var(--text-primary)' }}>{user.receivedRequests?.length || 0}</h3>
                            <small style={{ color: 'var(--text-secondary)' }}>Requests</small>
                          </div>
                        </div>
                      </div>

                      <div className="detail-item mt-4">
                        <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Member Since</label>
                        <p style={{ color: 'var(--text-primary)' }}>{new Date(user.createdAt).toLocaleDateString()}</p>
                      </div>

                      <div className="text-center mt-4">
                        <button className="btn btn-primary me-2" onClick={handleEdit}>
                          <i className="fa fa-edit me-2"></i>Edit Profile
                        </button>
                        <button className="btn btn-outline-secondary" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }} onClick={() => navigate('/sign-kit/community')}>
                          <i className="fa fa-arrow-left me-2"></i>Back to Community
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mb-3">
                        <label style={{ color: 'var(--text-secondary)' }}>Name</label>
                        <input
                          type="text"
                          className="form-control"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          style={{
                            backgroundColor: 'var(--bg-primary)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)'
                          }}
                        />
                      </div>

                      <div className="mb-3">
                        <label style={{ color: 'var(--text-secondary)' }}>Email</label>
                        <input
                          type="email"
                          className="form-control"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          style={{
                            backgroundColor: 'var(--bg-primary)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)'
                          }}
                        />
                      </div>

                      <div className="mb-3">
                        <label style={{ color: 'var(--text-secondary)' }}>Bio</label>
                        <textarea
                          className="form-control"
                          rows="3"
                          value={formData.bio}
                          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                          style={{
                            backgroundColor: 'var(--bg-primary)',
                            border: '1px solid var(--border-color)',
                            color: 'var(--text-primary)'
                          }}
                        />
                      </div>

                      <div className="text-center mt-4">
                        <button className="btn btn-success me-2" onClick={handleSave}>
                          <i className="fa fa-check me-2"></i>Save
                        </button>
                        <button className="btn btn-outline-secondary" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }} onClick={handleCancel}>
                          <i className="fa fa-times me-2"></i>Cancel
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
