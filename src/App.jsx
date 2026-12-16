import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';
import TodoDetailPage from './pages/TodoDetailPage';
import TodoEditPage from './pages/TodoEditPage';
import TodoListPage from './pages/TodoListPage';
import TodoNewPage from './pages/TodoNewPage';

/**
 * 라우트 구성
 *  /                 홈
 *  /login            로그인·회원가입
 *  /todos            할 일 목록 (?status=active|done)   🔒
 *  /todos/new        할 일 등록                          🔒
 *  /todos/:id        할 일 상세                          🔒
 *  /todos/:id/edit   할 일 수정                          🔒
 *  /profile          내 정보·통계                        🔒
 *  *                 Not Found
 * 할 일은 개인 데이터이므로 로그인한 사용자만 볼 수 있다.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="todos" element={<TodoListPage />} />
          <Route path="todos/new" element={<TodoNewPage />} />
          <Route path="todos/:id" element={<TodoDetailPage />} />
          <Route path="todos/:id/edit" element={<TodoEditPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
