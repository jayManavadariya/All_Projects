import React, { useState, useEffect, useRef } from 'react';

const Todo = () => {
  // State management
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const editInputRef = useRef(null);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Focus edit input when editing starts
  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  // Generate unique ID for new todos
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };

  // Add new todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (input.trim()) {
      const newTodo = {
        id: generateId(),
        text: input.trim(),
        completed: false,
        createdAt: Date.now()
      };
      setTodos([...todos, newTodo]);
      setInput('');
    }
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Start editing a todo
  const startEditing = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  // Save edited todo
  const saveEdit = (id) => {
    if (editText.trim()) {
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      ));
    }
    setEditingId(null);
    setEditText('');
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Clear all completed todos
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  // Count active todos
  const activeTodoCount = todos.filter(todo => !todo.completed).length;
  const completedTodoCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h1 className="text-2xl font-semibold text-gray-800 text-center">Todos</h1>
      </div>

      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} className="p-6 border-b border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Add
          </button>
        </div>
      </form>

      {/* Todo List */}
      {todos.length > 0 && (
        <>
          <div className="max-h-96 overflow-y-auto">
            {filteredTodos.map((todo) => (
              <div key={todo.id} className="flex items-center px-6 py-3 border-b border-gray-100 last:border-b-0 group hover:bg-gray-50">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                />
                
                {/* Todo Text */}
                <div className="flex-1 min-w-0">
                  {editingId === todo.id ? (
                    <div className="flex gap-2">
                      <input
                        ref={editInputRef}
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(todo.id);
                          if (e.key === 'Escape') cancelEdit();
                        }}
                        onBlur={() => saveEdit(todo.id)}
                        className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  ) : (
                    <span
                      className={`block truncate cursor-pointer ${
                        todo.completed
                          ? 'text-gray-500 line-through'
                          : 'text-gray-900'
                      }`}
                      onDoubleClick={() => startEditing(todo.id, todo.text)}
                    >
                      {todo.text}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                {editingId !== todo.id && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEditing(todo.id, todo.text)}
                      className="px-2 py-1 text-xs text-blue-600 hover:bg-blue-100 rounded transition-colors"
                      title="Edit (or double-click)"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="px-2 py-1 text-xs text-red-600 hover:bg-red-100 rounded transition-colors"
                      title="Delete"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 flex items-center justify-between text-sm text-gray-600">
            <span>
              {activeTodoCount} item{activeTodoCount !== 1 ? 's' : ''} left
            </span>

            {/* Filter Buttons */}
            <div className="flex gap-1">
              {['all', 'active', 'completed'].map((filterType) => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`px-2 py-1 rounded text-xs capitalize transition-colors ${
                    filter === filterType
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {filterType}
                </button>
              ))}
            </div>

            {/* Clear Completed */}
            {completedTodoCount > 0 && (
              <button
                onClick={clearCompleted}
                className="text-red-600 hover:text-red-800 transition-colors"
              >
                Clear completed
              </button>
            )}
          </div>
        </>
      )}

      {/* Empty State */}
      {todos.length === 0 && (
        <div className="px-6 py-12 text-center text-gray-500">
          <div className="text-4xl mb-4">📝</div>
          <p>No todos yet. Add one above!</p>
        </div>
      )}

      {/* No Filtered Results */}
      {todos.length > 0 && filteredTodos.length === 0 && (
        <div className="px-6 py-12 text-center text-gray-500">
          <p>No {filter} todos found.</p>
        </div>
      )}
    </div>
  );
};

export default Todo;
