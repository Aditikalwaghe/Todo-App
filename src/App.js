import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todos")) || []
  );
  const [editIndex, setEditIndex] = useState(null);
const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
  if (task.trim() === "") return;

  if (editIndex !== null) {
    const updated = [...todos];
    updated[editIndex] = { text: task, completed: false };
    setTodos(updated);
    setEditIndex(null);
  } else {
    setTodos([...todos, { text: task, completed: false }]);
  }

  setTask("");
};
  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };
  const editTask = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  const filteredTodos = todos.filter((todo) => {
  if (filter === "completed") return todo.completed;
  if (filter === "pending") return !todo.completed;
  return true;
});
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-200 flex flex-col items-center p-5">

      <h1 className="text-3xl font-bold mb-4 text-center">
        Todo App 
      </h1>
      <div className="flex flex-col sm:flex-row gap-2 mb-4 w-full max-w-md">

        <input
          className="border p-2 rounded w-full"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 py-2 rounded animate-bounce"
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>
<div className="flex gap-2 mb-4">
  <button onClick={() => setFilter("all")} className="bg-gray-300 px-3 py-1 rounded">
    All
  </button>

  <button onClick={() => setFilter("completed")} className="bg-green-400 px-3 py-1 rounded">
    Completed
  </button>

  <button onClick={() => setFilter("pending")} className="bg-yellow-400 px-3 py-1 rounded">
    Pending
  </button>
</div>
      <ul className="w-full max-w-md">
  {filteredTodos.map((todo) => {
    const originalIndex = todos.indexOf(todo);

    return (
      <motion.li
        key={originalIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-center bg-white p-3 mb-2 rounded shadow"
      >
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleComplete(originalIndex)}
          />
          <div
            className={`cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            <p>{todo.text}</p>
          </div>
        </div>
        <div className="flex gap-2 mt-2 sm:mt-0">
          <button
            onClick={() => editTask(originalIndex)}
            className="bg-yellow-400 px-2 py-1 rounded"
          >
            Edit
          </button>
          <button
            onClick={() => deleteTask(originalIndex)}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Delete
          </button>
        </div>
      </motion.li>
    );
  })}
</ul>
    </div>
  );
}
export default App;