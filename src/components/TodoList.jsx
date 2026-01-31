import TodoItem from './TodoItem';

/**
 * TodoList Component
 * Renders a list of TodoItem components
 * Props:
 * - todos: array of todo objects
 * - onToggleTodo: function to toggle todo completion
 * - onDeleteTodo: function to delete a todo
 */
function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  // Show a message if there are no todos
  if (todos.length === 0) {
    return <p className="no-todos">No todos to display</p>;
  }

  return (
    <div className="todo-list">
      {/* Map through todos and render a TodoItem for each */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggleTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
