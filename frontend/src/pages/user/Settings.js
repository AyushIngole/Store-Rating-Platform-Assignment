import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const Settings = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess('');
    if (form.newPassword !== form.confirmPassword) {
      return setErrors(['New passwords do not match.']);
    }
    setLoading(true);
    try {
      const { data } = await api.put('/auth/update-password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      setSuccess(data.message);
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors.map((e) => e.msg));
      } else {
        setErrors([err.response?.data?.message || 'Failed to update password.']);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account settings.</p>
      </div>

      <div className="card" style={{ maxWidth: 480, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Account Info</h3>
        <div style={{ display: 'grid', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Name</div>
            <div style={{ fontWeight: 600 }}>{user?.name}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Email</div>
            <div style={{ fontFamily: 'var(--font-mono)' }}>{user?.email}</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 480 }}>
        <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Change Password</h3>

        {errors.length > 0 && (
          <div className="alert alert-error">{errors.map((e, i) => <div key={i}>{e}</div>)}</div>
        )}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Current Password</label>
            <input type="password" name="currentPassword" placeholder="••••••••" value={form.currentPassword} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>New Password <span style={{ color: 'var(--text-muted)' }}>(8–16 chars, uppercase + special)</span></label>
            <input type="password" name="newPassword" placeholder="••••••••" value={form.newPassword} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Confirm New Password</label>
            <input type="password" name="confirmPassword" placeholder="••••••••" value={form.confirmPassword} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Settings;
