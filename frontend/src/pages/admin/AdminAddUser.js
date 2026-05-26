import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const AdminAddUser = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess('');
    setLoading(true);
    try {
      const { data } = await api.post('/admin/users', form);
      setSuccess(data.message);
      setForm({ name: '', email: '', password: '', address: '', role: 'user' });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors.map((e) => e.msg));
      } else {
        setErrors([err.response?.data?.message || 'Failed to create user.']);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <button className="btn btn-secondary btn-sm mb-2" onClick={() => navigate('/admin/users')}>← Back</button>
        <h1>Add New User</h1>
        <p>Create a new user account with a specific role.</p>
      </div>

      <div className="card" style={{ maxWidth: 560 }}>
        {errors.length > 0 && (
          <div className="alert alert-error">{errors.map((e, i) => <div key={i}>{e}</div>)}</div>
        )}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name <span style={{ color: 'var(--text-muted)' }}>(20–60 chars)</span></label>
            <input type="text" name="name" placeholder="e.g. John Michael Anderson Smith" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" placeholder="user@example.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Role</label>
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="user">Normal User</option>
                <option value="admin">Admin</option>
                <option value="store_owner">Store Owner</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Password <span style={{ color: 'var(--text-muted)' }}>(8–16 chars, uppercase + special)</span></label>
            <input type="password" name="password" placeholder="••••••••" value={form.password} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Address <span style={{ color: 'var(--text-muted)' }}>(max 400 chars)</span></label>
            <textarea name="address" placeholder="User's address" value={form.address} onChange={handleChange} rows={2} style={{ resize: 'vertical', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', color: 'var(--text-primary)', fontFamily: 'var(--font)', fontSize: '0.9rem', width: '100%', outline: 'none' }} />
          </div>
          {form.role === 'store_owner' && (
            <div className="alert" style={{ background: 'var(--blue-light)', border: '1px solid rgba(79,195,247,0.3)', color: 'var(--blue)', marginBottom: 16 }}>
              ℹ️ A store will automatically be created for this store owner.
            </div>
          )}
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create User'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin/users')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAddUser;
