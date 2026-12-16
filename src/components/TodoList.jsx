import TodoCard from './TodoCard';

/** todos 배열을 목록으로 그린다. 데이터를 가져오는 일은 하지 않는다(표시 전용). */
export default function TodoList({ todos, onToggle }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id}>
          <TodoCard todo={todo} linkTo={`/todos/${todo.id}`} onToggle={onToggle} />
        </li>
      ))}
    </ul>
  );
}
