// // src/pages/TaskList.js
// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import { api } from "../api";

// const TaskList = ({ user }) => {
//   const [tasks, setTasks] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const token = localStorage.getItem("token");

//   const fetchTasks = async (pageNo = 1) => {
//     try {
//       const res = await api(`/tasks?page=${pageNo}`, "GET", null, token);
//       setTasks(res.tasks);
//       setTotalPages(res.totalPages);
//       setPage(res.currentPage);
//     } catch (err) {
//       console.error("Error fetching tasks", err);
//     }
//   };

//   useEffect(() => {
//     if (user) fetchTasks(page);
//   }, [user, page]);

//   const deleteTask = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this task?")) return;
//     try {
//       await api(`/tasks/${id}`, "DELETE", null, token);
//       fetchTasks(page);
//     } catch (err) {
//       console.error("Failed to delete task", err);
//     }
//   };

//   return (
//     <div className="task-list-container">
//       <h2>My Tasks</h2>
//       <div className="task-grid">
//         {tasks.map((task) => (
//           <div key={task._id} className={`task-card priority-${task.priority}`}>
//             <div>
//               <h3>{task.title}</h3>
//               <p>{task.description?.slice(0, 80)}...</p>
//               <p><strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
//               <span className={`status ${task.status}`}>{task.status}</span>
//             </div>
//             <div className="task-actions">
//               <Link to={`/tasks/${task._id}`}>View</Link>
//               <Link to={`/edit/${task._id}`} className="edit">Edit</Link>
//               <button className="delete" onClick={() => deleteTask(task._id)}>Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="pagination">
//         {Array.from({ length: totalPages }, (_, i) => (
//           <button key={i + 1} className={page === i + 1 ? "active" : ""} onClick={() => setPage(i + 1)}>
//             {i + 1}
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TaskList;

// src/pages/TaskList.js
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

const TaskList = ({ user, tasks, setTasks }) => {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const token = localStorage.getItem("token");

  // Fetch tasks from API
  const fetchTasks = async (pageNo = 1) => {
    try {
      const res = await api(`/tasks?page=${pageNo}`, "GET", null, token);
      setTasks(res.tasks || []);
      setTotalPages(res.totalPages || 1);
      setPage(res.currentPage || 1);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  // Fetch tasks on user login or page change
  useEffect(() => {
    if (user) fetchTasks(page);
  }, [user, page]);

  // Delete task and update global tasks
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api(`/tasks/${id}`, "DELETE", null, token);
      // Update global tasks state
      setTasks(prevTasks => prevTasks.filter(task => task._id !== id));
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  if (!tasks || tasks.length === 0) {
    return <p>No tasks available. <Link to="/create">Create a new task</Link></p>;
  }

  return (
    <div className="task-list-container">
      <h2>My Tasks</h2>
      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task._id} className={`task-card priority-${task.priority}`}>
            <div>
              <h3>{task.title}</h3>
              <p>{task.description?.slice(0, 80)}...</p>
              <p><strong>Due:</strong> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}</p>
              <span className={`status ${task.status}`}>{task.status}</span>
            </div>
            <div className="task-actions">
              <Link to={`/tasks/${task._id}`}>View</Link>
              <Link to={`/edit/${task._id}`} className="edit">Edit</Link>
              <button className="delete" onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
