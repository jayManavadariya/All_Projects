import React, { useState } from "react";

const Todo = () => {
  const [input, setInput] = useState("");
  const [task, setTask] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updatedTodo = [...task];
      updatedTodo[editIndex] = input;
      setTask(updatedTodo);
      setEditIndex(null);
    } else {
      setTask([...task, input]);
    }
    setInput("");
  };

  const handleUpdate = (index) => {
    setInput(task[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const deleteTask = task.filter((_i, id) => id !== index);
    setTask(deleteTask);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={input} onChange={handleChange} />

        <button type="submit">
          {editIndex !== null ? "update" : "Submit"}
        </button>
      </form>
      <table>
        <tbody>
          {task.map((item, index) => (
            <tr key={index}>
              {item}
              <td>
                <button onClick={() => handleUpdate(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Todo;
