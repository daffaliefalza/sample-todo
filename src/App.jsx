import TodoList from "./TodoList";

function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <TodoList />
    </div>
  );
}

export default App;

// import { useState, useEffect } from "react";
// import TodoList from "./TodoList";

// export default function App() {
//   const [darkMode, setDarkMode] = useState(() => {
//     return localStorage.getItem("theme") === "dark";
//   });

//   useEffect(() => {
//     document.documentElement.classList.toggle("dark", darkMode);
//     localStorage.setItem("theme", darkMode ? "dark" : "light");
//   }, [darkMode]);

//   return (
//     <div
//       className={`min-h-screen ${
//         darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
//       } transition-all`}
//     >
//       <div className="max-w-md mx-auto py-10">
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className="mb-4 px-4 py-2 rounded-lg border border-gray-500 hover:bg-gray-500 transition"
//         >
//           {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
//         </button>
//         <TodoList />
//       </div>
//     </div>
//   );
// }
