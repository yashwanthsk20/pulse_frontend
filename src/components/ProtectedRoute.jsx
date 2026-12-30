import { Navigate } from 'react-router-dom';
import { useAuth, homeFor } from '../context/AuthContext.jsx';
import Loader from './Loader.jsx';

// roles = null means any staff member. SUPER_ADMIN can open every staff page.
export default function ProtectedRoute({ roles, children }) {
  const { user, ready } = useAuth();
  if (!ready) return <Loader loading />;
  if (!user) return <Navigate to="/login" replace />;
  const allowed = roles === null ? user.role !== 'PATIENT' : roles.includes(user.role) || (user.role === 'SUPER_ADMIN' && !roles.includes('PATIENT'));
  return allowed ? children : <Navigate to={homeFor(user.role)} replace />;
}
