import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Loading from './Loading';

/**
 * 로그인해야 들어갈 수 있는 라우트를 감싼다.
 * 로그인 후 원래 가려던 곳으로 돌아오도록 현재 위치를 state 로 넘긴다.
 */
export default function ProtectedRoute({ redirectTo = '/login' }) {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) return <Loading message="로그인 상태를 확인하는 중…" />;
  if (!user) return <Navigate to={redirectTo} replace state={{ from: location }} />;
  return <Outlet />;
}
