import { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterButtons from './components/FilterButtons';
import './App.css';

/**
 * Main App Component
 * Manages the todo list application with filtering and localStorage persistence
 */
function App() {
  // State for storing all todos
  const [todos, setTodos] = useState([]);
  
  // State for managing the current filter (All, Active, or Completed)
  const [filter, setFilter] = useState('All');

  // Load todos from localStorage when the app first loads
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []); // Empty dependency array means this runs once on mount

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]); // Runs whenever todos state changes

  /**
   * Add a new todo to the list
   * @param {string} text - The text of the new todo
   */
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Use timestamp as unique id
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]); // Add new todo to the end of the array
  };

  /**
   * Toggle the completed status of a todo
   * @param {number} id - The id of the todo to toggle
   */
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Delete a todo from the list
   * @param {number} id - The id of the todo to delete
   */
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  /**
   * Filter todos based on the current filter
   * @returns {Array} - Filtered array of todos
   */
  const getFilteredTodos = () => {
    switch (filter) {
      case 'Active':
        return todos.filter((todo) => !todo.completed);
      case 'Completed':
        return todos.filter((todo) => todo.completed);
      default: // 'All'
        return todos;
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">📝 Todo List with Filters</h1>
        
        {/* Input component for adding new todos */}
        <TodoInput onAddTodo={addTodo} />
        
        {/* Filter buttons */}
        <FilterButtons 
          currentFilter={filter} 
          onFilterChange={setFilter} 
        />
        
        {/* Display count of active todos */}
        <p className="todo-count">
          {todos.filter((todo) => !todo.completed).length} active todo(s)
        </p>
        
        {/* List of todos (filtered) */}
        <TodoList
          todos={getFilteredTodos()}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
