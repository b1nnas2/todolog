import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { isSupabaseConfigured } from '../lib/supabase';

const navClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

/** 공통 레이아웃: 헤더/네비게이션 + 페이지 영역(<Outlet />) */
export default function Layout() {
  const { user, signOut } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      showToast('로그아웃되었습니다.', 'info');
      navigate('/');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            ✅ TodoLog
          </Link>
          <nav className="nav">
            <NavLink to="/" end className={navClass}>
              홈
            </NavLink>
            <NavLink to="/todos" end className={navClass}>
              할 일 목록
            </NavLink>
            <NavLink to="/todos/new" className={navClass}>
              할 일 추가
            </NavLink>
            {user ? (
              <>
                <NavLink to="/profile" className={navClass}>
                  내 정보
                </NavLink>
                <button type="button" className="nav-link nav-button" onClick={handleSignOut}>
                  로그아웃
                </button>
              </>
            ) : (
              <NavLink to="/login" className={navClass}>
                로그인
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      {!isSupabaseConfigured && (
        <div className="config-banner" role="alert">
          Supabase 환경변수가 설정되지 않아 데이터를 불러올 수 없습니다. <code>.env</code> 또는 배포
          환경의 Environment Variables 를 확인하세요.
        </div>
      )}

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container">TodoLog · React + Supabase 미션</div>
      </footer>
    </div>
  );
}
