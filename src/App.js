// // src/App.js
// import React, { useState, useEffect } from "react";
// import { Routes, Route, useNavigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import TaskList from "./pages/TaskList";
// import TaskForm from "./pages/TaskForm";
// import TaskDetails from "./pages/TaskDetails";
// import { api } from "./api";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       api("/auth/me", "GET", null, token)
//         .then(res => setUser(res.user))
//         .catch(() => localStorage.removeItem("token"));
//     }
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("token");
//     setUser(null);
//     navigate("/login");
//   };

//   return (
//     <div className="app">
//       <Navbar user={user} logout={logout} />
//       <main className="container">
//         <Routes>
//           <Route path="/login" element={<Login onLogin={setUser} />} />
//           <Route path="/register" element={<Register onRegister={setUser} />} />
//           <Route path="/" element={<TaskList user={user} />} />
//           <Route path="/tasks" element={<TaskList user={user} />} />
//           <Route path="/tasks/:id" element={<TaskDetails user={user} />} />
//           <Route path="/create" element={<TaskForm user={user} />} />
//           <Route path="/edit/:id" element={<TaskForm user={user} edit />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import TaskList from "./pages/TaskList";
// import TaskForm from "./pages/TaskForm";
// import TaskDetails from "./pages/TaskDetails";
// import Dashboard from "./components/Dashboard"; 
// import { api } from "./api";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true); // prevent flicker
//   const navigate = useNavigate();

//   // On page load: restore user + validate token
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const storedUser = localStorage.getItem("user");

//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }

//     if (token) {
//       api("/auth/me", "GET", null, token)
//         .then((res) => {
//           setUser(res.user);
//           localStorage.setItem("user", JSON.stringify(res.user)); // keep updated
//         })
//         .catch(() => {
//           localStorage.removeItem("token");
//           localStorage.removeItem("user");
//           setUser(null);
//         })
//         .finally(() => setLoading(false));
//     } else {
//       setLoading(false);
//     }
//   }, []);

//   // Logout function
//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/login");
//   };

//   if (loading) return <p>Loading...</p>; // prevent redirect flicker

//   return (
//     <div className="app">
//       {/* Navbar */}
//       <Navbar user={user} logout={logout} />

//       {/* Main Content */}
//       <main className="container">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/login" element={<Login onLogin={setUser} />} />
//           <Route path="/register" element={<Register onRegister={setUser} />} />

//           {/* Protected Routes */}
//           <Route
//             path="/"
//             element={user ? <Dashboard user={user} /> : <Navigate to="/login" />}
//           />
//           <Route
//             path="/tasks"
//             element={user ? <TaskList user={user} /> : <Navigate to="/login" />}
//           />
//           <Route
//             path="/tasks/:id"
//             element={user ? <TaskDetails user={user} /> : <Navigate to="/login" />}
//           />
//           <Route
//             path="/create"
//             element={user ? <TaskForm user={user} /> : <Navigate to="/login" />}
//           />
//           <Route
//             path="/edit/:id"
//             element={user ? <TaskForm user={user} edit /> : <Navigate to="/login" />}
//           />

//           {/* Catch-all route */}
//           <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }


// src/App.js
import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskList from "./pages/TaskList";
import TaskForm from "./pages/TaskForm";
import TaskDetails from "./pages/TaskDetails";
import Dashboard from "./components/Dashboard";
import { api } from "./api";

export default function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]); // 🔥 global tasks state
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // On page load: restore user + validate token
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (token) {
      api("/auth/me", "GET", null, token)
        .then((res) => {
          setUser(res.user);
          localStorage.setItem("user", JSON.stringify(res.user));
        })
        .catch(() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch tasks when user is logged in
  useEffect(() => {
    if (user) {
      const token = localStorage.getItem("token");
      api("/tasks", "GET", null, token)
        .then((res) => setTasks(res.tasks || []))
        .catch(() => setTasks([]));
    }
  }, [user]);

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setTasks([]);
    navigate("/login");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="app">
      <Navbar user={user} logout={logout} />
      <main className="container">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register onRegister={setUser} />} />

          {/* Protected */}
          <Route
            path="/"
            element={user ? <Dashboard user={user} tasks={tasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/tasks"
            element={user ? <TaskList user={user} tasks={tasks} setTasks={setTasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/tasks/:id"
            element={user ? <TaskDetails user={user} tasks={tasks} setTasks={setTasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/create"
            element={user ? <TaskForm user={user} tasks={tasks} setTasks={setTasks} /> : <Navigate to="/login" />}
          />
          <Route
            path="/edit/:id"
            element={user ? <TaskForm user={user} tasks={tasks} setTasks={setTasks} edit /> : <Navigate to="/login" />}
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
        </Routes>
      </main>
    </div>
  );
}
