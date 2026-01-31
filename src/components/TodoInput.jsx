import { useState } from 'react';

/**
 * TodoInput Component
 * Renders an input field and a button to add new todos
 * Props:
 * - onAddTodo: function to call when user submits a new todo
 */
function TodoInput({ onAddTodo }) {
  // State to manage the input value
  const [inputValue, setInputValue] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    
    // Check if input is not empty (trim removes whitespace)
    if (inputValue.trim() !== '') {
      onAddTodo(inputValue); // Call parent function to add todo
      setInputValue(''); // Clear input field after adding
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input-container">
      <input
        type="text"
        className="todo-input"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit" className="add-btn">
        Add Todo
      </button>
    </form>
  );
}

export default TodoInput;
