// import React, { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { api } from "../api";

// const TaskForm = ({ edit }) => {
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [status, setStatus] = useState("pending");
//   const [priority, setPriority] = useState("medium");
//   const [dueDate, setDueDate] = useState(""); // new dueDate state
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (edit && id) {
//       api(`/tasks/${id}`, "GET", null, token).then(task => {
//         setTitle(task.title);
//         setDescription(task.description);
//         setStatus(task.status);
//         setPriority(task.priority);
//         setDueDate(task.dueDate ? task.dueDate.split("T")[0] : ""); // format date for input
//       });
//     }
//   }, [edit, id, token]);

//   const handleSubmit = async e => {
//     e.preventDefault();
//     try {
//       const taskData = { title, description, status, priority, dueDate };
//       if (edit) {
//         await api(`/tasks/${id}`, "PUT", taskData, token);
//       } else {
//         await api("/tasks", "POST", taskData, token);
//       }
//       navigate("/tasks");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="task-form-container">
//       <h2>{edit ? "Edit Task" : "Create Task"}</h2>
//       <form className="task-form" onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Title"
//           value={title}
//           onChange={e => setTitle(e.target.value)}
//           required
//         />
//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={e => setDescription(e.target.value)}
//           rows="4"
//         />
//         <label>
//           Due Date
//           <input
//             type="date"
//             value={dueDate}
//             onChange={e => setDueDate(e.target.value)}
//           />
//         </label>
//         <select value={status} onChange={e => setStatus(e.target.value)}>
//           <option value="pending">Pending</option>
//           <option value="in-progress">In Progress</option>
//           <option value="completed">Completed</option>
//         </select>
//         <select value={priority} onChange={e => setPriority(e.target.value)}>
//           <option value="high">High</option>
//           <option value="medium">Medium</option>
//           <option value="low">Low</option>
//         </select>
//         <button type="submit">{edit ? "Update Task" : "Create Task"}</button>
//       </form>
//     </div>
//   );
// };

// export default TaskForm;



// src/pages/TaskForm.js
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

const TaskForm = ({ edit, tasks, setTasks }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Load task data if editing
  useEffect(() => {
    if (edit && id) {
      api(`/tasks/${id}`, "GET", null, token).then(task => {
        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
        setPriority(task.priority);
        setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
      });
    }
  }, [edit, id, token]);

  const handleSubmit = async e => {
    e.preventDefault();
    const taskData = { title, description, status, priority, dueDate };

    try {
      if (edit) {
        const updatedTask = await api(`/tasks/${id}`, "PUT", taskData, token);
        // Update global tasks state
        setTasks(prevTasks => prevTasks.map(t => t._id === id ? updatedTask : t));
      } else {
        const newTask = await api("/tasks", "POST", taskData, token);
        // Add new task to global tasks state
        setTasks(prevTasks => [newTask, ...prevTasks]);
      }
      navigate("/tasks");
    } catch (err) {
      console.error("Error saving task:", err);
    }
  };

  return (
    <div className="task-form-container">
      <h2>{edit ? "Edit Task" : "Create Task"}</h2>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows="4"
        />
        <label>
          Due Date
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </label>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button type="submit">{edit ? "Update Task" : "Create Task"}</button>
      </form>
    </div>
  );
};

export default TaskForm;

