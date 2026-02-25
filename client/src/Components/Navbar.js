import React, { useState, useEffect, useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ThemeContext } from '../Context/ThemeContext'
import logo from '../Assets/logo.png'
import axios from 'axios'
import { communityURL } from '../Config/config'

function Navbar() {
    const [currentUser, setCurrentUser] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { theme, toggleTheme } = useContext(ThemeContext);

    useEffect(() => {
        const user = localStorage.getItem('currentUser');
        if (user) {
            setCurrentUser(JSON.parse(user));
        }

        // Listen for storage changes to update navbar when user logs in/out
        const handleStorageChange = () => {
            const user = localStorage.getItem('currentUser');
            setCurrentUser(user ? JSON.parse(user) : null);
        };

        window.addEventListener('storage', handleStorageChange);

        // Also listen for custom events for same-tab updates
        window.addEventListener('userLogin', handleStorageChange);
        window.addEventListener('userLogout', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('userLogin', handleStorageChange);
            window.removeEventListener('userLogout', handleStorageChange);
        };
    }, []);

    const handleLogout = async () => {
        if (currentUser) {
            try {
                await axios.patch(`${communityURL}/users/${currentUser._id}/status`, { status: 'offline' });
            } catch (error) {
                console.error('Error updating status:', error);
            }
        }
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
        window.dispatchEvent(new Event('userLogout'));
        navigate('/sign-kit/home');
    };

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <>
            <nav className="navbar navbar-dark navbar-expand-lg fixed-top py-3" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }} id="mainNav">
                <div className="container px-4 px-lg-5">
                    <Link to='/sign-kit/home' className="navbar-brand mb-0 h1" style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '12px',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                        }}>
                            <i className="fa fa-sign-language" style={{ color: 'white', fontSize: '20px' }}></i>
                        </div>
                        <span style={{
                            background: 'linear-gradient(135deg, #3b82f6, #64748b)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontWeight: '700',
                            fontSize: '2rem',
                            letterSpacing: '-0.025em'
                        }}>HearAid</span>
                    </Link>
                    <div className="d-flex align-items-center d-lg-none">
                        <button
                            className="btn btn-link nav-link p-2 me-2"
                            onClick={toggleTheme}
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            <i className={`fa ${theme === 'light' ? 'fa-moon-o' : 'fa-sun-o'} fs-5`} style={{ color: 'var(--text-secondary)' }}></i>
                        </button>
                        <button className="btn btn-outline-secondary" onClick={toggleSidebar}>
                            <i className="fas fa-bars" style={{ color: 'var(--text-primary)' }}></i>
                        </button>
                    </div>
                    <div className="d-none d-lg-block">
                        <ul className="navbar-nav ms-auto my-2 my-lg-0">
                            <li className="nav-item"><Link to='/sign-kit/home' className={`nav-link ${location.pathname === '/sign-kit/home' || location.pathname === '/' ? 'active' : ''}`}>Home</Link></li>
                            <li className="nav-item"><Link to='/sign-kit/convert' className={`nav-link ${location.pathname === '/sign-kit/convert' ? 'active' : ''}`}>Convert</Link></li>
                            <li className="nav-item"><Link to='/sign-kit/learn-sign' className={`nav-link ${location.pathname === '/sign-kit/learn-sign' ? 'active' : ''}`}>Learn Sign</Link></li>
                            <li className="nav-item"><Link to='/sign-kit/community' className={`nav-link ${location.pathname === '/sign-kit/community' ? 'active' : ''}`}>Community</Link></li>
                            {currentUser ? (
                                <>
                                    <li className="nav-item"><Link to='/sign-kit/profile' className={`nav-link ${location.pathname === '/sign-kit/profile' ? 'active' : ''}`}>Profile</Link></li>
                                    <li className="nav-item">
                                        <button onClick={handleLogout} className="nav-link btn btn-link">Logout</button>
                                    </li>
                                </>
                            ) : (
                                <li className="nav-item"><Link to='/sign-kit/login' className={`nav-link ${location.pathname === '/sign-kit/login' ? 'active' : ''}`}>Login</Link></li>
                            )}
                            <li className="nav-item ms-lg-3 d-flex align-items-center">
                                <button
                                    className="btn btn-link nav-link px-2"
                                    onClick={toggleTheme}
                                    title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                                >
                                    <i className={`fa ${theme === 'light' ? 'fa-moon-o' : 'fa-sun-o'} fs-5`} style={{ color: 'var(--text-secondary)' }}></i>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`} style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '300px',
                height: '100vh',
                backgroundColor: 'var(--bg-secondary)',
                transform: sidebarOpen ? 'translateX(0)' : 'translateX(100%)',
                transition: 'transform 0.3s ease-in-out',
                zIndex: 1050,
                borderLeft: '1px solid var(--border-color)',
                overflowY: 'auto'
            }}>
                <div className="d-flex justify-content-between align-items-center p-3 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                    <h5 className="mb-0" style={{ color: 'var(--text-primary)', fontWeight: '700' }}>Menu</h5>
                    <button className="btn btn-link p-0 text-decoration-none" onClick={closeSidebar}>
                        <i className="fas fa-times fs-4" style={{ color: 'var(--text-secondary)' }}></i>
                    </button>
                </div>
                <ul className="list-unstyled">
                    <li className="mb-0">
                        <Link to='/sign-kit/home' className={`nav-link p-3 border-bottom ${location.pathname === '/sign-kit/home' || location.pathname === '/' ? 'active' : ''}`} style={{ borderColor: 'var(--border-color)' }} onClick={closeSidebar}>
                            <i className="fas fa-home me-2 w-20px"></i> Home
                        </Link>
                    </li>
                    <li className="mb-0">
                        <Link to='/sign-kit/convert' className={`nav-link p-3 border-bottom ${location.pathname === '/sign-kit/convert' ? 'active' : ''}`} style={{ borderColor: 'var(--border-color)' }} onClick={closeSidebar}>
                            <i className="fas fa-exchange-alt me-2 w-20px"></i> Convert
                        </Link>
                    </li>
                    <li className="mb-0">
                        <Link to='/sign-kit/learn-sign' className={`nav-link p-3 border-bottom ${location.pathname === '/sign-kit/learn-sign' ? 'active' : ''}`} style={{ borderColor: 'var(--border-color)' }} onClick={closeSidebar}>
                            <i className="fas fa-graduation-cap me-2 w-20px"></i> Learn Sign
                        </Link>
                    </li>
                    <li className="mb-0">
                        <Link to='/sign-kit/community' className={`nav-link p-3 border-bottom ${location.pathname === '/sign-kit/community' ? 'active' : ''}`} style={{ borderColor: 'var(--border-color)' }} onClick={closeSidebar}>
                            <i className="fas fa-users me-2 w-20px"></i> Community
                        </Link>
                    </li>
                    {currentUser && (
                        <li className="mb-0">
                            <Link to='/sign-kit/profile' className={`nav-link p-3 border-bottom ${location.pathname === '/sign-kit/profile' ? 'active' : ''}`} style={{ borderColor: 'var(--border-color)' }} onClick={closeSidebar}>
                                <i className="fas fa-user me-2 w-20px"></i> Profile
                            </Link>
                        </li>
                    )}
                    <li className="mb-0">
                        {currentUser ? (
                            <button onClick={() => { handleLogout(); closeSidebar(); }} className="nav-link p-3 border-bottom bg-transparent border-0 w-100 text-start" style={{ borderColor: 'var(--border-color)' }}>
                                <i className="fas fa-sign-out-alt me-2 w-20px"></i> Logout
                            </button>
                        ) : (
                            <Link to='/sign-kit/login' className={`nav-link p-3 border-bottom ${location.pathname === '/sign-kit/login' ? 'active' : ''}`} style={{ borderColor: 'var(--border-color)' }} onClick={closeSidebar}>
                                <i className="fas fa-sign-in-alt me-2 w-20px"></i> Login
                            </Link>
                        )}
                    </li>
                    <li className="mb-0">
                        <span className="nav-link p-3 d-flex align-items-center justify-content-between" style={{ cursor: 'pointer', borderColor: 'var(--border-color)' }} onClick={() => { toggleTheme(); closeSidebar(); }}>
                            <span>
                                <i className={`fa ${theme === 'light' ? 'fa-moon-o' : 'fa-sun-o'} me-2 w-20px`}></i>
                                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                            </span>
                        </span>
                    </li>
                </ul>
            </div>

            {/* Overlay */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        zIndex: 1040
                    }}
                    onClick={closeSidebar}
                ></div>
            )}
        </>
    )
}

export default Navbar