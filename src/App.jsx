import React, { useState } from "react";
import InputBox from "./components/InputBox";
import TodoList from "./components/TodoList";

const App = () => {
  const [todos, setTodos] = useState([]);

  // Add Todo
  function addTodo(task) {
    setTodos([...todos, task]);
  }

  // Delete Todo
  function deleteTodo(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  return (
    <div>
      <h1>Todo App</h1>

      <InputBox addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
};

export default App;