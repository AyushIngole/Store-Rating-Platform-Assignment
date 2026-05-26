import React, { useEffect, useState, useCallback } from 'react';
import { StarDisplay } from '../../components/StarRating';
import api from '../../utils/api';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'ASC' });
  const [loading, setLoading] = useState(true);

  const fetchStores = useCallback(() => {
    setLoading(true);
    api.get('/admin/stores', { params: { ...filters, ...sort } }).then(({ data }) => {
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

  const sortIcon = (field) => {
    if (sort.sortBy !== field) return '↕';
    return sort.order === 'ASC' ? '↑' : '↓';
  };

  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div>
          <h1>Stores</h1>
          <p>All registered stores and their ratings.</p>
        </div>
        <a href="/admin/add-store" className="btn btn-primary">🏪 Add Store</a>
      </div>

      <div className="filter-bar">
        <input placeholder="Filter by name..." value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Filter by email..." value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
        <input placeholder="Filter by address..." value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Loading stores...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('name')}>Store Name <span className="sort-icon">{sortIcon('name')}</span></th>
                <th onClick={() => handleSort('email')}>Email <span className="sort-icon">{sortIcon('email')}</span></th>
                <th onClick={() => handleSort('address')}>Address <span className="sort-icon">{sortIcon('address')}</span></th>
                <th onClick={() => handleSort('avg_rating')}>Rating <span className="sort-icon">{sortIcon('avg_rating')}</span></th>
                <th>Ratings Count</th>
              </tr>
            </thead>
            <tbody>
              {stores.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 32 }}>No stores found.</td></tr>
              ) : stores.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>{s.email}</td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.address || '—'}</td>
                  <td>
                    {s.avg_rating ? (
                      <div className="avg-rating-display">
                        <StarDisplay rating={s.avg_rating} size="0.85rem" />
                        <span style={{ fontSize: '0.85rem' }}>{parseFloat(s.avg_rating).toFixed(1)}</span>
                      </div>
                    ) : <span style={{ color: 'var(--text-muted)' }}>No ratings</span>}
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{s.total_ratings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminStores;
