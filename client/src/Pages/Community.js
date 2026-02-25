import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { communityURL } from '../Config/config';
import UserCard from '../Components/Community/UserCard';
import ChatBox from '../Components/Community/ChatBox';
import AnimatedBackground from '../Components/AnimatedBackground';
import io from 'socket.io-client';
import { useNavigate } from 'react-router-dom';
import './Community.css';

const socket = io('http://localhost:5000');

function Community() {
  const [users, setUsers] = useState([]);
  const [friends, setFriends] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('friends');
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      navigate('/sign-kit/login');
      return;
    }
    setCurrentUser(user);
    fetchUsers();
    socket.emit('join', user._id);

    const handleReceiveMessage = (message) => {
      if (message.senderId === user._id) return;
      setMessages(prev => {
        if (prev.find(m => m._id === message._id)) return prev;
        return [...prev, message];
      });
    };

    socket.on('receiveMessage', handleReceiveMessage);

    return () => socket.off('receiveMessage', handleReceiveMessage);
  }, [navigate]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${communityURL}/users`);
      const user = JSON.parse(localStorage.getItem('currentUser'));
      const allUsers = response.data.filter(u => u._id !== user._id);

      const usersWithStatus = allUsers.map(u => {
        if (user.friends?.includes(u._id)) return { ...u, connectionStatus: 'friends' };
        if (user.sentRequests?.includes(u._id)) return { ...u, connectionStatus: 'waiting' };
        if (user.receivedRequests?.includes(u._id)) return { ...u, connectionStatus: 'received' };
        return { ...u, connectionStatus: 'none' };
      });

      setUsers(usersWithStatus);
      setFriends(usersWithStatus.filter(u => u.connectionStatus === 'friends'));
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleUserClick = async (user) => {
    if (user.connectionStatus !== 'friends') return;
    setSelectedUser(user);
    setMessages([]);
    try {
      const response = await axios.get(`${communityURL}/messages/${currentUser._id}/${user._id}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
      setMessages([]);
    }
  };

  const handleConnect = async (userId) => {
    try {
      await axios.post(`${communityURL}/users/${currentUser._id}/connect`, { targetUserId: userId });
      const updatedUser = await axios.get(`${communityURL}/users`);
      const updated = updatedUser.data.find(u => u._id === currentUser._id);
      localStorage.setItem('currentUser', JSON.stringify(updated));
      setCurrentUser(updated);
      fetchUsers();
    } catch (error) {
      console.error('Error sending request:', error);
    }
  };

  const handleCancel = async (userId) => {
    try {
      await axios.delete(`${communityURL}/users/${currentUser._id}/cancel/${userId}`);
      const updatedUser = await axios.get(`${communityURL}/users`);
      const updated = updatedUser.data.find(u => u._id === currentUser._id);
      localStorage.setItem('currentUser', JSON.stringify(updated));
      setCurrentUser(updated);
      fetchUsers();
    } catch (error) {
      console.error('Error cancelling request:', error);
    }
  };

  const handleSendMessage = async (message) => {
    try {
      const response = await axios.post(`${communityURL}/messages`, message);
      setMessages(prev => [...prev, response.data]);
      socket.emit('sendMessage', response.data);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.patch(`${communityURL}/users/${currentUser._id}/status`, { status: 'offline' });
      localStorage.removeItem('currentUser');
      navigate('/sign-kit/home');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <div className="community-container" style={{ marginTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
      <AnimatedBackground />

      {/* Professional Header */}
      <div className="container-fluid mb-4">
        <div className="row">
          <div className="col-12">
            <div className="card" style={{
              backgroundColor: 'var(--bg-secondary)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--border-color)',
              borderRadius: '15px'
            }}>
              <div className="card-body py-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h2 className="mb-1" style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                      <i className="fa fa-users me-3"></i>ASL Community Hub
                    </h2>
                    <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                      Connect with fellow sign language learners and practitioners worldwide
                    </p>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="d-flex justify-content-end align-items-center">
                      <div className="me-3">
                        <small style={{ color: 'var(--text-secondary)' }}>Online Users</small>
                        <div className="badge bg-success ms-2">{users.filter(u => u.status === 'online').length}</div>
                      </div>
                      <button className="btn btn-outline-secondary" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }} onClick={handleLogout}>
                        <i className="fa fa-sign-out me-1"></i>Logout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid community-content" style={{ height: 'calc(100vh - 200px)' }}>
        <div className="row h-100">
          {/* Enhanced Sidebar */}
          <div className="col-md-4 pe-3">
            <div className="card h-100" style={{
              backgroundColor: 'var(--bg-secondary)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--border-color)',
              borderRadius: '15px'
            }}>
              <div className="card-header" style={{
                backgroundColor: 'var(--bg-tertiary)',
                borderBottom: '1px solid var(--border-color)',
                borderRadius: '15px 15px 0 0'
              }}>
                {currentUser && (
                  <div className="d-flex align-items-center">
                    <div className="avatar-circle me-3" style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--bg-primary)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-primary)',
                      fontWeight: 'bold',
                      fontSize: '1.2rem'
                    }}>
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h6 className="mb-0" style={{ color: 'var(--text-primary)' }}>{currentUser.name}</h6>
                      <small style={{ color: 'var(--text-secondary)' }}>
                        <i className="fa fa-circle text-success me-1" style={{ fontSize: '8px' }}></i>
                        Online
                      </small>
                    </div>
                  </div>
                )}
              </div>

              <div className="card-body p-0">
                {/* Enhanced Tab Navigation */}
                <div className="nav nav-pills p-3" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                  <button
                    className={`nav-link flex-fill text-center ${activeTab === 'friends' ? 'active' : ''}`}
                    style={{
                      backgroundColor: activeTab === 'friends' ? 'var(--accent-primary)' : 'transparent',
                      color: activeTab === 'friends' ? 'white' : 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                      marginRight: '5px',
                      borderRadius: '10px'
                    }}
                    onClick={() => setActiveTab('friends')}
                  >
                    <i className="fa fa-heart me-2"></i>
                    Friends
                    <span className="badge bg-light text-dark ms-2">{friends.length}</span>
                  </button>
                  <button
                    className={`nav-link flex-fill text-center ${activeTab === 'all' ? 'active' : ''}`}
                    style={{
                      backgroundColor: activeTab === 'all' ? 'var(--accent-primary)' : 'transparent',
                      color: activeTab === 'all' ? 'white' : 'var(--text-primary)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '10px'
                    }}
                    onClick={() => setActiveTab('all')}
                  >
                    <i className="fa fa-globe me-2"></i>
                    Discover
                  </button>
                </div>

                {/* User List */}
                <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 400px)' }}>
                  {(activeTab === 'friends' ? friends : users).map(user => (
                    <UserCard
                      key={user._id}
                      user={user}
                      onClick={() => handleUserClick(user)}
                      onConnect={() => handleConnect(user._id)}
                      onCancel={() => handleCancel(user._id)}
                      isActive={selectedUser?._id === user._id}
                    />
                  ))}
                  {(activeTab === 'friends' ? friends : users).length === 0 && (
                    <div className="text-center p-4">
                      <i className="fa fa-users" style={{ fontSize: '3rem', color: 'var(--text-secondary)' }}></i>
                      <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>
                        {activeTab === 'friends' ? 'No friends yet. Start connecting!' : 'No users found.'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Chat Area */}
          <div className="col-md-8">
            <div className="card h-100" style={{
              backgroundColor: 'var(--bg-secondary)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--border-color)',
              borderRadius: '15px'
            }}>
              {selectedUser ? (
                <ChatBox
                  currentUser={currentUser}
                  selectedUser={selectedUser}
                  messages={messages}
                  onSendMessage={handleSendMessage}
                />
              ) : (
                <div className="card-body d-flex align-items-center justify-content-center h-100">
                  <div className="text-center">
                    <div className="mb-4" style={{
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--bg-primary)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto'
                    }}>
                      <i className="fa fa-comments" style={{ fontSize: '3rem', color: 'var(--text-primary)' }}></i>
                    </div>
                    <h4 style={{ color: 'var(--text-primary)', fontWeight: '300' }}>Welcome to ASL Community</h4>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '400px' }}>
                      Select a friend from the sidebar to start a conversation, or discover new people to connect with in the ASL community.
                    </p>
                    <div className="mt-4">
                      <button
                        className="btn btn-outline-secondary" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-color)' }}
                        onClick={() => setActiveTab('all')}
                      >
                        <i className="fa fa-search me-2"></i>Discover People
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Community;
