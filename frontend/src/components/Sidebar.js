import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = {
  admin: [
    { to: '/admin/dashboard', label: '⬛ Dashboard' },
    { to: '/admin/users', label: '👥 Users' },
    { to: '/admin/stores', label: '🏪 Stores' },
    { to: '/admin/add-user', label: '➕ Add User' },
    { to: '/admin/add-store', label: '➕ Add Store' },
  ],
  user: [
    { to: '/user/stores', label: '🏪 Browse Stores' },
    { to: '/user/settings', label: '⚙️ Settings' },
  ],
  store_owner: [
    { to: '/owner/dashboard', label: '📊 My Dashboard' },
    { to: '/owner/settings', label: '⚙️ Settings' },
  ],
};

const roleLabel = { admin: 'Administrator', user: 'Normal User', store_owner: 'Store Owner' };

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const items = navItems[user?.role] || [];

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>RateStore</h2>
        <span>{roleLabel[user?.role]}</span>
      </div>
      <nav className="sidebar-nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div style={{ padding: '8px 12px', marginBottom: '8px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>Logged in as</div>
          <div style={{ fontSize: '0.875rem', fontWeight: 600, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
        </div>
        <button onClick={handleLogout} className="btn btn-secondary btn-full" style={{ justifyContent: 'flex-start', padding: '10px 12px' }}>
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
