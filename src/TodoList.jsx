import { useState, useEffect } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newTask, setNewTask] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearAllTasks = () => {
    setTasks([]);
  };

  const startEditing = (task) => {
    setEditingTask(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: editText } : task))
    );
    setEditingTask(null);
  };

  return (
    <div className="w-[500px] md:w-[700px] mx-auto mt-10 p-6 bg-gray-900 text-white rounded-xl shadow-lg border border-gray-700">
      <h1 className="text-3xl font-bold mb-4 text-center text-blue-400">
        My Todo List✅
      </h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="w-full p-3 text-white bg-gray-800 rounded-lg border border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button
          onClick={addTask}
          className="bg-blue-500 px-4 py-2 rounded-lg font-bold text-white hover:bg-blue-600 transition-all"
        >
          Add
        </button>
      </div>
      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`flex justify-between items-center p-3 rounded-lg mb-2 transition-all duration-200 border border-gray-700 ${
              task.completed ? "bg-gray-700 opacity-60" : "bg-gray-800"
            }`}
          >
            {editingTask === task.id ? (
              <input
                type="text"
                className="w-full p-2 text-white bg-gray-700 rounded border border-gray-500 outline-none"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <span
                onClick={() => toggleTask(task.id)}
                className={`cursor-pointer font-medium ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>
            )}

            <div className="flex gap-2">
              {editingTask === task.id ? (
                <button
                  onClick={() => saveEdit(task.id)}
                  className="text-green-400 hover:text-green-300 transition"
                >
                  ✅
                </button>
              ) : (
                <button
                  onClick={() => startEditing(task)}
                  className="text-yellow-400 hover:text-yellow-300 transition"
                >
                  ✏
                </button>
              )}
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-400 hover:text-red-300 transition"
              >
                ✖
              </button>
            </div>
          </li>
        ))}
      </ul>

      {tasks.length > 0 && (
        <button
          onClick={clearAllTasks}
          className="w-full mt-4 bg-red-500 px-4 py-2 rounded-lg font-bold text-white hover:bg-red-600 transition-all"
        >
          Clear All
        </button>
      )}
    </div>
  );
}
