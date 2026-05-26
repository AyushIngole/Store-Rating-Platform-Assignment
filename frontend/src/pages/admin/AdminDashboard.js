import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard').then(({ data }) => {
      setStats(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.name}. Here's what's happening on the platform.</p>
      </div>

      <div className="card-grid">
        <div className="stat-card blue">
          <span className="stat-label">Total Users</span>
          <span className="stat-value">{stats?.totalUsers ?? '—'}</span>
        </div>
        <div className="stat-card green">
          <span className="stat-label">Total Stores</span>
          <span className="stat-value">{stats?.totalStores ?? '—'}</span>
        </div>
        <div className="stat-card accent">
          <span className="stat-label">Total Ratings</span>
          <span className="stat-value">{stats?.totalRatings ?? '—'}</span>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12, fontSize: '1rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="/admin/add-user" className="btn btn-secondary">➕ Add New User</a>
          <a href="/admin/add-store" className="btn btn-secondary">🏪 Add New Store</a>
          <a href="/admin/users" className="btn btn-secondary">👥 View All Users</a>
          <a href="/admin/stores" className="btn btn-secondary">📋 View All Stores</a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
