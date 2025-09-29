import { useState, useEffect } from "react";

const TodoListBeta = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedText, setEditedText] = useState("");

  // Load tasks from localStorage
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) {
      setTasks(storedTasks);
    }
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return;

    setTasks((prevTasks) => [
      ...prevTasks,
      { id: Date.now(), text: newTask, completed: false },
    ]);
    setNewTask("");
  };

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Start editing task
  const startEditing = (id, text) => {
    setEditingTaskId(id);
    setEditedText(text);
  };

  // Save edited task
  const saveEdit = (id) => {
    if (editedText.trim() === "") return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, text: editedText } : task
      )
    );
    setEditingTaskId(null);
    setEditedText("");
  };

  return (
    <div className="w-[500px] md:w-[700px] mx-auto mt-10 p-6 bg-gray-800 text-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">My To-Do List 👶</h1>

      {/* Input and Add Button */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          className="w-full p-2 text-black rounded-lg"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="bg-blue-500 px-4 py-2 rounded-lg" onClick={addTask}>
          Add
        </button>
      </div>

      {/* Task List */}
      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center p-2 bg-gray-700 rounded-lg mb-2"
          >
            {editingTaskId === task.id ? (
              <input
                type="text"
                className="w-full p-1 text-black rounded-lg"
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
              />
            ) : (
              <span
                className={`cursor-pointer ${
                  task.completed ? "line-through" : ""
                }`}
                onClick={() => toggleTask(task.id)}
              >
                {task.text}
              </span>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2">
              {editingTaskId === task.id ? (
                <button
                  className="text-green-400"
                  onClick={() => saveEdit(task.id)}
                >
                  ✅
                </button>
              ) : (
                <button
                  className="text-yellow-400"
                  onClick={() => startEditing(task.id, task.text)}
                >
                  ✏
                </button>
              )}
              <button
                className="text-red-400"
                onClick={() => deleteTask(task.id)}
              >
                ✖
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Clear All Button */}
      {tasks.length > 0 && (
        <button
          onClick={() => setTasks([])}
          className="w-full mt-4 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Clear All
        </button>
      )}
    </div>
  );
};

export default TodoListBeta;

// first steps

// import { useState } from "react";
// const TodoList = () => {
//   const [tasks, setTasks] = useState([]);
//   const [newTask, setNewTask] = useState("");

//   const addTask = () => {
//     if (newTask.trim() === "") return;
//     setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
//     // setTasks([...tasks, newTask]);
//     setNewTask("");
//   };
//   // const toggleTask = (id) => {
//   //   setTasks(
//   //     tasks.map((task) =>
//   //       task.id === id ? { ...task, completed: !task.completed } : task
//   //     )
//   //   );
//   // };

//   const deleteTask = (id) => {
//     setTasks(tasks.filter((task) => task.id !== id));
//   };
//   return (
//     <div className=" w-[500px] md:w-[700px]  mx-auto mt-10 p-6 bg-gray-800 text-white rounded-lg shadow-lg">
//       <h1 className="text-2xl font-bold mb-4 text-center">To-Do List</h1>
//       <div className="flex gap-2 mb-4">
//         <input
//           type="text"
//           className="w-full p-2 text-black rounded-lg"
//           placeholder="Add a new task..."
//           value={newTask}
//           onChange={(e) => setNewTask(e.target.value)}
//         />
//         <button className="bg-blue-500 px-4 py-2 rounded-lg" onClick={addTask}>
//           Add
//         </button>
//       </div>

//       <ul>
//         {tasks.map((task) => {
//           return (
//             <li
//               key={task.id}
//               className="flex justify-between items-center p-2 bg-gray-700 rounded-lg mb-2"
//             >
//               <span
//                 className={`cursor-pointer ${
//                   task.completed === true ? "line-through" : ""
//                 }`}
//                 onClick={() => toggleTask(task.id)}
//               >
//                 {task.text}
//               </span>
//               <button
//                 className="text-red-400"
//                 onClick={() => deleteTask(task.id)}
//               >
//                 ✖
//               </button>
//             </li>
//           );
//         })}
//       </ul>
//     </div>
//   );
// };
// export default TodoList;
