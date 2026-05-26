import React, { useEffect, useState } from 'react';
import { StarDisplay } from '../../components/StarRating';
import api from '../../utils/api';

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/owner/dashboard').then(({ data }) => {
      setData(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  const { store, raters } = data || {};

  return (
    <div>
      <div className="page-header">
        <h1>My Store Dashboard</h1>
        <p>View ratings and feedback for your store.</p>
      </div>

      {!store ? (
        <div className="card">
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: 24 }}>No store assigned to your account yet. Contact the administrator.</p>
        </div>
      ) : (
        <>
          <div className="card-grid">
            <div className="stat-card green">
              <span className="stat-label">Average Rating</span>
              <span className="stat-value">{store.avg_rating ? parseFloat(store.avg_rating).toFixed(1) : '—'}</span>
              {store.avg_rating && <StarDisplay rating={store.avg_rating} />}
            </div>
            <div className="stat-card blue">
              <span className="stat-label">Total Ratings</span>
              <span className="stat-value">{store.total_ratings}</span>
            </div>
          </div>

          <div className="card mb-2">
            <h3 style={{ marginBottom: 12, fontSize: '0.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Store Info</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>Store Name</div>
                <div style={{ fontWeight: 600 }}>{store.name}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>Email</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>{store.email}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>Address</div>
                <div>{store.address || '—'}</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 16, fontSize: '0.85rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Users Who Rated Your Store</h3>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Rating</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {raters.length === 0 ? (
                    <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 32 }}>No ratings yet.</td></tr>
                  ) : raters.map((r) => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 600 }}>{r.name}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{r.email}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <StarDisplay rating={r.rating} size="0.85rem" />
                          <span style={{ fontSize: '0.85rem', color: 'var(--yellow)', fontWeight: 600 }}>{r.rating}</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                        {new Date(r.updated_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default OwnerDashboard;
