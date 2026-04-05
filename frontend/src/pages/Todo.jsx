import { useState, useEffect } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";

function Todo() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  if (!token) return <Navigate to="/login" />;

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const getTodos = async () => {
    const res = await axios.get("http://localhost:3000/todos/getall", {
      headers: { token },
    });
    setTodos(res.data.todos);
  };

  const createTodo = async () => {
    if (!task.trim()) return;
    await axios.post(
      "http://localhost:3000/todos/create",
      { task },
      { headers: { token } },
    );
    setTask("");
    getTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:3000/todos/delete/${id}`, {
      headers: { token },
    });
    getTodos();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login"); //  proper redirect
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Todo Dashboard
          </h2>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Input Section */}
        <div className="flex gap-2 mb-6">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={createTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center bg-gray-50 border rounded-lg px-4 py-2 shadow-sm"
            >
              <span className="text-gray-700">{t.task}</span>

              <button
                onClick={() => {
                  console.log("clicked",t.id);
                  deleteTodo(t.id);
                }}
                >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Empty State... If todos is empty → show message  && means: “If condition is true → show this” */}
        {todos.length === 0 && (
          <p className="text-center text-gray-400 mt-4">
            No tasks yet. Add one 
          </p>
        )}
      </div>
    </div>
  );
}

export default Todo;
