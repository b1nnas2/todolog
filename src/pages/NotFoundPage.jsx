import { Link, useLocation } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <EmptyState
      icon="🧭"
      message={`404 — "${pathname}" 페이지를 찾을 수 없습니다.`}
      action={
        <Link to="/" className="btn btn-primary">
          홈으로 가기
        </Link>
      }
    />
  );
}
