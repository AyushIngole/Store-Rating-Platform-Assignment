import React, { useEffect, useState, useCallback } from 'react';
import { StarDisplay } from '../../components/StarRating';
import StarRating from '../../components/StarRating';
import api from '../../utils/api';

const RatingModal = ({ store, onClose, onSuccess }) => {
  const [rating, setRating] = useState(store.user_rating || 0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!rating) return setError('Please select a rating.');
    setLoading(true);
    setError('');
    try {
      await api.post('/stores/rate', { store_id: store.id, rating });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{store.user_rating ? 'Update Rating' : 'Rate Store'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: '0.9rem' }}>
          You are rating: <strong style={{ color: 'var(--text-primary)' }}>{store.name}</strong>
        </p>
        {error && <div className="alert alert-error">{error}</div>}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <StarRating value={rating} onChange={setRating} />
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {rating ? `You selected: ${rating} star${rating > 1 ? 's' : ''}` : 'Click a star to rate'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading || !rating}>
            {loading ? 'Submitting...' : (store.user_rating ? 'Update Rating' : 'Submit Rating')}
          </button>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'ASC' });
  const [loading, setLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState(null);

  const fetchStores = useCallback(() => {
    setLoading(true);
    api.get('/stores', { params: { ...filters, ...sort } }).then(({ data }) => {
      setStores(data);
      setLoading(false);
    });
  }, [filters, sort]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const handleSort = (field) => {
    setSort((prev) => ({
      sortBy: field,
      order: prev.sortBy === field && prev.order === 'ASC' ? 'DESC' : 'ASC',
    }));
  };

  const sortIcon = (field) => sort.sortBy === field ? (sort.order === 'ASC' ? '↑' : '↓') : '↕';

  return (
    <div>
      {selectedStore && (
        <RatingModal
          store={selectedStore}
          onClose={() => setSelectedStore(null)}
          onSuccess={() => { setSelectedStore(null); fetchStores(); }}
        />
      )}

      <div className="page-header">
        <h1>Browse Stores</h1>
        <p>Discover stores and share your experience with ratings.</p>
      </div>

      <div className="filter-bar">
        <input placeholder="Search by name..." value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Search by address..." value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Loading stores...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('name')}>Store Name <span className="sort-icon">{sortIcon('name')}</span></th>
                <th onClick={() => handleSort('address')}>Address <span className="sort-icon">{sortIcon('address')}</span></th>
                <th onClick={() => handleSort('avg_rating')}>Overall Rating <span className="sort-icon">{sortIcon('avg_rating')}</span></th>
                <th>Your Rating</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {stores.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 32 }}>No stores found.</td></tr>
              ) : stores.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.address || '—'}</td>
                  <td>
                    {s.avg_rating ? (
                      <div className="avg-rating-display">
                        <StarDisplay rating={s.avg_rating} size="0.85rem" />
                        <span style={{ fontSize: '0.85rem' }}>{parseFloat(s.avg_rating).toFixed(1)}</span>
                      </div>
                    ) : <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No ratings yet</span>}
                  </td>
                  <td>
                    {s.user_rating ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <StarDisplay rating={s.user_rating} size="0.85rem" />
                        <span style={{ fontSize: '0.85rem', color: 'var(--yellow)' }}>{s.user_rating}</span>
                      </div>
                    ) : <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Not rated</span>}
                  </td>
                  <td>
                    <button className="btn btn-primary btn-sm" onClick={() => setSelectedStore(s)}>
                      {s.user_rating ? '✏️ Modify' : '⭐ Rate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserStores;
