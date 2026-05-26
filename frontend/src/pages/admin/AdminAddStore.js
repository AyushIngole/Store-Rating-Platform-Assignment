import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const AdminAddStore = () => {
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [owners, setOwners] = useState([]);
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/admin/users', { params: { role: 'store_owner' } }).then(({ data }) => setOwners(data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess('');
    setLoading(true);
    try {
      const { data } = await api.post('/admin/stores', form);
      setSuccess(data.message);
      setForm({ name: '', email: '', address: '', owner_id: '' });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors.map((e) => e.msg));
      } else {
        setErrors([err.response?.data?.message || 'Failed to create store.']);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <button className="btn btn-secondary btn-sm mb-2" onClick={() => navigate('/admin/stores')}>← Back</button>
        <h1>Add New Store</h1>
        <p>Register a new store on the platform.</p>
      </div>

      <div className="card" style={{ maxWidth: 560 }}>
        {errors.length > 0 && (
          <div className="alert alert-error">{errors.map((e, i) => <div key={i}>{e}</div>)}</div>
        )}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Store Name <span style={{ color: 'var(--text-muted)' }}>(20–60 chars)</span></label>
            <input type="text" name="name" placeholder="e.g. The Grand Marketplace Store" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Store Email</label>
              <input type="email" name="email" placeholder="store@example.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Owner (optional)</label>
              <select name="owner_id" value={form.owner_id} onChange={handleChange}>
                <option value="">No owner assigned</option>
                {owners.map((o) => (
                  <option key={o.id} value={o.id}>{o.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Address <span style={{ color: 'var(--text-muted)' }}>(max 400 chars)</span></label>
            <textarea name="address" placeholder="Store address" value={form.address} onChange={handleChange} rows={2} style={{ resize: 'vertical', background: 'var(--bg-primary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', color: 'var(--text-primary)', fontFamily: 'var(--font)', fontSize: '0.9rem', width: '100%', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Store'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin/stores')}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAddStore;
