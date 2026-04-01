import React, { useState } from "react";

const InputBox = ({ addTodo }) => {
  const [input, setInput] = useState("");

  function handleAdd() {
    if (input.trim() === "") return;

    addTodo(input);
    setInput("");
  }

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default InputBox;