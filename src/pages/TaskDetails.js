// // src/pages/TaskDetails.js
// import React, { useEffect, useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { api } from "../api";

// export default function TaskDetails() {
//   const { id } = useParams();
//   const [task, setTask] = useState(null);
//   const [error, setError] = useState("");
//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();

//   useEffect(() => {
//     api(`/tasks/${id}`, "GET", null, token)
//       .then(res => setTask(res))
//       .catch(err => {
//         console.error(err);
//         setError("Failed to load task details");
//       });
//   }, [id, token]);

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this task?")) return;
//     try {
//       await api(`/tasks/${id}`, "DELETE", null, token);
//       navigate("/tasks");
//     } catch (err) {
//       console.error(err);
//       setError("Failed to delete task");
//     }
//   };

//   const handleStatusChange = async (e) => {
//     const newStatus = e.target.value;
//     try {
//       await api(`/tasks/${id}`, "PUT", { ...task, status: newStatus }, token);
//       setTask({ ...task, status: newStatus });
//     } catch (err) {
//       console.error(err);
//       setError("Failed to update status");
//     }
//   };

//   if (error) return <p className="error-msg">{error}</p>;
//   if (!task) return <div className="loading-msg">Loading...</div>;

//   return (
//     <div className={`task-details-container priority-${task.priority}`}>
//       <h2>{task.title}</h2>
//       <div><strong>Priority:</strong> {task.priority}</div>
//       <div>
//         <strong>Status:</strong>{" "}
//         <select value={task.status} onChange={handleStatusChange}>
//           <option value="pending">Pending</option>
//           <option value="in-progress">In Progress</option>
//           <option value="completed">Completed</option>
//         </select>
//       </div>
//       <div><strong>Due:</strong> {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}</div>
//       <div><strong>Description:</strong><p>{task.description}</p></div>
//       <div><strong>Assigned to:</strong> {task.assignedTo ? task.assignedTo.name : "—"}</div>

//       <div className="actions">
//         <Link to={`/edit/${task._id}`} className="edit">Edit</Link>
//         <button className="delete" onClick={handleDelete}>Delete</button>
//       </div>
//     </div>
//   );



// 
// src/pages/TaskDetails.js
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function TaskDetails({ user, tasks, setTasks }) {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    api(`/tasks/${id}`, "GET", null, token)
      .then(setTask)
      .catch(console.error);
  }, [id, token]);

  // Delete task and update global tasks
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api(`/tasks/${id}`, "DELETE", null, token);
      // Remove task from global state
      setTasks(prevTasks => prevTasks.filter(t => t._id !== id));
      navigate("/tasks"); // go back to task list
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  // Change task status and update global state
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    try {
      await api(`/tasks/${id}`, "PUT", { ...task, status: newStatus }, token);
      setTask({ ...task, status: newStatus });
      // Update global tasks state
      setTasks(prevTasks => prevTasks.map(t => t._id === id ? { ...t, status: newStatus } : t));
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (!task) return <div>Loading...</div>;

  const isOverdue = (dueDate, status) => {
    if (!dueDate || status === "completed") return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div
      className={`task-card priority-${task.priority} ${isOverdue(task.dueDate, task.status) ? "overdue" : ""}`}
    >
      <h2>{task.title}</h2>

      <p>
        <strong>Priority:</strong>{" "}
        <span className={`status ${task.priority}`}>{task.priority.toUpperCase()}</span>
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <select value={task.status} onChange={handleStatusChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </p>

      <p>
        <strong>Due Date:</strong>{" "}
        {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
        {isOverdue(task.dueDate, task.status) && (
          <span className="overdue-text"> (Overdue)</span>
        )}
      </p>

      <p><strong>Description:</strong> {task.description}</p>

      <p><strong>Assigned to:</strong> {task.assignedTo ? task.assignedTo.name : "—"}</p>

      <div className="task-actions">
        <Link to={`/edit/${task._id}`} className="edit">Edit</Link>
        <button className="delete" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}
