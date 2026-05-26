import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StarDisplay } from '../../components/StarRating';
import api from '../../utils/api';

const AdminUserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/admin/users/${id}`).then(({ data }) => {
      setUser(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="loading">Loading user details...</div>;
  if (!user) return <div className="loading">User not found.</div>;

  const roleLabel = { admin: 'Admin', user: 'Normal User', store_owner: 'Store Owner' };
  const roleBadgeClass = { admin: 'badge-admin', user: 'badge-user', store_owner: 'badge-owner' };

  return (
    <div>
      <div className="page-header">
        <button className="btn btn-secondary btn-sm mb-2" onClick={() => navigate('/admin/users')}>← Back to Users</button>
        <h1>User Details</h1>
      </div>

      <div className="card" style={{ maxWidth: 600 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{user.name}</h2>
            <span className={`badge ${roleBadgeClass[user.role]}`} style={{ marginTop: 6, display: 'inline-block' }}>{roleLabel[user.role]}</span>
          </div>
          <div style={{ width: 50, height: 50, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', fontWeight: 700, color: 'white' }}>
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 16 }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Email</div>
            <div style={{ fontFamily: 'var(--font-mono)' }}>{user.email}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 4 }}>Address</div>
            <div>{user.address || 'Not provided'}</div>
          </div>
        </div>

        {user.role === 'store_owner' && user.stores && user.stores.length > 0 && (
          <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 12 }}>Owned Stores</h3>
            {user.stores.map((s) => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', marginBottom: 8 }}>
                <span style={{ fontWeight: 600 }}>{s.name}</span>
                <div className="avg-rating-display">
                  <StarDisplay rating={s.avg_rating || 0} size="0.9rem" />
                  <span style={{ fontSize: '0.85rem' }}>{s.avg_rating ? s.avg_rating.toFixed(1) : 'No ratings'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUserDetail;
