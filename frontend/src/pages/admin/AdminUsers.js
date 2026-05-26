import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sort, setSort] = useState({ sortBy: 'name', order: 'ASC' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchUsers = useCallback(() => {
    setLoading(true);
    const params = { ...filters, ...sort };
    api.get('/admin/users', { params }).then(({ data }) => {
      setUsers(data);
      setLoading(false);
    });
  }, [filters, sort]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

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

  const roleBadge = (role) => {
    const map = { admin: 'badge-admin', user: 'badge-user', store_owner: 'badge-owner' };
    const label = { admin: 'Admin', user: 'User', store_owner: 'Store Owner' };
    return <span className={`badge ${map[role]}`}>{label[role]}</span>;
  };

  return (
    <div>
      <div className="page-header flex items-center justify-between">
        <div>
          <h1>Users</h1>
          <p>Manage all users on the platform.</p>
        </div>
        <a href="/admin/add-user" className="btn btn-primary">➕ Add User</a>
      </div>

      <div className="filter-bar">
        <input placeholder="Filter by name..." value={filters.name} onChange={(e) => setFilters({ ...filters, name: e.target.value })} />
        <input placeholder="Filter by email..." value={filters.email} onChange={(e) => setFilters({ ...filters, email: e.target.value })} />
        <input placeholder="Filter by address..." value={filters.address} onChange={(e) => setFilters({ ...filters, address: e.target.value })} />
        <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}>
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
        </select>
      </div>

      <div className="table-container">
        {loading ? (
          <div className="loading">Loading users...</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('name')}>Name <span className="sort-icon">{sortIcon('name')}</span></th>
                <th onClick={() => handleSort('email')}>Email <span className="sort-icon">{sortIcon('email')}</span></th>
                <th onClick={() => handleSort('address')}>Address <span className="sort-icon">{sortIcon('address')}</span></th>
                <th onClick={() => handleSort('role')}>Role <span className="sort-icon">{sortIcon('role')}</span></th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 32 }}>No users found.</td></tr>
              ) : users.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>{u.email}</td>
                  <td style={{ color: 'var(--text-secondary)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.address || '—'}</td>
                  <td>{roleBadge(u.role)}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/admin/users/${u.id}`)}>View</button>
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

export default AdminUsers;
