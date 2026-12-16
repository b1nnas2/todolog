import { useNavigate } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import { useToast } from '../contexts/ToastContext';
import { createTodo } from '../lib/todosApi';

export default function TodoNewPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  // 실패하면 throw 된 에러를 TodoForm 이 받아 화면에 표시한다.
  const handleSubmit = async (values) => {
    await createTodo(values);
    showToast(`"${values.title.trim()}" 을(를) 추가했습니다.`);
    navigate('/todos');
  };

  return (
    <>
      <h1>새 할 일</h1>
      <TodoForm onSubmit={handleSubmit} submitLabel="추가하기" onCancel={() => navigate(-1)} />
    </>
  );
}
