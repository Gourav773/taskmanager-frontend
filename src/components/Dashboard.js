// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { api } from "../api";

// export default function Dashboard({ user }) {
//   const [tasks, setTasks] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     api("/tasks", "GET", null, token).then(setTasks).catch(console.error);
//   }, [token]);

//   const total = tasks.length;
//   const pending = tasks.filter(t => t.status === "pending").length;
//   const completed = tasks.filter(t => t.status === "completed").length;

//   const priorities = ["high", "medium", "low"];

//   return (
//     <div className="dashboard">
//       <h1>Welcome, {user.name}!</h1>
//       <div className="dashboard-actions">
//         <Link to="/create" className="btn">Create Task</Link>
//         <Link to="/tasks" className="btn">View All Tasks</Link>
//       </div>

//       <div className="task-summary">
//         <span>Total: {total}</span>
//         <span>Pending: {pending}</span>
//         <span>Completed: {completed}</span>
//       </div>

//       <div className="priority-lists">
//         {priorities.map(priority => (
//           <div key={priority} className={`priority-column priority-${priority}`}>
//             <h3>{priority.toUpperCase()} Priority</h3>
//             {tasks.filter(t => t.priority === priority).map(task => (
//               <div key={task._id} className={`task-card priority-${priority}`}>
//                 <h4>{task.title}</h4>
//                 <p>Status: {task.status}</p>
//                 <p>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}</p>
//                 <div className="task-actions">
//                   <Link to={`/edit/${task._id}`} className="edit">Edit</Link>
//                   <Link to={`/tasks/${task._id}`} className="view">View</Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// src/pages/Dashboard.js
import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard({ user, tasks }) {
  const pending = tasks.filter((t) => t.status === "pending").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name || "User"} 👋</h1>
      <p className="subtitle">Here’s a quick overview of your tasks:</p>

      <div className="stats-grid">
        <div className="stat-card pending">
          <h2>{pending}</h2>
          <p>Pending Tasks</p>
        </div>
        <div className="stat-card in-progress">
          <h2>{inProgress}</h2>
          <p>In Progress</p>
        </div>
        <div className="stat-card completed">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="actions">
        <Link to="/tasks" className="btn primary">📋 View All Tasks</Link>
        <Link to="/create" className="btn">➕ Create New Task</Link>
      </div>
    </div>
  );
}
