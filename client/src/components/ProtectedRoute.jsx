import { Navigate } from 'react-router-dom';

export const ProtectedRoute = ({ children, requiredRole, user }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'Admin' ? '/admin' : '/agent'} replace />;
  }

  return children;
};
