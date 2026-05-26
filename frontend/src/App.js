import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminUserDetail from './pages/admin/AdminUserDetail';
import AdminStores from './pages/admin/AdminStores';
import AdminAddUser from './pages/admin/AdminAddUser';
import AdminAddStore from './pages/admin/AdminAddStore';

// User
import UserStores from './pages/user/UserStores';
import Settings from './pages/user/Settings';

// Owner
import OwnerDashboard from './pages/owner/OwnerDashboard';
import OwnerSettings from './pages/owner/OwnerSettings';

// Protected route wrapper
const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/login" replace />;
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">{children}</main>
    </div>
  );
};

// Root redirect based on role
const RootRedirect = () => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  const routes = { admin: '/admin/dashboard', user: '/user/stores', store_owner: '/owner/dashboard' };
  return <Navigate to={routes[user.role] || '/login'} replace />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<RootRedirect />} />

          {/* Admin */}
          <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={['admin']}><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/users/:id" element={<ProtectedRoute roles={['admin']}><AdminUserDetail /></ProtectedRoute>} />
          <Route path="/admin/stores" element={<ProtectedRoute roles={['admin']}><AdminStores /></ProtectedRoute>} />
          <Route path="/admin/add-user" element={<ProtectedRoute roles={['admin']}><AdminAddUser /></ProtectedRoute>} />
          <Route path="/admin/add-store" element={<ProtectedRoute roles={['admin']}><AdminAddStore /></ProtectedRoute>} />

          {/* Normal User */}
          <Route path="/user/stores" element={<ProtectedRoute roles={['user']}><UserStores /></ProtectedRoute>} />
          <Route path="/user/settings" element={<ProtectedRoute roles={['user']}><Settings /></ProtectedRoute>} />

          {/* Store Owner */}
          <Route path="/owner/dashboard" element={<ProtectedRoute roles={['store_owner']}><OwnerDashboard /></ProtectedRoute>} />
          <Route path="/owner/settings" element={<ProtectedRoute roles={['store_owner']}><OwnerSettings /></ProtectedRoute>} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
