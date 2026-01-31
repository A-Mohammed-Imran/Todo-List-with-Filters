/**
 * TodoItem Component
 * Renders a single todo item with checkbox, text, and delete button
 * Props:
 * - todo: object with id, text, and completed properties
 * - onToggle: function to toggle todo completion status
 * - onDelete: function to delete the todo
 */
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      {/* Checkbox to mark todo as complete/incomplete */}
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      
      {/* Todo text - crossed out if completed */}
      <span
        className={`todo-text ${todo.completed ? 'completed' : ''}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.text}
      </span>
      
      {/* Delete button */}
      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
