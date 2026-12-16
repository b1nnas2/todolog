import { Link, useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import TodoForm from '../components/TodoForm';
import { useToast } from '../contexts/ToastContext';
import { useTodo } from '../hooks/useTodo';
import { updateTodo } from '../lib/todosApi';

export default function TodoEditPage() {
  const { id } = useParams();
  const { todo, loading, error, refetch } = useTodo(id);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    await updateTodo(id, values);
    showToast('수정 내용을 저장했습니다.');
    navigate(`/todos/${id}`);
  };

  return (
    <>
      <h1>할 일 수정</h1>
      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={!todo}
        emptyIcon="🔎"
        emptyMessage="수정할 할 일을 찾을 수 없습니다."
        emptyAction={
          <Link to="/todos" className="btn btn-secondary">
            목록으로 가기
          </Link>
        }
      >
        {() => (
          // key: 다른 할 일로 이동하면 폼 state 를 새 initialValues 로 초기화
          <TodoForm
            key={todo.id}
            initialValues={todo}
            onSubmit={handleSubmit}
            submitLabel="수정 저장"
            onCancel={() => navigate(`/todos/${id}`)}
            showDone
          />
        )}
      </AsyncView>
    </>
  );
}
